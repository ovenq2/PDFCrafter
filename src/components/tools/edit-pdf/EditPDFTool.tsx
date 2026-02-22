'use client';

import * as React from 'react';
import { useState, useCallback, useRef, useEffect } from 'react';
import { useTranslations } from 'next-intl';
import { FileUploader } from '../FileUploader';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { PDFDocument, degrees } from 'pdf-lib';
import { RefreshCw, Trash2, FilePlus } from 'lucide-react';

export interface EditPDFToolProps {
  className?: string;
}

/**
 * EditPDFTool Component
 * 
 * Provides PDF editing capabilities using PDF.js viewer with annotation support.
 * Users can add text, draw, highlight, and add images to PDFs.
 * The PDF.js viewer has built-in save functionality (export button in toolbar).
 */
export function EditPDFTool({ className = '' }: EditPDFToolProps) {
  const t = useTranslations('common');
  const tTools = useTranslations('tools.editPdf');

  const [file, setFile] = useState<File | null>(null);
  const [pdfUrl, setPdfUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isEditorReady, setIsEditorReady] = useState(false);
  const [hasImageOverlays, setHasImageOverlays] = useState(false);

  const arrayBufferToBase64 = (buffer: ArrayBuffer) => {
    let binary = '';
    const bytes = new Uint8Array(buffer);
    const len = bytes.byteLength;
    for (let i = 0; i < len; i++) {
      binary += String.fromCharCode(bytes[i]);
    }
    return window.btoa(binary);
  };

  const iframeRef = useRef<HTMLIFrameElement>(null);

  const handleFilesSelected = useCallback((files: File[]) => {
    if (files.length > 0) {
      const selectedFile = files[0];
      setFile(selectedFile);
      setError(null);
      setPdfUrl(URL.createObjectURL(selectedFile));
    }
  }, []);

  const handleUploadError = useCallback((errorMessage: string) => {
    setError(errorMessage);
  }, []);

  useEffect(() => {
    return () => {
      if (pdfUrl) URL.revokeObjectURL(pdfUrl);
    };
  }, [pdfUrl]);

  const handleIframeLoad = useCallback(() => {
    setTimeout(() => {
      setIsEditorReady(true);
      // We no longer hide the save buttons. The user can use the viewer's native save
      // or the custom download button in the React UI.
    }, 1000);
  }, []);

  const handleClear = useCallback(() => {
    if (pdfUrl) URL.revokeObjectURL(pdfUrl);
    setFile(null);
    setPdfUrl(null);
    setError(null);
    setIsEditorReady(false);
  }, [pdfUrl]);

  const handleSave = useCallback(() => {
    try {
      const iframe = iframeRef.current;
      if (iframe?.contentWindow) {
        const win = iframe.contentWindow as any;
        if (win.PDFViewerApplication) {
          win.PDFViewerApplication.downloadOrSave();
        } else {
          // Fallback
          const doc = iframe.contentDocument;
          const downloadBtn = doc?.getElementById('download');
          if (downloadBtn) {
            downloadBtn.click();
          }
        }
      }
    } catch (e) {
      console.warn('Could not trigger save through iframe', e);
      // Fallback: trigger a simple download of the original url if we can't save changes
      if (pdfUrl) {
        const a = document.createElement('a');
        a.href = pdfUrl;
        a.download = `edited_${file?.name || 'document.pdf'}`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
      }
    }
  }, [file, pdfUrl]);

  const handlePageAction = async (action: 'rotate' | 'delete' | 'add') => {
    try {
      const iframe = iframeRef.current;
      if (!iframe?.contentWindow) return;
      const win = iframe.contentWindow as any;
      if (!win.PDFViewerApplication || !win.PDFViewerApplication.pdfDocument) {
        alert("PDF görüntüleyici henüz hazır değil.");
        return;
      }

      setIsEditorReady(false);

      // 1. Get current annotated PDF data from the viewer
      let data;
      try {
        data = await win.PDFViewerApplication.pdfDocument.saveDocument();
      } catch (e) {
        // Fallback if saveDocument is not supported or fails
        data = await win.PDFViewerApplication.pdfDocument.getData();
      }

      if (!data) throw new Error("Could not save document from viewer");

      // Ensure we have a Uint8Array for pdf-lib
      // Note: saveDocument in modern PDF.js returns Uint8Array, but let's be safe
      let loadedPdfBytes: Uint8Array;
      if (data instanceof Uint8Array) {
        loadedPdfBytes = data;
      } else if (data && typeof data === 'object' && data.buffer) {
        loadedPdfBytes = new Uint8Array(data.buffer);
      } else if (data && typeof data.length === 'number') {
        loadedPdfBytes = new Uint8Array(data);
      } else {
        console.warn("Unrecognized data format from pdf.js", data);
        loadedPdfBytes = new Uint8Array(data); // last resort
      }

      // 2. Load into pdf-lib
      const pdfDoc = await PDFDocument.load(loadedPdfBytes);
      const pages = pdfDoc.getPages();
      const currentPage = win.PDFViewerApplication.page - 1; // 0-indexed in pdf-lib

      if (action === 'rotate') {
        const page = pages[currentPage];
        const currentRotation = page.getRotation().angle;
        page.setRotation(degrees(currentRotation + 90));
      } else if (action === 'delete') {
        if (pages.length <= 1) {
          alert("Son sayfayı silemezsiniz.");
          setIsEditorReady(true);
          return;
        }
        pdfDoc.removePage(currentPage);
      } else if (action === 'add') {
        pdfDoc.insertPage(currentPage + 1); // Insert blank page after current
      }

      // 3. Save as new file and update iframe
      const savedPdfBytes = await pdfDoc.save();
      const newFile = new File([savedPdfBytes as unknown as BlobPart], file?.name || 'document.pdf', { type: 'application/pdf' });
      const blob = new Blob([savedPdfBytes as unknown as BlobPart], { type: 'application/pdf' });
      const newUrl = URL.createObjectURL(blob);

      if (pdfUrl) URL.revokeObjectURL(pdfUrl);
      setFile(newFile);
      setPdfUrl(newUrl);
    } catch (e) {
      console.error('Error modifying PDF pages:', e);
      alert("Sayfa işlemi sırasında bir hata oluştu.");
      setIsEditorReady(true);
    }
  };

  const handleImageUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const uploadedFile = event.target.files?.[0];
    if (!uploadedFile) return;

    // Reset the input so the same file can be selected again if needed
    event.target.value = '';

    try {
      const iframe = iframeRef.current;
      if (!iframe?.contentWindow || !iframe.contentDocument) return;

      const win = iframe.contentWindow as any;
      if (!win.PDFViewerApplication || !win.PDFViewerApplication.pdfViewer) {
        alert("PDF görüntüleyici henüz hazır değil.");
        return;
      }

      if (uploadedFile.type !== 'image/jpeg' && uploadedFile.type !== 'image/jpg' && uploadedFile.type !== 'image/png') {
        alert("Sadece JPG veya PNG formatındaki resimler desteklenmektedir.");
        return;
      }

      const currentPage = win.PDFViewerApplication.page;
      const iframeDoc = iframe.contentDocument;

      const pageContainer = iframeDoc.querySelector(`.page[data-page-number="${currentPage}"]`);

      if (!pageContainer) {
        alert("Sayfa kapsayıcısı bulunamadı. Lütfen sayfanın tam yüklendiğinden emin olun.");
        return;
      }

      const imageBytes = await uploadedFile.arrayBuffer();
      const base64Image = arrayBufferToBase64(imageBytes);

      const wrapper = iframeDoc.createElement('div');
      wrapper.className = 'custom-pdf-image-overlay';
      wrapper.style.position = 'absolute';
      wrapper.style.top = '50%';
      wrapper.style.left = '50%';
      wrapper.style.transform = 'translate(-50%, -50%)';
      wrapper.style.width = '200px';
      wrapper.style.height = 'auto'; // allow auto scaling based on image aspect ratio initially
      wrapper.style.border = '2px dashed #3b82f6';
      wrapper.style.cursor = 'move';
      wrapper.style.resize = 'both';
      wrapper.style.overflow = 'hidden'; // Ensure image does not overflow the resize handle
      wrapper.style.zIndex = '99999'; // Must be above PDF.js text and annotation layers
      wrapper.style.backgroundColor = 'rgba(255, 255, 255, 0.2)';
      wrapper.style.boxSizing = 'border-box';

      wrapper.dataset.pdfImageBase64 = base64Image;
      wrapper.dataset.pdfImageType = uploadedFile.type;
      wrapper.dataset.pageNumber = currentPage.toString();

      const img = iframeDoc.createElement('img');
      img.src = URL.createObjectURL(uploadedFile);
      img.style.width = '100%';
      img.style.height = '100%';
      img.style.pointerEvents = 'none';
      img.style.display = 'block';
      img.style.objectFit = 'contain';

      wrapper.appendChild(img);

      let isDragging = false;
      let startX = 0, startY = 0, initialLeft = 0, initialTop = 0;

      wrapper.addEventListener('mousedown', (e: MouseEvent) => {
        // If clicking on the bottom-right corner, let the default resize handle it
        if (e.offsetX > wrapper.clientWidth - 20 && e.offsetY > wrapper.clientHeight - 20) {
          return;
        }

        const rect = wrapper.getBoundingClientRect();
        const parentRect = pageContainer.getBoundingClientRect();

        if (wrapper.style.transform) {
          wrapper.style.top = `${rect.top - parentRect.top}px`;
          wrapper.style.left = `${rect.left - parentRect.left}px`;
          wrapper.style.transform = 'none';
        }

        isDragging = true;
        startX = e.clientX;
        startY = e.clientY;
        initialLeft = parseFloat(wrapper.style.left) || 0;
        initialTop = parseFloat(wrapper.style.top) || 0;
        e.stopPropagation();
      });

      iframeDoc.addEventListener('mousemove', (e: MouseEvent) => {
        if (!isDragging) return;
        const dx = e.clientX - startX;
        const dy = e.clientY - startY;
        wrapper.style.left = `${initialLeft + dx}px`;
        wrapper.style.top = `${initialTop + dy}px`;
        e.preventDefault();
      });

      iframeDoc.addEventListener('mouseup', () => {
        isDragging = false;
      });

      wrapper.addEventListener('dblclick', () => {
        if (confirm('Bu görseli silmek istiyor musunuz?')) {
          wrapper.remove();
          const remaining = iframeDoc.querySelectorAll('.custom-pdf-image-overlay');
          if (remaining.length === 0) setHasImageOverlays(false);
        }
      });

      pageContainer.appendChild(wrapper);
      setHasImageOverlays(true);

    } catch (e) {
      console.error('Error adding image overlay:', e);
      alert("Görsel ekli sayfaya yerleştirilirken bir hata oluştu.");
    }
  };

  const applyImagesToPdf = async () => {
    try {
      const iframe = iframeRef.current;
      if (!iframe?.contentWindow || !iframe.contentDocument) return;
      const win = iframe.contentWindow as any;
      const iframeDoc = iframe.contentDocument;

      const overlays = iframeDoc.querySelectorAll('.custom-pdf-image-overlay');
      if (overlays.length === 0) return;

      setIsEditorReady(false);

      // 1. Get current annotated PDF data
      let data;
      try {
        data = await win.PDFViewerApplication.pdfDocument.saveDocument();
      } catch (e) {
        data = await win.PDFViewerApplication.pdfDocument.getData();
      }

      let loadedPdfBytes: Uint8Array;
      if (data instanceof Uint8Array) {
        loadedPdfBytes = data;
      } else if (data && typeof data === 'object' && data.buffer) {
        loadedPdfBytes = new Uint8Array(data.buffer);
      } else if (data && typeof data.length === 'number') {
        loadedPdfBytes = new Uint8Array(data);
      } else {
        loadedPdfBytes = new Uint8Array(data);
      }

      const pdfDoc = await PDFDocument.load(loadedPdfBytes);
      const pages = pdfDoc.getPages();

      const base64ToUint8Array = (base64: string) => {
        const binaryString = window.atob(base64);
        const len = binaryString.length;
        const bytes = new Uint8Array(len);
        for (let i = 0; i < len; i++) {
          bytes[i] = binaryString.charCodeAt(i);
        }
        return bytes;
      };

      for (const overlay of Array.from(overlays)) {
        const el = overlay as HTMLElement;
        const pageNum = parseInt(el.dataset.pageNumber || '1', 10);
        const base64 = el.dataset.pdfImageBase64;
        const imgType = el.dataset.pdfImageType;

        if (!base64 || !imgType || isNaN(pageNum)) continue;

        const pageIndex = pageNum - 1;
        if (pageIndex < 0 || pageIndex >= pages.length) continue;

        const page = pages[pageIndex];
        const { width: pdfWidth, height: pdfHeight } = page.getSize();

        const container = el.parentElement;
        if (!container) continue;

        const containerWidth = container.clientWidth;
        const containerHeight = container.clientHeight;

        let leftPx = parseFloat(el.style.left);
        let topPx = parseFloat(el.style.top);

        if (el.style.transform.includes('translate')) {
          leftPx = containerWidth / 2 - el.clientWidth / 2;
          topPx = containerHeight / 2 - el.clientHeight / 2;
        }

        const widthPx = el.clientWidth;
        const heightPx = el.clientHeight;

        const scaleX = pdfWidth / containerWidth;
        const scaleY = pdfHeight / containerHeight;

        const pdfX = leftPx * scaleX;
        const pdfY = pdfHeight - ((topPx + heightPx) * scaleY);
        const pdfImgWidth = widthPx * scaleX;
        const pdfImgHeight = heightPx * scaleY;

        const imageBytes = base64ToUint8Array(base64);
        let pdfImage;
        if (imgType === 'image/jpeg' || imgType === 'image/jpg') {
          pdfImage = await pdfDoc.embedJpg(imageBytes);
        } else {
          pdfImage = await pdfDoc.embedPng(imageBytes);
        }

        page.drawImage(pdfImage, {
          x: pdfX,
          y: pdfY,
          width: pdfImgWidth,
          height: pdfImgHeight,
        });
      }

      const savedPdfBytes = await pdfDoc.save();
      const newFile = new File([savedPdfBytes as unknown as BlobPart], file?.name || 'document.pdf', { type: 'application/pdf' });
      const blob = new Blob([savedPdfBytes as unknown as BlobPart], { type: 'application/pdf' });
      const newUrl = URL.createObjectURL(blob);

      if (pdfUrl) URL.revokeObjectURL(pdfUrl);
      setFile(newFile);
      setPdfUrl(newUrl);
      setHasImageOverlays(false);

    } catch (e) {
      console.error('Error applying images:', e);
      alert("Görselleri PDF'e işlerken bir hata oluştu.");
      setIsEditorReady(true);
    }
  };

  return (
    <div className={`space-y-6 ${className}`.trim()}>
      {!file && (
        <FileUploader
          accept={['application/pdf', '.pdf']}
          multiple={false}
          maxFiles={1}
          onFilesSelected={handleFilesSelected}
          onError={handleUploadError}
          label={tTools('uploadLabel')}
          description={tTools('uploadDescription')}
        />
      )}

      {error && (
        <div className="p-4 rounded-[var(--radius-md)] bg-red-50 border border-red-200 text-red-700" role="alert">
          <p className="text-sm">{error}</p>
        </div>
      )}

      {file && pdfUrl && (
        <div className="space-y-4">
          <Card variant="outlined" size="sm" className="p-4">
            <div className="flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <svg className="w-8 h-8 text-red-500" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6z" />
                    <path d="M14 2v6h6" fill="white" />
                  </svg>
                  <div>
                    <p className="text-sm font-medium text-[hsl(var(--color-foreground))]">{file.name}</p>
                    <p className="text-xs text-[hsl(var(--color-muted-foreground))]">
                      {(file.size / (1024 * 1024)).toFixed(2)} MB
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="primary" size="sm" onClick={handleSave} className="bg-primary text-primary-foreground hover:bg-primary/90">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>
                    {tTools('downloadLabel') || "Düzenlenmiş PDF'i İndir"}
                  </Button>
                  <Button variant="ghost" size="sm" onClick={handleClear}>
                    {t('buttons.clear') || 'Temizle'}
                  </Button>
                </div>
              </div>
              <div className="flex items-center gap-2 pt-3 border-t border-[hsl(var(--color-border))]">
                <span className="text-sm font-medium mr-2 text-[hsl(var(--color-muted-foreground))]">Doküman İşlemleri:</span>
                <Button variant="outline" size="sm" onClick={() => handlePageAction('rotate')} title="Geçerli Sayfayı Döndür" disabled={!isEditorReady}>
                  <RefreshCw className="w-4 h-4 mr-2" />
                  Döndür
                </Button>
                <Button variant="outline" size="sm" onClick={() => handlePageAction('add')} title="Geçerli Sayfanın Ardına Boş Sayfa Ekle" disabled={!isEditorReady}>
                  <FilePlus className="w-4 h-4 mr-2" />
                  Sayfa Ekle
                </Button>
                <Button variant="outline" size="sm" onClick={() => handlePageAction('delete')} className="text-red-500 hover:text-red-600 hover:bg-red-50/50" title="Geçerli Sayfayı Sil" disabled={!isEditorReady}>
                  <Trash2 className="w-4 h-4 mr-2" />
                  Sayfayı Sil
                </Button>

                <span className="w-px h-6 bg-gray-300 mx-2"></span>
                <span className="text-sm font-medium mr-2 text-[hsl(var(--color-muted-foreground))]">Ekle:</span>

                <input
                  type="file"
                  id="image-upload"
                  title="Upload Image"
                  className="hidden"
                  accept="image/png, image/jpeg, image/jpg"
                  onChange={handleImageUpload}
                />
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => document.getElementById('image-upload')?.click()}
                  title="PDF'ye Görsel Ekle"
                  disabled={!isEditorReady}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-2"><rect width="18" height="18" x="3" y="3" rx="2" ry="2" /><circle cx="9" cy="9" r="2" /><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" /></svg>
                  Görsel Seç
                </Button>
                {hasImageOverlays && (
                  <Button
                    variant="primary"
                    size="sm"
                    className="bg-green-600 hover:bg-green-700 text-white border-green-700"
                    onClick={applyImagesToPdf}
                    title="Seçilen görselleri belgeye kalıcı olarak ekle"
                    disabled={!isEditorReady}
                  >
                    Görselleri PDF'e İşle
                  </Button>
                )}
              </div>
            </div>
          </Card>

          {/* PDF Viewer iframe */}
          <div className="relative border border-[hsl(var(--color-border))] rounded-[var(--radius-md)] overflow-hidden bg-gray-100">
            <iframe
              ref={iframeRef}
              src={`/pdfjs-annotation-viewer/web/viewer.html?file=${encodeURIComponent(pdfUrl)}`}
              className="w-full h-[700px] border-0"
              title="PDF Editor"
              sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-downloads"
              onLoad={handleIframeLoad}
            />
            {!isEditorReady && (
              <div className="absolute inset-0 flex items-center justify-center bg-white/80">
                <div className="text-center">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[hsl(var(--color-primary))] mx-auto mb-2"></div>
                  <p className="text-sm text-[hsl(var(--color-muted-foreground))]">{t('status.loading') || 'Loading...'}</p>
                </div>
              </div>
            )}
          </div>

          {/* Quick Tips */}
          <div className="bg-blue-50/50 border border-blue-100/50 rounded-[var(--radius-md)] p-4 text-sm text-blue-800">
            <h4 className="font-semibold mb-1 flex items-center">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-2"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>
              İpucu: Mevcut Metni Değiştirme / Gizleme
            </h4>
            <p className="opacity-90">Orijinal PDF'teki bir yazıyı silmek yerine maskeleme yöntemini kullanabilirsiniz: Üstteki <strong>Çiz (Draw)</strong> aracını seçin. Renk paletinden <strong>beyazı</strong> seçip kalınlığı artırarak istenmeyen metnin üzerini boyayın. Ardından üzerine <strong>Metin (Text)</strong> aracı ile yeni yazınızı ekleyin.</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default EditPDFTool;
