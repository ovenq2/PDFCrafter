/**
 * SEO için Türkçe araç içerikleri
 * 67 aracın detaylı açıklamaları, kullanım adımları, kullanım senaryoları ve SSS'lerini içerir
 * Gereksinimler: 4.2-4.5 - Araç sayfası içerikleri (açıklama, nasıl kullanılır, kullanım senaryoları, SSS)
 */

import { ToolContent } from '@/types/tool';

/**
 * Türkçe araç içerik haritası
 * Her araç için: başlık, meta açıklama, anahtar kelimeler, açıklama, nasıl kullanılır (3+ adım), kullanım senaryoları (3+ senaryo), sss (3+ soru)
 */
export const toolContentTr: Record<string, ToolContent> = {
  // ==================== POPÜLER ARAÇLAR ====================
  'pdf-multi-tool': {
    title: 'PDF Çoklu Araç',
    metaDescription: 'Hepsi bir arada PDF düzenleyici: birleştirme, bölme, düzenleme, silme, döndürme ve sayfa çıkarma işlemlerini tek güçlü araçta yapın.',
    keywords: ['pdf çoklu araç', 'pdf düzenleyici', 'pdf birleştir', 'pdf böl', 'pdf düzenle', 'hepsi bir arada pdf'],
    description: `
      <p>PDF Çoklu Araç, tüm PDF sayfa yönetimi görevleriniz için kapsamlı çözümünüzdür. Bu güçlü hepsi bir arada araç, birden fazla PDF işlemini tek, sezgisel arayüze birleştirerek zaman ve emek tasarrufu sağlar.</p>
      <p>Birden fazla belgeyi birleştirmeniz, büyük bir PDF'yi daha küçük dosyalara bölmeniz, sayfaları yeniden düzenlemeniz, istenmeyen içeriği silmeniz, sayfaları döndürmeniz veya belirli bölümleri çıkarmanız gerekiyorsa, bu araç farklı uygulamalar arasında geçiş yapmadan hepsini halleder.</p>
      <p>Tüm işlemler doğrudan tarayıcınızda gerçekleşir, böylece belgeleriniz gizli ve güvende kalır. Hiçbir dosya sunucuya yüklenmez.</p>
    `,
    howToUse: [
      { step: 1, title: 'PDF\'nizi Yükleyin', description: 'PDF dosyanızı yükleme alanına sürükleyip bırakın veya cihazınızdan dosya seçmek için tıklayın.' },
      { step: 2, title: 'İşleminizi Seçin', description: 'Mevcut işlemlerden birini seçin: birleştirme, bölme, düzenleme, sayfa silme, döndürme, boş sayfa ekleme veya sayfa çıkarma.' },
      { step: 3, title: 'Seçenekleri Yapılandırın', description: 'Sayfa aralıkları, döndürme açıları veya birleştirme sırası gibi seçtiğiniz işleme özel ayarları yapın.' },
      { step: 4, title: 'İşleyin ve İndirin', description: 'İşle düğmesine tıklayın ve işlem tamamlandığında düzenlenmiş PDF\'nizi indirin.' },
    ],
    useCases: [
      { title: 'Belge Hazırlama', description: 'Gereksiz sayfaları kaldırarak, içeriği yeniden sıralayarak ve birden fazla dosyayı birleştirerek belgeleri gönderime hazırlayın.', icon: 'file-check' },
      { title: 'Rapor Birleştirme', description: 'Birden fazla rapor bölümünü birleştirin, kapak sayfaları ekleyin ve bölümleri tek profesyonel bir belgede düzenleyin.', icon: 'book-open' },
      { title: 'Arşiv Yönetimi', description: 'Büyük arşiv dosyalarını yönetilebilir bölümlere ayırın, ilgili sayfaları çıkarın ve tarihi belgeleri yeniden düzenleyin.', icon: 'archive' },
    ],
    faq: [
      { question: 'Bir seferde kaç PDF işleyebilirim?', answer: 'Aynı anda en fazla 10 PDF dosyası işleyebilirsiniz, toplam maksimum boyut 500MB\'dir.' },
      { question: 'Yer imlerim korunacak mı?', answer: 'Evet, PDF\'leri birleştirirken araç mevcut yer imlerini korur ve isteğe bağlı olarak bunları birleşik bir yer imi yapısına dönüştürebilir.' },
      { question: 'Sayfa limiti var mı?', answer: 'Katı bir sayfa limiti yoktur. Araç yüzlerce sayfalık belgeleri işleyebilir, ancak çok büyük dosyaların işlenmesi daha uzun sürebilir.' },
    ],
  },

  'merge-pdf': {
    title: 'PDF Birleştir',
    metaDescription: 'Birden fazla PDF dosyasını tek bir belgede birleştirin. Sürükle-bırak yeniden sıralama ile ücretsiz çevrimiçi PDF birleştirici.',
    keywords: ['pdf birleştir', 'pdf birle', 'pdf ekle', 'pdf birleştirici', 'pdf birleştirme'],
    description: `
      <p>PDF Birleştir, birden fazla PDF belgesini tek bir dosyada hızlı ve kolay bir şekilde birleştirmenizi sağlar. Raporları birleştiriyor, taranmış belgeleri bir araya getiriyor veya bir sunum hazırlıyor olun, bu araç süreci sorunsuz hale getirir.</p>
      <p>Basitçe dosyalarınızı yükleyin, sürükle-bırak kullanarak istediğiniz sırayla düzenleyin ve bunları tutarlı bir belgede birleştirin. Araç orijinal dosyalarınızın kalitesini korur ve isteğe bağlı olarak her kaynak belgeden yer imlerini koruyabilir.</p>
      <p>Tüm birleştirme işlemleri yerel olarak tarayıcınızda gerçekleşir, böylece hassas belgelerinizin gizliliği tamamen korunur.</p>
    `,
    howToUse: [
      { step: 1, title: 'PDF Dosyalarını Yükleyin', description: 'Birden fazla PDF dosyasını yükleme alanına sürükleyip bırakın veya cihazınızdan dosya seçmek için tıklayın.' },
      { step: 2, title: 'Sırayı Düzenleyin', description: 'Dosya küçük resimlerini sürükleyip bırakarak istediğiniz sırayla düzenleyin.' },
      { step: 3, title: 'Birleştir ve İndir', description: 'Tüm dosyaları birleştirmek için Birleştir düğmesine tıklayın, ardından birleştirilmiş PDF\'nizi indirin.' },
    ],
    useCases: [
      { title: 'Raporları Birleştir', description: 'Aylık veya üç aylık raporları daha kolay dağıtım ve arşivleme için tek bir yıllık belgede birleştirin.', icon: 'file-text' },
      { title: 'Portföy Oluşturma', description: 'Birden fazla proje belgesini, sertifikayı veya çalışma örneğini profesyonel bir portföyde birleştirin.', icon: 'briefcase' },
      { title: 'Faturaları Birleştir', description: 'Muhasebe ve kayıt tutma amaçları için birden fazla faturayı veya makbuzu tek bir belgede birleştirin.', icon: 'receipt' },
    ],
    faq: [
      { question: 'Kaç PDF birleştirebilirim?', answer: 'Bir seferde en fazla 100 PDF dosyasını birleştirebilirsiniz, toplam boyut en fazla 500MB olabilir.' },
      { question: 'Birleştirilmiş PDF orijinal kaliteyi koruyacak mı?', answer: 'Evet, birleştirme işlemi herhangi bir sıkıştırma veya kalite kaybı olmadan tüm belgelerin orijinal kalitesini korur.' },
      { question: 'Şifre korumalı PDF\'leri birleştirebilir miyim?', answer: 'Şifre korumalı PDF\'lerin önce şifresi çözülmelidir. Birleştirmeden önce PDF Şifre Çöz aracımızı kullanın.' },
    ],
  },

  'rotate-custom': {
    title: 'Özel Açıyla Döndür',
    metaDescription: 'PDF sayfalarını herhangi bir açıyla döndürün. Taranmış belgeleri düzeltmek için hassas özel döndürme.',
    keywords: ['pdf özel açı döndür', 'pdf düzelt', 'pdf eğim düzelt', 'pdf özel döndürme'],
    description: `
      <p>Özel Açıyla Döndür, PDF sayfa yönlendirmeniz üzerinde hassas kontrol sağlar. Standart döndürme araçlarının yalnızca 90 derecelik artışları desteklemesinin aksine, bu araç sayfaları herhangi belirli bir açıyla döndürmenize olanak tanır.</p>
      <p>Biraz eğik beslenen taranmış belgeleri düzeltmek veya diyagramları ve grafikleri doğru yönlendirmeye ayarlamak için mükemmeldir. Tek tek sayfaları düzeltebilir veya aynı döndürmeyi tüm belgeye uygulayabilirsiniz.</p>
      <p>Tüm işlemler yerel olarak tarayıcınızda gerçekleşir, böylece belgeleriniz gizli kalırken mükemmel hizalama elde edersiniz.</p>
    `,
    howToUse: [
      { step: 1, title: 'PDF Yükleyin', description: 'Döndürmeniz gereken sayfaları içeren PDF dosyasını yükleyin.' },
      { step: 2, title: 'Döndürme Açısını Ayarlayın', description: 'Her sayfa için tam dereceyi girin veya tüm sayfalar için toplu açı ayarlayın.' },
      { step: 3, title: 'Önizleme ve Ayarlama', description: 'Sayfaların mükemmel şekilde hizalandığından emin olmak için gerçek zamanlı önizlemeyi kullanın.' },
      { step: 4, title: 'Uygula ve İndir', description: 'Değişiklikleri uygulamak için Döndür\'e tıklayın ve düzeltilmiş PDF\'nizi indirin.' },
    ],
    useCases: [
      { title: 'Taranmış Belgeler', description: 'Tarayıcıya bir açıyla beslenen taranmış sayfaları düzeltin.', icon: 'scan' },
      { title: 'Teknik Çizimler', description: 'Teknik diyagramların ve planların yönlendirmesini hassas bir şekilde ayarlayın.', icon: 'ruler' },
      { title: 'Yaratıcı Düzenler', description: 'Sayfaları belirli sanatsal açılara döndürerek benzersiz düzenler oluşturun.', icon: 'pen-tool' },
    ],
    faq: [
      { question: 'Ondalık derecelerle döndürebilir miyim, örn. 45,5 derece?', answer: 'Şu anda araç tam sayı dereceleri desteklemektedir, ancak ondalık hassasiyeti etkinleştirmek üzerinde çalışıyoruz.' },
      { question: 'Bu sayfa içeriğini etkiler mi?', answer: 'İçerik görsel olarak döndürülür. Sayfa boyutu, döndürülen içeriğe sığacak şekilde otomatik olarak ayarlanır.' },
      { question: 'Yalnızca bir sayfayı döndürebilir miyim?', answer: 'Evet, herhangi bir sayfa için özel bir döndürme açısı ayarlayabilirken diğerlerini değiştirmeden bırakabilirsiniz.' },
    ],
  },

  'grid-combine': {
    title: 'Izgara ile PDF Birleştir',
    metaDescription: 'Birden fazla PDF dosyasını tek sayfalara esnek ızgara düzeniyle birleştirin. 2, 4, 6, 9 veya daha fazla PDF\'yi sayfa başına kenarlıklar ve boşluklarla düzenleyin.',
    keywords: ['ızgara birleştir', 'pdf ızgara birleştir', 'pdf kolaj', 'birden fazla pdf tek sayfa', 'pdf n-up', 'pdf ızgara birleştirme'],
    description: `
      <p>Izgara ile PDF Birleştir aracı, birden fazla ayrı PDF dosyasını tek sayfalara birleştirmek için benzersiz bir yol sunar. Sayfaları basitçe ekleyen standart "PDF Birleştir" aracından veya tek bir belgeden sayfaları yeniden düzenleyen "N-Up" aracından farklı olarak, Izgara ile PDF Birleştirme birden fazla girdi dosyasını alır ve bunları özelleştirilebilir bir ızgara düzeninde yan yana düzenler.</p>
      <p>2x1, 2x2, 3x3 vb. gibi çeşitli ızgara yapılandırmalarından seçim yapabilirsiniz. Bu, birden fazla belgeyi karşılaştırmak, farklı kaynaklardan el ilanları oluşturmak veya birkaç dosyanın kompakt sürümlerini yazdırmak için mükemmeldir.</p>
      <p>Sayfa boyutu, yönlendirme, kenar boşlukları, boşluk ve kenarlıklar üzerinde kontrol ile çıktıyı özelleştirin. Tüm işlemler yerel olarak tarayıcınızda gerçekleşir ve maksimum gizlilik sağlar.</p>
    `,
    howToUse: [
      { step: 1, title: 'PDF Dosyalarını Yükleyin', description: 'Birleştirmek istediğiniz iki veya daha fazla PDF dosyasını yükleyin. İstediğiniz sırayla yeniden düzenleyebilirsiniz.' },
      { step: 2, title: 'Izgara Düzeni Seçin', description: 'İstediğiniz ızgara düzenini seçin (örn. sayfa başına 4 dosya için 2x2, sayfa başına 9 dosya için 3x3).' },
      { step: 3, title: 'Görünümü Özelleştirin', description: 'Sayfa boyutu (A4, Letter), yönlendirme, öğeler arası boşluk ve kenarlıklar gibi ayarları yapın.' },
      { step: 4, title: 'Birleştir ve İndir', description: 'Yeni ızgara düzeni belgesini oluşturmak için "PDF\'leri Birleştir"e tıklayın ve sonucu indirin.' },
    ],
    useCases: [
      { title: 'Görsel Karşılaştırma', description: 'Bir tasarımın veya belgenin farklı sürümlerini tek sayfada yan yana yerleştirerek kolay karşılaştırma yapın.', icon: 'layout-grid' },
      { title: 'El İlanı Yazdırma', description: 'Birden fazla kısa belgeyi veya slaydı tek bir kağıda birleştirerek yazdırma maliyetlerinden tasarruf edin.', icon: 'printer' },
      { title: 'Portföy Oluşturma', description: 'Birden fazla proje dosyasını temiz, düzenli bir ızgara genel görünümünde sergileyin.', icon: 'image' },
    ],
    faq: [
      { question: 'Bu N-Up\'ten farklı mı?', answer: 'Evet, N-Up TEK bir PDF\'nin sayfalarını alır ve bir sayfaya koyar. Izgara ile PDF Birleştirme BİRDEN FAZLA FARKLI PDF dosyasını alır ve bir sayfaya koyar.' },
      { question: 'Kaç dosya birleştirebilirim?', answer: 'Tarayıcı belleğinize bağlı olarak en fazla 100 dosya birleştirebilirsiniz, ancak 4x4 gibi düzenler sayfa başına en fazla 16 dosyaya izin verir.' },
      { question: 'Kenarlık ekleyebilir miyim?', answer: 'Evet, her PDF dosyası etrafına kenarlıklar ekleyebilir ve kenarlık rengini özelleştirebilirsiniz.' },
    ],
  },

  'split-pdf': {
    title: 'PDF Böl',
    metaDescription: 'PDF dosyalarını birden fazla belgeye bölün. Belirli sayfaları çıkarın veya sayfa aralıklarına göre bölün.',
    keywords: ['pdf böl', 'pdf ayır', 'pdf parçala', 'sayfa çıkar', 'pdf bölücü'],
    description: `
      <p>PDF Böl, tek bir PDF belgesini birden fazla daha küçük dosyaya bölmeyi sağlar. Bu, belirli bölümleri çıkarmak, birleştirilmiş belgeleri ayırmak veya çok sayfalı bir PDF\'den tek tek dosyalar oluşturmak için mükemmeldir.</p>
      <p>Belirli sayfa aralıklarına göre bölebilir, tek tek sayfalar çıkarabilir veya belgeyi düzenli aralıklarla bölebilirsiniz. Araç, sayfalarınızın görsel önizlemesini sağlayarak tam olarak ihtiyacınız olanı seçmeyi kolaylaştırır.</p>
      <p>Tüm işlemler yerel olarak tarayıcınızda gerçekleşir, böylece belgeleriniz gizli ve güvende kalır.</p>
    `,
    howToUse: [
      { step: 1, title: 'PDF\'nizi Yükleyin', description: 'PDF dosyanızı sürükleyip bırakın veya bölmek istediğiniz dosyayı seçmek için tıklayın.' },
      { step: 2, title: 'Bölme Yöntemini Seçin', description: 'Sayfa aralıklarına göre, belirli sayfaları çıkarma veya düzenli aralıklarla bölme seçeneklerinden birini seçin.' },
      { step: 3, title: 'Sayfa Aralıklarını Tanımlayın', description: 'Çıkarmak istediğiniz sayfa numaralarını veya aralıklarını girin (örn. 1-5, 8, 10-15).' },
      { step: 4, title: 'Böl ve İndir', description: 'Yeni PDF dosyalarınızı oluşturmak için Böl\'e tıklayın ve bunları tek tek veya ZIP arşivi olarak indirin.' },
    ],
    useCases: [
      { title: 'Bölümleri Çıkar', description: 'Daha kolay okuma veya dağıtım için bir kitabı veya kılavuzu tek tek bölümlere ayırın.', icon: 'book' },
      { title: 'Birleştirilmiş Taramaları Ayır', description: 'Toplu taranmış bir belgeyi her orijinal belge için tek tek dosyalara bölün.', icon: 'copy' },
      { title: 'El İlanları Oluştur', description: 'Odaklanmış el ilanları oluşturmak için bir sunumdan belirli slaytları veya sayfaları çıkarın.', icon: 'presentation' },
    ],
    faq: [
      { question: 'Bir PDF\'yi tek tek sayfalara bölebilir miyim?', answer: 'Evet, "Her sayfayı böl" seçeneğini seçerek bir PDF\'yi tek tek sayfa dosyalarına bölebilirsiniz.' },
      { question: 'Bölme sırasında yer imlerine ne olur?', answer: 'Çıkarılan sayfa aralığına düşen yer imleri sonuç PDF dosyalarında korunur.' },
      { question: 'Şifre korumalı PDF\'leri bölebilir miyim?', answer: 'Önce PDF Şifre Çöz aracımızı kullanarak PDF\'nin şifresini çözmeniz gerekir.' },
    ],
  },

  'compress-pdf': {
    title: 'PDF Sıkıştır',
    metaDescription: 'PDF dosya boyutunu kaliteyi koruyarak azaltın. Daha küçük dosyalar için ücretsiz çevrimiçi PDF sıkıştırıcı.',
    keywords: ['pdf sıkıştır', 'pdf boyutunu azalt', 'pdf sıkıştırıcı', 'pdf küçült', 'pdf optimize et'],
    description: `
      <p>PDF Sıkıştır, PDF belgelerinizin dosya boyutunu kabul edilebilir kaliteyi koruyarak azaltır. Bu, e-posta ekleri, web yüklemeleri veya depolama alanı tasarrufu için gereklidir.</p>
      <p>Araç, dosya boyutu azaltma ile kalite koruma arasında denge kurmak için birden fazla sıkıştırma seviyesi sunar. Maksimum boyut azaltma için agresif sıkıştırma veya daha yüksek kalite korumak için hafif sıkıştırma seçebilirsiniz.</p>
      <p>Tüm sıkıştırma işlemleri tarayıcınızda gerçekleşir, böylece belgeleriniz hiçbir zaman cihazınızdan ayrılmaz.</p>
    `,
    howToUse: [
      { step: 1, title: 'PDF\'nizi Yükleyin', description: 'PDF dosyanızı sürükleyip bırakın veya sıkıştırmak istediğiniz belgeyi seçmek için tıklayın.' },
      { step: 2, title: 'Sıkıştırma Seviyesini Seçin', description: 'Tercih ettiğiniz sıkıştırma seviyesini seçin: Düşük (en iyi kalite), Orta (dengeli) veya Yüksek (en küçük boyut).' },
      { step: 3, title: 'Sıkıştır ve İndir', description: 'Dosya boyutunu azaltmak için Sıkıştır\'a tıklayın, ardından optimize edilmiş PDF\'nizi indirin.' },
    ],
    useCases: [
      { title: 'E-posta Ekleri', description: 'Daha hızlı teslimat sağlamak için PDF boyutunu e-posta ek limitlerine uyacak şekilde azaltın.', icon: 'mail' },
      { title: 'Web Yayını', description: 'Sayfa yükleme sürelerini ve kullanıcı deneyimini iyileştirmek için PDF\'leri web indirmesi için optimize edin.', icon: 'globe' },
      { title: 'Depolama Optimizasyonu', description: 'Erişilebilirliği korurken arşivlenmiş belgeleri sıkıştırarak disk alanından tasarruf edin.', icon: 'hard-drive' },
    ],
    faq: [
      { question: 'Dosya boyutunu ne kadar azaltabilirim?', answer: 'Sıkıştırma sonuçları PDF içeriğine bağlı olarak değişir. Görüntü ağırlıklı PDF\'ler genellikle %50-80 azaltılabilir, metin odaklı PDF\'ler ise daha küçük azalmalar görebilir.' },
      { question: 'Sıkıştırma metin kalitesini etkileyecek mi?', answer: 'Metin tüm sıkıştırma seviyelerinde keskin ve okunabilir kalır. Yalnızca görüntüler ve grafikler sıkıştırmadan etkilenir.' },
      { question: 'Birden fazla PDF\'yi aynı anda sıkıştırabilir miyim?', answer: 'Evet, aynı anda en fazla 10 PDF dosyasını yükleyip sıkıştırabilirsiniz.' },
    ],
  },

  'edit-pdf': {
    title: 'PDF Düzenle',
    metaDescription: 'PDF dosyalarını çevrimiçi düzenleyin. Belgelere metin, görüntü, açıklamalar, vurgulamalar ve şekiller ekleyin.',
    keywords: ['pdf düzenle', 'pdf düzenleyici', 'pdf açıklama ekle', 'pdf metin ekle', 'pdf işaretleme'],
    description: `
      <p>PDF Düzenle, PDF belgelerinizi değiştirmek ve açıklama eklemek için kapsamlı bir araç seti sağlar. Pahalı masaüstü yazılımına ihtiyaç duymadan metin, görüntü, şekiller, vurgulamalar, yorumlar ve daha fazlasını ekleyin.</p>
      <p>Sezgisel düzenleyici arayüzü, inceleme için belgeleri işaretleme, işbirliği için notlar ekleme, hassas bilgileri karartma veya ek içerikle belgeleri zenginleştirme işlemlerini kolaylaştırır.</p>
      <p>Tüm düzenleme işlemleri yerel olarak tarayıcınızda gerçekleşir, böylece hassas belgelerinizin gizliliği tamamen korunur.</p>
    `,
    howToUse: [
      { step: 1, title: 'PDF\'nizi Yükleyin', description: 'PDF dosyanızı sürükleyip bırakın veya düzenlemek istediğiniz belgeyi seçmek için tıklayın.' },
      { step: 2, title: 'Düzenleme Aracını Seçin', description: 'Araç çubuğundan seçim yapın: metin, vurgulama, şekiller, görüntüler, yorumlar veya karartma araçları.' },
      { step: 3, title: 'Düzenlemelerinizi Yapın', description: 'Açıklamalar eklemek için belgeye tıklayın, öğeleri konumlandırmak için sürükleyin ve özelleştirmek için özellikler panelini kullanın.' },
      { step: 4, title: 'Kaydet ve İndir', description: 'Değişikliklerinizi uygulamak için Kaydet\'e tıklayın ve düzenlenmiş PDF\'nizi indirin.' },
    ],
    useCases: [
      { title: 'Belge İnceleme', description: 'İşbirlikçi inceleme süreçleri için belgelere yorumlar, vurgulamalar ve işaretleme ekleyin.', icon: 'message-square' },
      { title: 'Form Tamamlama', description: 'Yazdırmadan PDF formlarını doldurun, imza ekleyin ve tamamlayın.', icon: 'edit-3' },
      { title: 'İçerik Karartma', description: 'Paylaşımdan önce belgelerden hassas bilgileri kalıcı olarak kaldırın.', icon: 'eye-off' },
    ],
    faq: [
      { question: 'PDF\'deki orijinal metni düzenleyebilir miyim?', answer: 'Bu araç açıklama ekleme ve yeni içerik ekleme konusunda odaklanır. Mevcut metni düzenlemek için orijinal kaynak belgeyi kullanmanız gerekebilir.' },
      { question: 'Düzenlemelerim kalıcı mı?', answer: 'Açıklamalar tercihinize bağlı olarak kalıcı hale getirilebilir veya düzenlenebilir katmanlar olarak tutulabilir.' },
      { question: 'Değişikliklerimi geri alabilir miyim?', answer: 'Evet, düzenleyici geri alma/yineleme işlevselliğini destekler. Ayrıca kaydetmeden önce herhangi bir zamanda orijinal belgeye sıfırlayabilirsiniz.' },
    ],
  },

  'jpg-to-pdf': {
    title: 'JPG\'den PDF\'ye',
    metaDescription: 'JPG görüntülerini PDF\'ye dönüştürün. Birden fazla JPG dosyasını tek bir PDF belgesinde birleştirin.',
    keywords: ['jpg pdf\'ye', 'jpeg pdf\'ye', 'jpg dönüştür', 'görüntü pdf\'ye', 'fotoğraf pdf\'ye'],
    description: `
      <p>JPG\'den PDF\'ye, JPEG görüntülerinizi hızlı ve kolay bir şekilde PDF belgelerine dönüştürür. Tek bir fotoğrafınız veya birden fazla görüntünüz olsun, bu araç profesyonel görünümlü PDF dosyaları oluşturur.</p>
      <p>Birden fazla JPG dosyasını tek bir PDF\'de birleştirebilir, bunları herhangi bir sırayla düzenleyebilir ve sayfa boyutu ile yönlendirmeyi özelleştirebilirsiniz. Dönüşüm, görüntü kalitesini korurken kompakt, paylaşılabilir PDF dosyaları oluşturur.</p>
      <p>Tüm dönüşüm işlemleri tarayıcınızda gerçekleşir, böylece fotoğraflarınız gizli kalır.</p>
    `,
    howToUse: [
      { step: 1, title: 'JPG Görüntülerini Yükleyin', description: 'JPG dosyalarınızı sürükleyip bırakın veya cihazınızdan görüntüleri seçmek için tıklayın.' },
      { step: 2, title: 'Düzenle ve Yapılandır', description: 'Görüntüleri sürükleyerek yeniden sıralayın ve sayfa boyutu ile yönlendirme seçeneklerini seçin.' },
      { step: 3, title: 'Dönüştür ve İndir', description: 'PDF\'nizi oluşturmak için Dönüştür\'e tıklayın ve sonucu indirin.' },
    ],
    useCases: [
      { title: 'Fotoğraf Albümleri', description: 'Kolay paylaşım için tatil fotoğraflarından veya etkinlik fotoğraflarından PDF fotoğraf albümleri oluşturun.', icon: 'image' },
      { title: 'Belge Tarama', description: 'Telefon kamerasıyla çekilen belge fotoğraflarını uygun PDF dosyalarına dönüştürün.', icon: 'camera' },
      { title: 'Portföy Oluşturma', description: 'Fotoğraf çalışmalarınızı veya tasarım örneklerinizi profesyonel bir PDF portföyünde derleyin.', icon: 'folder' },
    ],
    faq: [
      { question: 'Kaç görüntüyü dönüştürebilirim?', answer: 'Tek bir PDF belgesine en fazla 100 JPG görüntüsü dönüştürebilirsiniz.' },
      { question: 'Görüntü kalitesi korunacak mı?', answer: 'Evet, görüntüler orijinal kalitelerinde gömülür. İsteğe bağlı olarak dosya boyutunu azaltmak için bunları sıkıştırabilirsiniz.' },
      { question: 'Farklı görüntüler için farklı sayfa boyutları ayarlayabilir miyim?', answer: 'Araç tüm sayfalara tek tip sayfa boyutu uygular. Her görüntü, en boy oranını koruyarak seçilen sayfa boyutuna sığdırılır.' },
    ],
  },

  'sign-pdf': {
    title: 'PDF İmzala',
    metaDescription: 'PDF belgelerine elektronik imzalar ekleyin. İmzanızı çizin, yazın veya yükleyin.',
    keywords: ['pdf imzala', 'elektronik imza', 'e-imza', 'pdf imzası', 'dijital imza'],
    description: `
      <p>PDF İmzala, PDF belgelerinize hızlı ve güvenli bir şekilde elektronik imzalar eklemenizi sağlar. İmzanızı fare veya dokunmatik ekranla çizerek, adınızı yazarak veya bir görüntü yükleyerek oluşturun, ardından belgenizin herhangi bir yerine yerleştirin.</p>
      <p>Tek bir belgeye birden fazla imza ekleyebilir, bunları hassas bir şekilde boyutlandırabilir ve konumlandırabilir ve imzanızı gelecekteki kullanım için kaydedebilirsiniz. Araç, sözleşmeler, anlaşmalar, formlar ve imzanızı gerektiren herhangi bir belge için mükemmeldir.</p>
      <p>Tüm imzalama işlemleri yerel olarak tarayıcınızda gerçekleşir, böylece belgeleriniz ve imzanız gizli kalır.</p>
    `,
    howToUse: [
      { step: 1, title: 'PDF\'nizi Yükleyin', description: 'PDF dosyanızı sürükleyip bırakın veya imzalamanız gereken belgeyi seçmek için tıklayın.' },
      { step: 2, title: 'İmzanızı Oluşturun', description: 'Fare veya dokunmatik ekranla imzanızı çizin, imza oluşturmak için adınızı yazın veya bir imza görüntüsü yükleyin.' },
      { step: 3, title: 'Yerleştirin ve Ayarlayın', description: 'Belgeye tıklayarak imzanızı yerleştirin, ardından konumlandırmak ve boyutlandırmak için sürükleyin.' },
      { step: 4, title: 'Kaydet ve İndir', description: 'İmzanızı uygulamak için Kaydet\'e tıklayın ve imzalı PDF\'nizi indirin.' },
    ],
    useCases: [
      { title: 'Sözleşme İmzalama', description: 'Sözleşmeleri ve anlaşmaları yazdırma ve tarama yapmadan elektronik olarak imzalayın.', icon: 'file-signature' },
      { title: 'Form Tamamlama', description: 'Başvuru formlarına, onam formlarına ve resmi belgelere imzanızı ekleyin.', icon: 'clipboard' },
      { title: 'Onay İş Akışları', description: 'İnceleme ve onay süreçlerinin bir parçası olarak belgeleri imzalayın.', icon: 'check-circle' },
    ],
    faq: [
      { question: 'Elektronik imza yasal olarak bağlayıcı mı?', answer: 'Elektronik imzalar çoğu ülkede yasal olarak tanınır. Ancak bazı belgeler belirli dijital imza türleri gerektirebilir. Yerel düzenlemelerinizi kontrol edin.' },
      { question: 'İmzanızı gelecekteki kullanım için kaydedebilir misiniz?', answer: 'Evet, imzanızı tarayıcınızın yerel depolama alanına kaydedebilir ve gelecekteki belgeleri imzalarken hızlı erişim sağlayabilirsiniz.' },
      { question: 'Tek bir belgeye birden fazla imza ekleyebilir miyim?', answer: 'Evet, ihtiyaç duyduğunuz kadar imza ekleyebilir ve her birini bağımsız olarak herhangi bir sayfada konumlandırabilirsiniz.' },
    ],
  },

  'crop-pdf': {
    title: 'PDF Kırp',
    metaDescription: 'PDF sayfalarını kenar boşluklarını ve istenmeyen alanları kaldırarak kırpın. PDF belgelerini hassas bir şekilde kırpın.',
    keywords: ['pdf kırp', 'pdf kes', 'pdf kenar boşluğu kes', 'pdf sayfa boyutunu değiştir', 'pdf kırpıcı'],
    description: `
      <p>PDF Kırp, PDF sayfalarınızdan kenar boşluklarını kırpmanıza ve istenmeyen alanları kaldırmanıza olanak tanır. Bu, fazla beyaz alanı kaldırmak, belirli içerik alanlarına odaklanmak veya sayfa boyutlarını standartlaştırmak için kullanışlıdır.</p>
      <p>Tüm sayfaları tek tip olarak kırpabilir veya her sayfayı ayrı ayrı ayarlayabilirsiniz. Görsel arayüz, tam olarak neyin tutulacağını göstererek hassas sonuçlar elde etmeyi kolaylaştırır.</p>
      <p>Tüm kırpma işlemleri yerel olarak tarayıcınızda gerçekleşir, böylece belgeleriniz gizli kalır.</p>
    `,
    howToUse: [
      { step: 1, title: 'PDF\'nizi Yükleyin', description: 'PDF dosyanızı sürükleyip bırakın veya kırpmak istediğiniz belgeyi seçmek için tıklayın.' },
      { step: 2, title: 'Kırpma Alanını Tanımlayın', description: 'Tutmak istediğiniz alanı tanımlamak için kırpma tutamaçlarını sürükleyin veya hassas ölçümler girin.' },
      { step: 3, title: 'Sayfalara Uygula', description: 'Kırpmayı tüm sayfalara uygulamayı seçin veya kırpılacak belirli sayfaları seçin.' },
      { step: 4, title: 'Kırp ve İndir', description: 'Değişiklikleri uygulamak için Kırp\'a tıklayın ve kırpılmış PDF\'nizi indirin.' },
    ],
    useCases: [
      { title: 'Kenar Boşluklarını Kaldır', description: 'Taranmış belgelerden veya geniş kenarlıklı PDF\'lerden aşırı kenar boşluklarını kırpın.', icon: 'maximize-2' },
      { title: 'İçeriğe Odaklan', description: 'Başlıkları, altbilgileri veya kenar çubuklarını kaldırarak belirli içerik alanlarına kırpın.', icon: 'target' },
      { title: 'Sayfaları Standartlaştır', description: 'Tüm sayfaları tek tip boyutlara kırparak aynı boyuta getirin.', icon: 'square' },
    ],
    faq: [
      { question: 'Kırpma içeriği kalıcı olarak kaldırır mı?', answer: 'Evet, kırpma kırpma alanının dışındaki içeriği kaldırır. Orijinal dosyanızın yedeğini tuttuğunuzdan emin olun.' },
      { question: 'Farklı sayfaları farklı şekillerde kırpabilir miyim?', answer: 'Evet, tek tek sayfalara veya sayfa gruplarına farklı kırpma ayarları uygulayabilirsiniz.' },
      { question: 'Kırpma metin kalitesini etkileyecek mi?', answer: 'Hayır, kırpma yalnızca kırpma sınırının dışındaki alanları kaldırır. Kalan içerik orijinal kalitesini korur.' },
    ],
  },

  'extract-pages': {
    title: 'Sayfaları Çıkar',
    metaDescription: 'PDF dosyalarından belirli sayfaları çıkarın. Tek tek sayfaları yeni belgeler olarak seçin ve kaydedin.',
    keywords: ['pdf sayfa çıkar', 'pdf sayfa kaydet', 'pdf sayfa kopyala', 'pdf sayfa çıkarıcı'],
    description: `
      <p>Sayfaları Çıkar, bir PDF belgesinden belirli sayfaları seçip yeni dosyalar olarak kaydetmenizi sağlar. Bu, ilgili bölümleri çıkarmak, alıntılar oluşturmak veya birleştirilmiş belgeleri ayırmak için mükemmeldir.</p>
      <p>Tek tek sayfalar, sayfa aralıkları veya birden fazla ardışık olmayan sayfa çıkarabilirsiniz. Görsel sayfa önizlemesi, tam olarak ihtiyacınız olan sayfaları tanımlamayı ve seçmeyi kolaylaştırır.</p>
      <p>Tüm çıkarma işlemleri yerel olarak tarayıcınızda gerçekleşir, böylece belgeleriniz gizli kalır.</p>
    `,
    howToUse: [
      { step: 1, title: 'PDF\'nizi Yükleyin', description: 'PDF dosyanızı sürükleyip bırakın veya sayfa çıkarmak istediğiniz belgeyi seçmek için tıklayın.' },
      { step: 2, title: 'Sayfaları Seçin', description: 'Sayfa küçük resimlerine tıklayarak seçin veya giriş alanına sayfa numaraları ve aralıkları girin.' },
      { step: 3, title: 'Çıkar ve İndir', description: 'Seçtiğiniz sayfalarla yeni bir PDF oluşturmak için Çıkar\'a tıklayın ve indirin.' },
    ],
    useCases: [
      { title: 'Alıntılar Oluştur', description: 'Raporlardan veya kitaplardan ilgili sayfaları çıkararak odaklanmış referans belgeleri oluşturun.', icon: 'file-minus' },
      { title: 'Belirli İçeriği Paylaş', description: 'Tüm belgeyi göndermeden belirli sayfaları çıkararak paylaşın.', icon: 'share-2' },
      { title: 'Önemli Sayfaları Arşivle', description: 'Uzun vadeli arşivleme için belgelerden önemli sayfaları çıkarın ve kaydedin.', icon: 'archive' },
    ],
    faq: [
      { question: 'Ardışık olmayan sayfaları çıkarabilir miyim?', answer: 'Evet, ardışık veya belgenin her yerine dağılmış herhangi bir sayfa kombinasyonunu seçebilirsiniz.' },
      { question: 'Yer imleri korunacak mı?', answer: 'Çıkarılan sayfalara işaret eden yer imleri yeni belgede korunur.' },
      { question: 'Birden fazla PDF\'den sayfa çıkarabilir miyim?', answer: 'Bu araç bir seferde bir PDF ile çalışır. Birden fazla PDF\'den sayfaları birleştirmek için PDF Birleştir aracını kullanın.' },
    ],
  },

  'organize-pdf': {
    title: 'PDF Düzenle',
    metaDescription: 'PDF sayfalarını yeniden sıralayın, çoğaltın ve silin. Belgelerinizi düzenlemek için sürükle ve bırak.',
    keywords: ['pdf düzenle', 'pdf sayfalarını yeniden sırala', 'pdf yeniden düzenle', 'pdf sayfa düzenleyici'],
    description: `
      <p>PDF Düzenle, PDF belgelerinizdeki sayfaları yeniden düzenlemek için sezgisel bir sürükle-bırak arayüzü sağlar. Sayfaları kolayca yeniden sıralayın, önemli bölümleri çoğaltın veya istenmeyen sayfaları kaldırın.</p>
      <p>Görsel sayfa küçük resimleri, içeriği tanımlamayı ve sayfaları tam olarak ihtiyacınız şekilde düzenlemeyi kolaylaştırır. Belgeleri yeniden yapılandırmak, özel sayfa sıraları oluşturmak veya taranmış dosyaları temizlemek için mükemmeldir.</p>
      <p>Tüm düzenleme işlemleri yerel olarak tarayıcınızda gerçekleşir, böylece belgeleriniz gizli kalır.</p>
    `,
    howToUse: [
      { step: 1, title: 'PDF\'nizi Yükleyin', description: 'PDF dosyanızı sürükleyip bırakın veya düzenlemek istediğiniz belgeyi seçmek için tıklayın.' },
      { step: 2, title: 'Sayfaları Yeniden Düzenleyin', description: 'Sayfa küçük resimlerini yeniden sıralamak için sürükleyin. Her sayfadaki çoğaltma veya silme düğmelerine gerektiğinde tıklayın.' },
      { step: 3, title: 'Kaydet ve İndir', description: 'Değişikliklerinizi uygulamak için Kaydet\'e tıklayın ve yeniden düzenlenmiş PDF\'nizi indirin.' },
    ],
    useCases: [
      { title: 'Sayfa Sırasını Düzelt', description: 'Yanlış taranmış veya yanlış birleştirilmiş sayfaların sırasını düzeltin.', icon: 'arrow-up-down' },
      { title: 'Özel Sıra Oluştur', description: 'Sunumlar veya raporlar için sayfaları belirli bir sırayla düzenleyin.', icon: 'list' },
      { title: 'İstenmeyen Sayfaları Kaldır', description: 'Belgelerden boş sayfaları, kopyaları veya alakasız içeriği silin.', icon: 'trash-2' },
    ],
    faq: [
      { question: 'Sayfaları çoğaltabilir miyim?', answer: 'Evet, herhangi bir sayfayı çoğaltabilir ve kopyayı belgede istediğiniz yere yerleştirebilirsiniz.' },
      { question: 'Geri alma işlevi var mı?', answer: 'Evet, değişiklikleri geri alabilir ve yineleyebilirsiniz. Ayrıca herhangi bir zamanda orijinal sıraya sıfırlayabilirsiniz.' },
      { question: 'Birden fazla PDF\'yi birlikte düzenleyebilir miyim?', answer: 'Bu araç bir seferde bir PDF ile çalışır. Birden fazla PDF\'yi birleştirip düzenlemek için önce PDF Birleştir aracını kullanın.' },
    ],
  },

  'delete-pages': {
    title: 'Sayfaları Sil',
    metaDescription: 'PDF dosyalarından istenmeyen sayfaları kaldırın. Belirli sayfaları kolayca seçin ve silin.',
    keywords: ['pdf sayfa sil', 'pdf sayfa kaldır', 'pdf sayfa kaldırıcı', 'pdf\'den sayfa sil'],
    description: `
      <p>Sayfaları Sil, PDF belgelerinizden istenmeyen sayfaları hızlı ve kolay bir şekilde kaldırmanızı sağlar. Boş sayfaları, güncel olmayan içeriği veya hassas bilgileri kaldırmanız gerekiyorsa, bu araç bunu basit hale getirir.</p>
      <p>Görsel sayfa küçük resimleri, tam olarak hangi sayfaların kaldırılacağını tanımlamanıza yardımcı olur. Tek tek sayfaları veya birden fazla sayfayı aynı anda silebilirsiniz.</p>
      <p>Tüm işlemler yerel olarak tarayıcınızda gerçekleşir, böylece belgeleriniz gizli kalır.</p>
    `,
    howToUse: [
      { step: 1, title: 'PDF\'nizi Yükleyin', description: 'PDF dosyanızı sürükleyip bırakın veya sayfa silmek istediğiniz belgeyi seçmek için tıklayın.' },
      { step: 2, title: 'Silinecek Sayfaları Seçin', description: 'Sayfa küçük resimlerine tıklayarak silinmek üzere işaretleyin veya giriş alanına sayfa numaraları girin.' },
      { step: 3, title: 'Sil ve İndir', description: 'Seçili sayfaları kaldırmak için Sil\'e tıklayın ve güncellenmiş PDF\'nizi indirin.' },
    ],
    useCases: [
      { title: 'Boş Sayfaları Kaldır', description: 'Kazara dahil edilen boş sayfaları temizleyerek belgeleri temizleyin.', icon: 'file-x' },
      { title: 'Hassas İçeriği Kaldır', description: 'Belgeleri paylaşmadan önce gizli bilgiler içeren sayfaları silin.', icon: 'shield' },
      { title: 'Belgeleri Basitleştir', description: 'Güncel olmayan veya alakasız sayfaları kaldırarak daha odaklanmış belgeler oluşturun.', icon: 'filter' },
    ],
    faq: [
      { question: 'Silinen sayfaları kurtarabilir miyim?', answer: 'Silme işlemi çıktı dosyasında kalıcıdır. Sayfaları daha sonra ihtiyacınız olabilirse orijinal belgenizin yedeğini tutun.' },
      { question: 'Birden fazla sayfayı aynı anda silebilir miyim?', answer: 'Evet, aynı anda birden fazla sayfayı seçip silebilirsiniz.' },
      { question: 'Sayfa silme yer imlerini etkileyecek mi?', answer: 'Silinen sayfalara işaret eden yer imleri kaldırılacaktır. Kalan sayfalara işaret eden yer imleri korunur.' },
    ],
  },


  // ==================== DÜZENLE & AÇIKLAMA EKLE ====================
  'bookmark': {
    title: 'Yer İmlerini Düzenle',
    metaDescription: 'PDF yer imlerini ekleyin, düzenleyin ve yönetin. Belgeleriniz için gezinme yapısı oluşturun.',
    keywords: ['pdf yer imleri', 'yer imlerini düzenle', 'yer imi ekle', 'pdf gezinme', 'içindekiler'],
    description: `
      <p>Yer İmlerini Düzenle, PDF belgelerinizde yer imleri oluşturmanıza, değiştirmenize ve düzenlemenize olanak tanır. Yer imleri, uzun belgeleri kullanmayı kolaylaştırmak için belirli bölümlere hızlı gezinme sağlar.</p>
      <p>Yeni yer imleri ekleyebilir, mevcut olanları düzenleyebilir, yer imi hiyerarşisini yeniden düzenleyebilir veya yer imlerini harici kaynaklardan içe aktarabilirsiniz. Bu araç, profesyonel, gezilebilir belgeler oluşturmak için gereklidir.</p>
      <p>Tüm düzenleme işlemleri yerel olarak tarayıcınızda gerçekleşir, böylece belgeleriniz gizli kalır.</p>
    `,
    howToUse: [
      { step: 1, title: 'PDF\'nizi Yükleyin', description: 'PDF dosyanızı sürükleyip bırakın veya düzenlemek istediğiniz belgeyi seçmek için tıklayın.' },
      { step: 2, title: 'Yer İmlerini Yönetin', description: 'Yeni yer imleri ekleyin, mevcut olanları düzenleyin veya hiyerarşiyi yeniden düzenlemek için sürükleyin.' },
      { step: 3, title: 'Kaydet ve İndir', description: 'Değişikliklerinizi uygulamak için Kaydet\'e tıklayın ve güncellenmiş yer imlerine sahip PDF\'nizi indirin.' },
    ],
    useCases: [
      { title: 'Gezinme Oluştur', description: 'Okuyucuların belirli bölümlere hızlıca gitmesine yardımcı olmak için uzun belgelere yer imleri ekleyin.', icon: 'navigation' },
      { title: 'Bölümleri Düzenle', description: 'Belgenizin bölüm organizasyonunu yansıtan hiyerarşik bir yer imi yapısı oluşturun.', icon: 'book-open' },
      { title: 'Erişilebilirliği İyileştir', description: 'Belgeleri daha erişilebilir ve kullanıcı dostu hale getirmek için yer imleri ekleyin.', icon: 'accessibility' },
    ],
    faq: [
      { question: 'İç içe yer imleri oluşturabilir miyim?', answer: 'Evet, üst ve alt yer imleriyle hiyerarşik bir yapı oluşturabilirsiniz.' },
      { question: 'Yer imlerini bir dosyadan içe aktarabilir miyim?', answer: 'Evet, yer imi yapılarını JSON veya metin dosyalarından içe aktarabilirsiniz.' },
      { question: 'Yer imleri tüm PDF okuyucularda çalışacak mı?', answer: 'Evet, yer imleri tüm büyük PDF okuyucuları tarafından desteklenen standart bir PDF özelliğidir.' },
    ],
  },

  'table-of-contents': {
    title: 'İçindekiler',
    metaDescription: 'PDF\'niz için içindekiler oluşturun. Yer imlerinden tıklanabilir gezinme oluşturun.',
    keywords: ['pdf içindekiler', 'içindekiler oluşturucu', 'pdf dizin', 'belge gezinme'],
    description: `
      <p>İçindekiler, PDF belgeleriniz için gezilebilir bir içindekiler sayfası oluşturur. İÇK, mevcut yer imlerinden veya özel girişlerden oluşturulabilir ve okuyuculara bir genel bakış ve hızlı gezinme sağlar.</p>
      <p>Farklı stiller, yazı tipleri ve düzenlerle görünümü özelleştirin. Oluşturulan İÇK, doğrudan referans verilen sayfalara atlayan tıklanabilir bağlantılar içerir.</p>
      <p>Tüm işlemler yerel olarak tarayıcınızda gerçekleşir, böylece belgeleriniz gizli kalır.</p>
    `,
    howToUse: [
      { step: 1, title: 'PDF\'nizi Yükleyin', description: 'PDF dosyanızı sürükleyip bırakın veya belgeyi seçmek için tıklayın.' },
      { step: 2, title: 'İÇK\'yi Yapılandırın', description: 'Yer imlerinden oluşturmayı veya özel girişler oluşturmayı seçin. Stil ve konumlandırma seçeneklerini seçin.' },
      { step: 3, title: 'Oluştur ve İndir', description: 'İçindekiler oluşturmak için Oluştur\'a tıklayın ve güncellenmiş PDF\'nizi indirin.' },
    ],
    useCases: [
      { title: 'Akademik Makaleler', description: 'Tezlere, tezlere ve araştırma makalelerine profesyonel bir içindekiler ekleyin.', icon: 'graduation-cap' },
      { title: 'İş Raporları', description: 'Paydaşlar için net bölüm listeleriyle gezilebilir raporlar oluşturun.', icon: 'bar-chart' },
      { title: 'Kullanım Kılavuzları', description: 'Teknik dokümantasyon ve kullanım kılavuzları için kapsamlı İÇK oluşturun.', icon: 'book' },
    ],
    faq: [
      { question: 'İÇK görünümünü özelleştirebilir miyim?', answer: 'Evet, içindekileriniz için farklı stiller, yazı tipleri ve düzenler seçebilirsiniz.' },
      { question: 'İÇK nereye eklenir?', answer: 'Varsayılan olarak İÇK belgenin başına eklenir, ancak farklı bir konum seçebilirsiniz.' },
      { question: 'İÇK girişleri tıklanabilir mi?', answer: 'Evet, her giriş ilgili sayfaya giden tıklanabilir bir bağlantıdır.' },
    ],
  },

  'page-numbers': {
    title: 'Sayfa Numaraları',
    metaDescription: 'PDF belgelere sayfa numaraları ekleyin. Konum, format ve başlangıç numarasını özelleştirin.',
    keywords: ['sayfa numarası ekle', 'pdf sayfa numaraları', 'pdf sayfalarını numaralandır', 'pdf sayfalama'],
    description: `
      <p>Sayfa Numaraları, PDF belgelerinize özelleştirilebilir sayfa numaralandırma ekler. Çeşitli formatlar, konumlar ve stiller arasından belgenizin tasarımına uygun olanı seçin.</p>
      <p>Başlangıç numarasını ayarlayabilir, belirli sayfaları atlayabilir ve farklı numaralandırma formatları (1, 2, 3 veya i, ii, iii) kullanabilirsiniz. Profesyonel belgelerde uygun sayfalama oluşturmak için mükemmeldir.</p>
      <p>Tüm işlemler yerel olarak tarayıcınızda gerçekleşir, böylece belgeleriniz gizli kalır.</p>
    `,
    howToUse: [
      { step: 1, title: 'PDF\'nizi Yükleyin', description: 'PDF dosyanızı sürükleyip bırakın veya belgeyi seçmek için tıklayın.' },
      { step: 2, title: 'Numaralandırmayı Yapılandırın', description: 'Konum, format, başlangıç numarası ve hangi sayfaların numaralandırılacağını seçin.' },
      { step: 3, title: 'Uygula ve İndir', description: 'Sayfa numaralarını eklemek için Uygula\'ya tıklayın ve güncellenmiş PDF\'nizi indirin.' },
    ],
    useCases: [
      { title: 'Profesyonel Belgeler', description: 'Raporlara, tekliflere ve iş belgelerine sayfa numaraları ekleyin.', icon: 'file-text' },
      { title: 'Akademik Makaleler', description: 'Akademik format gereksinimlerine göre sayfaları numaralandırın.', icon: 'graduation-cap' },
      { title: 'Hukuki Belgeler', description: 'Sözleşmelere ve hukuki başvurulara uygun sayfalama ekleyin.', icon: 'scale' },
    ],
    faq: [
      { question: 'İlk sayfayı atlayabilir miyim?', answer: 'Evet, hangi sayfaların numaralandırılacağını ve hangilerinin atlanacağını, örneğin başlık sayfaları veya kapak sayfaları belirtebilirsiniz.' },
      { question: 'Hangi numara formatları mevcut?', answer: 'Arap rakamları (1, 2, 3), Roma rakamları (i, ii, iii veya I, II, III) veya harfler (a, b, c) kullanabilirsiniz.' },
      { question: '"Sayfa X / Y" formatı ekleyebilir miyim?', answer: 'Evet, numaralandırma formatınıza toplam sayfa sayısını dahil edebilirsiniz.' },
    ],
  },

  'add-watermark': {
    title: 'Filigran Ekle',
    metaDescription: 'PDF dosyalarına metin veya görüntü filigranları ekleyin. Belgelerinizi koruyun ve markalayın.',
    keywords: ['filigran ekle', 'pdf filigran', 'pdf damga', 'pdf markala', 'pdf koru'],
    description: `
      <p>Filigran Ekle, PDF belgelerinize metin veya görüntü filigranları yerleştirmenizi sağlar. Filigranlar belge durumunu (Taslak, Gizli) belirtebilir, markalama ekleyebilir veya yetkisiz kopyalamayı caydırabilir.</p>
      <p>Filigranın konumunu, boyutunu, opaklığını, döndürmesini ve rengini özelleştirin. Tüm sayfalara veya belirli sayfalara uygulayın. Araç hem metin hem de görüntü filigranlarını destekler.</p>
      <p>Tüm işlemler yerel olarak tarayıcınızda gerçekleşir, böylece belgeleriniz gizli kalır.</p>
    `,
    howToUse: [
      { step: 1, title: 'PDF\'nizi Yükleyin', description: 'PDF dosyanızı sürükleyip bırakın veya belgeyi seçmek için tıklayın.' },
      { step: 2, title: 'Filigran Oluşturun', description: 'Filigranınız için metin girin veya bir görüntü yükleyin. Konum, boyut, opaklık ve döndürmeyi ayarlayın.' },
      { step: 3, title: 'Uygula ve İndir', description: 'Filigranı eklemek için Uygula\'ya tıklayın ve güncellenmiş PDF\'nizi indirin.' },
    ],
    useCases: [
      { title: 'Belge Koruması', description: 'Belge durumunu belirtmek için "Gizli" veya "Taslak" filigranları ekleyin.', icon: 'shield' },
      { title: 'Belge Markalama', description: 'Resmi belgelere şirket logoları veya adları ekleyin.', icon: 'award' },
      { title: 'Telif Hakkı Bildirimi', description: 'Fikri mülkiyeti korumak için telif hakkı bilgisi ekleyin.', icon: 'copyright' },
    ],
    faq: [
      { question: 'Filigran olarak görüntü kullanabilir miyim?', answer: 'Evet, filigran olarak kullanmak için PNG, JPG veya SVG görüntüleri yükleyebilirsiniz.' },
      { question: 'Filigranı yarı saydam yapabilir miyim?', answer: 'Evet, opaklığı tamamen saydandan tamamen opağa kadar ayarlayabilirsiniz.' },
      { question: 'Farklı sayfalara farklı filigranlar uygulayabilir miyim?', answer: 'Araç aynı filigranı seçili sayfalara uygular. Farklı filigranlar için belgeyi birden fazla kez işleyin.' },
    ],
  },

  'header-footer': {
    title: 'Üstbilgi ve Altbilgi',
    metaDescription: 'PDF belgelere üstbilgi ve altbilgi ekleyin. Sayfa numaraları, tarihler ve özel metin ekleyin.',
    keywords: ['pdf üstbilgi', 'pdf altbilgi', 'üstbilgi altbilgi ekle', 'pdf antetli kağıt'],
    description: `
      <p>Üstbilgi ve Altbilgi, PDF belgelerinize özelleştirilebilir üstbilgi ve altbilgiler ekler. Üstbilgi veya altbilgi alanlarına sayfa numaraları, tarihler, belge başlıkları veya herhangi bir özel metin ekleyin.</p>
      <p>İçeriği üstbilgi/altbilginin soluna, ortasına veya sağına konumlandırın. Gerekirse tek ve çift sayfalar için farklı içerik kullanın. Tutarlı formatlamaya sahip profesyonel belgeler oluşturmak için mükemmeldir.</p>
      <p>Tüm işlemler yerel olarak tarayıcınızda gerçekleşir, böylece belgeleriniz gizli kalır.</p>
    `,
    howToUse: [
      { step: 1, title: 'PDF\'nizi Yükleyin', description: 'PDF dosyanızı sürükleyip bırakın veya belgeyi seçmek için tıklayın.' },
      { step: 2, title: 'Üstbilgi/Altbilgi Yapılandırın', description: 'Üstbilgi ve altbilgi alanları için metin girin. Sayfa numaraları, tarihler veya özel metin ekleyin.' },
      { step: 3, title: 'Uygula ve İndir', description: 'Üstbilgi/altbilgi eklemek için Uygula\'ya tıklayın ve güncellenmiş PDF\'nizi indirin.' },
    ],
    useCases: [
      { title: 'İş Belgeleri', description: 'Profesyonel belgelere şirket adı ve sayfa numaraları ekleyin.', icon: 'briefcase' },
      { title: 'Hukuki Belgeler', description: 'Hukuki başvurulara dava numaraları, tarihler ve sayfa referansları ekleyin.', icon: 'scale' },
      { title: 'Akademik Makaleler', description: 'Makale başlığı ve yazar adıyla çalışan üstbilgiler ekleyin.', icon: 'graduation-cap' },
    ],
    faq: [
      { question: 'Tek ve çift sayfalarda farklı üstbilgiler olabilir mi?', answer: 'Evet, tek ve çift sayfalar için farklı içerik yapılandırabilirsiniz.' },
      { question: 'Mevcut tarihi dahil edebilir miyim?', answer: 'Evet, mevcut tarihi gösteren dinamik tarih alanları ekleyebilirsiniz.' },
      { question: 'Belirli sayfalarda üstbilgi/altbilgiyi atlayabilir miyim?', answer: 'Evet, hangi sayfaların üstbilgi/altbilgisi olması gerektiğini ve hangilerinin atlanması gerektiğini belirtebilirsiniz.' },
    ],
  },

  'invert-colors': {
    title: 'Renkleri Ters Çevir',
    metaDescription: 'PDF renklerini karanlık mod okuma için ters çevirin. Belgeleri negatif renklere dönüştürün.',
    keywords: ['pdf renkleri ters çevir', 'pdf karanlık mod', 'negatif pdf', 'renkleri tersine çevir'],
    description: `
      <p>Renkleri Ters Çevir, PDF belgelerinizdeki renkleri tersine çevirerek negatif görüntü efekti oluşturur. Bu, özellikle düşük ışık koşullarında daha kolay okuma için belgelerin karanlık mod versiyonlarını oluşturmak için kullanışlıdır.</p>
      <p>Araç tüm renkleri veya görüntüler gibi belirli öğeleri seçici olarak koruyabilir. Gece belgeleri okurken göz yorgunluğunu azaltmak için mükemmeldir.</p>
      <p>Tüm işlemler yerel olarak tarayıcınızda gerçekleşir, böylece belgeleriniz gizli kalır.</p>
    `,
    howToUse: [
      { step: 1, title: 'PDF\'nizi Yükleyin', description: 'PDF dosyanızı sürükleyip bırakın veya belgeyi seçmek için tıklayın.' },
      { step: 2, title: 'Seçenekleri Yapılandırın', description: 'Tüm içeriği ters çevirmeyi veya görüntüleri korumayı seçin.' },
      { step: 3, title: 'Ters Çevir ve İndir', description: 'Belgeyi işlemek için Ters Çevir\'e tıklayın ve sonucu indirin.' },
    ],
    useCases: [
      { title: 'Gece Okuma', description: 'Gece rahat okuma için belgelerin karanlık mod versiyonlarını oluşturun.', icon: 'moon' },
      { title: 'Göz Yorgunluğunu Azalt', description: 'Uzun okuma süreleri sırasında göz yorgunluğunu azaltmak için parlak belgeleri ters çevirin.', icon: 'eye' },
      { title: 'Mürekkep Tasarrufu', description: 'Taslakları yazdırırken mürekkep kullanımını azaltmak için belgeleri ters çevirin.', icon: 'printer' },
    ],
    faq: [
      { question: 'Görüntüler de ters çevrilecek mi?', answer: 'Varsayılan olarak evet. Metni ve arka planları ters çevirirken orijinal görüntüleri korumayı seçebilirsiniz.' },
      { question: 'Yalnızca belirli sayfaları ters çevirebilir miyim?', answer: 'Evet, hangi sayfaların ters çevrileceğini seçebilirsiniz.' },
      { question: 'Ters çevirme işlemi tersine çevrilebilir mi?', answer: 'Belgeyi tekrar ters çevirerek yaklaşık olarak orijinal renklere dönebilirsiniz.' },
    ],
  },

  'background-color': {
    title: 'Arka Plan Rengi',
    metaDescription: 'PDF arka plan rengini değiştirin. Belge sayfalarına renkli arka planlar ekleyin.',
    keywords: ['pdf arka plan rengi', 'pdf arka planını değiştir', 'renkli pdf', 'pdf sayfa rengi'],
    description: `
      <p>Arka Plan Rengi, PDF sayfalarınıza arka plan renkleri eklemenize veya değiştirmenize olanak tanır. Bu, okunabilirliği artırabilir, görsel ilgi ekleyebilir veya markalama gereksinimlerinize uymak için kullanılabilir.</p>
      <p>Arka plan için herhangi bir renk seçin ve tüm sayfalara veya seçili sayfalara uygulayın. Araç, arka plan katmanını eklerken mevcut tüm içeriği korur.</p>
      <p>Tüm işlemler yerel olarak tarayıcınızda gerçekleşir, böylece belgeleriniz gizli kalır.</p>
    `,
    howToUse: [
      { step: 1, title: 'PDF\'nizi Yükleyin', description: 'PDF dosyanızı sürükleyip bırakın veya belgeyi seçmek için tıklayın.' },
      { step: 2, title: 'Renk Seçin', description: 'Renk seçiciyi kullanarak bir arka plan rengi seçin veya hex kodu girin.' },
      { step: 3, title: 'Uygula ve İndir', description: 'Arka planı eklemek için Uygula\'ya tıklayın ve güncellenmiş PDF\'nizi indirin.' },
    ],
    useCases: [
      { title: 'Okunabilirliği İyileştir', description: 'Göz yorgunluğunu azaltmak için hafif krem veya sepya arka planı ekleyin.', icon: 'eye' },
      { title: 'Belge Markalama', description: 'Pazarlama materyalleri için marka renklerini arka plan olarak kullanın.', icon: 'palette' },
      { title: 'Bölümleri Vurgula', description: 'Belge bölümlerini ayırt etmek için farklı arka plan renkleri kullanın.', icon: 'layers' },
    ],
    faq: [
      { question: 'Arka plan mevcut içeriği kaplayacak mı?', answer: 'Hayır, arka plan mevcut içeriğin arkasına eklenir ve tüm metin ve görüntüleri korur.' },
      { question: 'Farklı sayfalar için farklı renkler kullanabilir miyim?', answer: 'Farklı sayfalarda farklı renkler için belgeyi birden fazla kez işlemeniz gerekir.' },
      { question: 'Mevcut bir arka planı kaldırabilir miyim?', answer: 'Bu araç arka plan ekler. Arka planları kaldırmak için PDF Düzenle aracını kullanmanız gerekebilir.' },
    ],
  },

  'text-color': {
    title: 'Metin Rengini Değiştir',
    metaDescription: 'PDF belgelerindeki metin rengini değiştirin. Tüm metin içeriğinin rengini değiştirin.',
    keywords: ['pdf metin rengi değiştir', 'pdf metin rengi', 'metin rengini değiştir', 'pdf metnini yeniden renklendir'],
    description: `
      <p>Metin Rengini Değiştir, PDF belgelerinizdeki metnin rengini değiştirmenizi sağlar. Bu, kontrastı iyileştirmek, markalamaya uymak veya belgelerin görsel varyasyonlarını oluşturmak için kullanışlıdır.</p>
      <p>Yeni bir renk seçin ve belgedeki tüm metne uygulayın. Araç, görüntüleri ve diğer içeriği korurken metin öğelerini işler.</p>
      <p>Tüm işlemler yerel olarak tarayıcınızda gerçekleşir, böylece belgeleriniz gizli kalır.</p>
    `,
    howToUse: [
      { step: 1, title: 'PDF\'nizi Yükleyin', description: 'PDF dosyanızı sürükleyip bırakın veya belgeyi seçmek için tıklayın.' },
      { step: 2, title: 'Renk Seçin', description: 'Renk seçiciyi kullanarak yeni bir metin rengi seçin veya hex kodu girin.' },
      { step: 3, title: 'Uygula ve İndir', description: 'Metin rengini değiştirmek için Uygula\'ya tıklayın ve güncellenmiş PDF\'nizi indirin.' },
    ],
    useCases: [
      { title: 'Kontrastı İyileştir', description: 'Arka plana karşı okunabilirliği artırmak için metin rengini değiştirin.', icon: 'contrast' },
      { title: 'Marka Tutarlılığı', description: 'Metin renklerini marka yönergelerine uyacak şekilde güncelleyin.', icon: 'palette' },
      { title: 'Erişilebilirlik', description: 'Erişilebilirlik kontrast gereksinimlerini karşılamak için metin renklerini ayarlayın.', icon: 'accessibility' },
    ],
    faq: [
      { question: 'Tüm metin değiştirilecek mi?', answer: 'Evet, araç belgedeki tüm metin öğelerinin rengini değiştirir.' },
      { question: 'Yalnızca belirli metni değiştirebilir miyim?', answer: 'Bu araç tüm metni değiştirir. Seçici değişiklikler için PDF Düzenle aracını kullanın.' },
      { question: 'Biçimlendirilmiş metin (kalın, italik) korunacak mı?', answer: 'Evet, metin biçimlendirmesi korunur; yalnızca renk değişir.' },
    ],
  },

  'add-stamps': {
    title: 'Damga Ekle',
    metaDescription: 'PDF belgelere damgalar ekleyin. Onay, inceleme ve daha fazlası için önceden ayarlanmış veya özel damgalar kullanın.',
    keywords: ['pdf damgaları', 'damga ekle', 'onay damgası', 'pdf kauçuk damga'],
    description: `
      <p>Damga Ekle, PDF belgelerinize damga görüntüleri yerleştirmenizi sağlar. "Onaylandı", "Reddedildi", "Taslak" gibi önceden ayarlanmış damgaları kullanın veya özel damga görüntüleri yükleyin.</p>
      <p>Damgalayı sayfanın herhangi bir yerine konumlandırın, boyutlandırın ve tek veya birden fazla sayfaya uygulayın. Belge iş akışları, onaylar ve durum göstergeleri için mükemmeldir.</p>
      <p>Tüm işlemler yerel olarak tarayıcınızda gerçekleşir, böylece belgeleriniz gizli kalır.</p>
    `,
    howToUse: [
      { step: 1, title: 'PDF\'nizi Yükleyin', description: 'PDF dosyanızı sürükleyip bırakın veya belgeyi seçmek için tıklayın.' },
      { step: 2, title: 'Damga Seçin', description: 'Önceden ayarlanmış bir damga seçin veya özel bir damga görüntüsü yükleyin.' },
      { step: 3, title: 'Konumlandır ve Uygula', description: 'Damgayı yerleştirmek için tıklayın, konum ve boyutu ayarlayın, ardından indirin.' },
    ],
    useCases: [
      { title: 'Belge Onayı', description: 'İnceleme iş akışlarındaki belgelere "Onaylandı" veya "Reddedildi" damgaları ekleyin.', icon: 'check-circle' },
      { title: 'Durum Belirtme', description: 'Belgeleri "Taslak", "Nihai" veya "Gizli" olarak işaretleyin.', icon: 'tag' },
      { title: 'Kalite Kontrolü', description: 'Denetim veya inceleme tamamlandığını belirtmek için KK damgaları ekleyin.', icon: 'clipboard-check' },
    ],
    faq: [
      { question: 'Hangi önceden ayarlanmış damgalar mevcut?', answer: 'Önceden ayarlananlar arasında Onaylandı, Reddedildi, Taslak, Nihai, Gizli, Kopya ve daha fazlası bulunur.' },
      { question: 'Özel damgalar yükleyebilir miyim?', answer: 'Evet, özel damga olarak kullanmak için PNG veya JPG görüntüleri yükleyebilirsiniz.' },
      { question: 'Tek bir belgeye birden fazla damga ekleyebilir miyim?', answer: 'Evet, birden fazla damga ekleyebilir ve her birini bağımsız olarak konumlandırabilirsiniz.' },
    ],
  },

  'remove-annotations': {
    title: 'Açıklamaları Kaldır',
    metaDescription: 'PDF dosyalarından açıklamaları kaldırın. Yorumları, vurgulamaları ve işaretlemeleri silin.',
    keywords: ['pdf açıklamalarını kaldır', 'yorumları sil', 'vurgulamaları kaldır', 'pdf temizle'],
    description: `
      <p>Açıklamaları Kaldır, PDF belgelerinizden yorumları, vurgulamaları, yapışkan notları ve diğer açıklamaları kaldırır. Bu, işaretlemesiz temiz bir belge versiyonu oluşturur.</p>
      <p>Tüm açıklamaları kaldırabilir veya belirli türleri seçici olarak kaldırabilirsiniz. İncelenmiş belgelerin son versiyonlarını oluşturmak veya hassas yorumları kaldırmak için mükemmeldir.</p>
      <p>Tüm işlemler yerel olarak tarayıcınızda gerçekleşir, böylece belgeleriniz gizli kalır.</p>
    `,
    howToUse: [
      { step: 1, title: 'PDF\'nizi Yükleyin', description: 'PDF dosyanızı sürükleyip bırakın veya belgeyi seçmek için tıklayın.' },
      { step: 2, title: 'Açıklama Türlerini Seçin', description: 'Kaldırılacak açıklama türlerini seçin: yorumlar, vurgulamalar, bağlantılar vb.' },
      { step: 3, title: 'Kaldır ve İndir', description: 'Açıklamaları kaldırmak için Kaldır\'a tıklayın ve temiz PDF\'nizi indirin.' },
    ],
    useCases: [
      { title: 'Belgeleri Sonuçlandır', description: 'Son belgeleri yayınlamadan önce inceleme yorumlarını ve işaretlemeyi kaldırın.', icon: 'file-check' },
      { title: 'Gizlilik Koruması', description: 'Hassas bilgiler içerebilecek yorumları kaldırarak paylaşımdan önce belgeleri temizleyin.', icon: 'shield' },
      { title: 'Temiz Dağıtım', description: 'Dağıtım için açıklamalı belgelerin temiz kopyalarını oluşturun.', icon: 'copy' },
    ],
    faq: [
      { question: 'Hangi açıklama türleri kaldırılabilir?', answer: 'Yorumlar, vurgulamalar, altı çizili metinler, üstü çizili metinler, yapışkan notlar, damgalar ve bağlantılar kaldırılabilir.' },
      { question: 'Bazı açıklamaları tutabilir miyim?', answer: 'Evet, hangi açıklama türlerinin kaldırılacağını ve hangilerinin tutulacağını seçebilirsiniz.' },
      { question: 'Bu işlem tersine çevrilebilir mi?', answer: 'Hayır, açıklama kaldırma kalıcıdır. Gerekirse orijinalin yedeğini tutun.' },
    ],
  },

  'form-filler': {
    title: 'Form Doldurucu',
    metaDescription: 'PDF formlarını çevrimiçi doldurun. Etkileşimli PDF formlarını yazdırmadan tamamlayın.',
    keywords: ['pdf formu doldur', 'pdf form doldurucu', 'pdf formunu tamamla', 'etkileşimli pdf'],
    description: `
      <p>Form Doldurucu, etkileşimli PDF formlarını doğrudan tarayıcınızda tamamlamanızı sağlar. Belgeleri yazdırmadan metin alanlarını doldurun, onay kutularını işaretleyin, seçenekleri seçin ve imza ekleyin.</p>
      <p>Araç standart PDF formlarını ve XFA formlarını destekler. Doldurulan verileriniz kaydedilebilir ve form daha fazla düzenlemeyi önlemek için düzleştirilebilir.</p>
      <p>Tüm işlemler yerel olarak tarayıcınızda gerçekleşir, böylece form verileriniz gizli kalır.</p>
    `,
    howToUse: [
      { step: 1, title: 'PDF Formunuzu Yükleyin', description: 'PDF formunuzu sürükleyip bırakın veya dosyayı seçmek için tıklayın.' },
      { step: 2, title: 'Formu Doldurun', description: 'Metin girmek, onay kutularını işaretlemek veya seçenekleri seçmek için form alanlarına tıklayın.' },
      { step: 3, title: 'Kaydet ve İndir', description: 'Girişlerinizi korumak için Kaydet\'e tıklayın ve doldurulmuş formu indirin.' },
    ],
    useCases: [
      { title: 'Başvuru Formları', description: 'İş başvurularını, izin başvurularını ve kayıt formlarını tamamlayın.', icon: 'clipboard' },
      { title: 'Vergi Formları', description: 'Vergi belgelerini ve finansal formları elektronik olarak doldurun.', icon: 'file-text' },
      { title: 'Sözleşmeler', description: 'İmzalamadan önce sözleşme formlarını bilgilerinizle tamamlayın.', icon: 'file-signature' },
    ],
    faq: [
      { question: 'İlerlememi kaydedebilir miyim?', answer: 'Evet, kısmen doldurulmuş formları kaydedebilir ve daha sonra devam edebilirsiniz.' },
      { question: 'Form düzleştirme nedir?', answer: 'Düzleştirme, form alanlarını statik içeriğe dönüştürerek daha fazla düzenlemeyi önler.' },
      { question: 'XFA formları destekleniyor mu?', answer: 'Evet, araç hem standart AcroForms hem de XFA formlarını destekler.' },
    ],
  },

  'form-creator': {
    title: 'Form Oluşturucu',
    metaDescription: 'Doldurulabilir PDF formları oluşturun. Belgelere metin alanları, onay kutuları ve açılır menüler ekleyin.',
    keywords: ['pdf formu oluştur', 'pdf form oluşturucu', 'doldurulabilir pdf', 'form alanları ekle'],
    description: `
      <p>Form Oluşturucu, statik PDF belgelerini etkileşimli doldurulabilir formlara dönüştürür. Profesyonel formlar oluşturmak için metin alanları, onay kutuları, radyo düğmeleri, açılır menüler ve daha fazlasını ekleyin.</p>
      <p>Form öğelerini belgenize sürükleyip bırakın, alan özelliklerini yapılandırın ve elektronik olarak doldurulabilir formlar oluşturun. Başvurular, anketler ve veri toplama formları oluşturmak için mükemmeldir.</p>
      <p>Tüm işlemler yerel olarak tarayıcınızda gerçekleşir, böylece belgeleriniz gizli kalır.</p>
    `,
    howToUse: [
      { step: 1, title: 'PDF\'nizi Yükleyin', description: 'PDF dosyanızı sürükleyip bırakın veya forma dönüştürmek istediğiniz belgeyi seçmek için tıklayın.' },
      { step: 2, title: 'Form Alanları Ekle', description: 'Araç çubuğundan alan türlerini seçin ve belgeye yerleştirmek için tıklayın.' },
      { step: 3, title: 'Yapılandır ve Kaydet', description: 'Alan özelliklerini ayarlayın, ardından doldurulabilir PDF formunuzu kaydedin ve indirin.' },
    ],
    useCases: [
      { title: 'Başvuru Formları', description: 'Doldurulabilir iş başvuruları, üyelik formları ve kayıtlar oluşturun.', icon: 'user-plus' },
      { title: 'Anketler', description: 'Veri toplama için etkileşimli anketler ve soru formları oluşturun.', icon: 'clipboard-list' },
      { title: 'Sipariş Formları', description: 'Miktar alanları ve onay kutularıyla ürün sipariş formları oluşturun.', icon: 'shopping-cart' },
    ],
    faq: [
      { question: 'Hangi alan türlerini ekleyebilirim?', answer: 'Metin alanları, onay kutuları, radyo düğmeleri, açılır menüler, tarih seçiciler ve imza alanları.' },
      { question: 'Alanları zorunlu yapabilir miyim?', answer: 'Evet, alanları zorunlu olarak işaretleyebilir ve doğrulama kuralları ekleyebilirsiniz.' },
      { question: 'Hesaplamalar ekleyebilir miyim?', answer: 'Sayısal alanlara toplama ve ortalama gibi temel hesaplamalar eklenebilir.' },
    ],
  },

  'remove-blank-pages': {
    title: 'Boş Sayfaları Kaldır',
    metaDescription: 'PDF belgelerinden boş sayfaları otomatik olarak algılayın ve kaldırın.',
    keywords: ['boş sayfaları kaldır', 'boş sayfaları sil', 'pdf temizle', 'pdf boş sayfa kaldırıcı'],
    description: `
      <p>Boş Sayfaları Kaldır, PDF belgelerinizden boş sayfaları otomatik olarak algılar ve kaldırır. Bu, taranmış belgeleri temizlemek, ayırıcı sayfaları kaldırmak veya kazara dahil edilen boş sayfaları ortadan kaldırmak için kullanışlıdır.</p>
      <p>Araç, gerçekten boş sayfaları tanımlarken minimum içeriğe sahip sayfaları korumak için akıllı algılama kullanır. "Boş" olarak kabul edilenleri kontrol etmek için hassasiyet eşiğini ayarlayabilirsiniz.</p>
      <p>Tüm işlemler yerel olarak tarayıcınızda gerçekleşir, böylece belgeleriniz gizli kalır.</p>
    `,
    howToUse: [
      { step: 1, title: 'PDF\'nizi Yükleyin', description: 'PDF dosyanızı sürükleyip bırakın veya belgeyi seçmek için tıklayın.' },
      { step: 2, title: 'Eşiği Ayarlayın', description: 'Gerekirse boş algılama eşiğini ayarlayın (varsayılan çoğu belge için çalışır).' },
      { step: 3, title: 'Kaldır ve İndir', description: 'Boş sayfaları silmek için Kaldır\'a tıklayın ve temizlenmiş PDF\'nizi indirin.' },
    ],
    useCases: [
      { title: 'Taranmış Belgeleri Temizle', description: 'Toplu taranmış belgelerden boş sayfaları kaldırın.', icon: 'scan' },
      { title: 'Ayırıcıları Kaldır', description: 'Birleştirilmiş belgelerden boş ayırıcı sayfaları silin.', icon: 'minus' },
      { title: 'Dosya Boyutunu Azalt', description: 'Gereksiz boş sayfaları kaldırarak belge boyutunu azaltın.', icon: 'minimize-2' },
    ],
    faq: [
      { question: 'Boş algılama nasıl çalışır?', answer: 'Araç sayfa içeriğini analiz eder ve minimum veya görünür içeriği olmayan sayfaları boş olarak kabul eder.' },
      { question: 'Hangi sayfaların kaldırılacağını önizleyebilir miyim?', answer: 'Evet, algılanan boş sayfalar kaldırmadan önce inceleme için vurgulanır.' },
      { question: 'Bir sayfanın yalnızca üstbilgi/altbilgisi varsa?', answer: 'Minimum içeriğe sahip sayfaların boş olarak kabul edilip edilmeyeceğini belirlemek için eşiği ayarlayabilirsiniz.' },
    ],
  },

  // ==================== PDF'E DÖNÜŞTÜR ====================
  'image-to-pdf': {
    title: 'Görüntüden PDF\'ye',
    metaDescription: 'Herhangi bir görüntüyü PDF\'ye dönüştürün. JPG, PNG, WebP, BMP, TIFF, SVG ve HEIC formatları için destek.',
    keywords: ['görüntü pdf\'ye', 'görüntü dönüştür', 'fotoğraf pdf\'ye', 'resim pdf\'ye'],
    description: `
      <p>Görüntüden PDF\'ye, herhangi bir formatındaki görüntüleri PDF belgelerine dönüştürür. JPG, PNG, WebP, BMP, TIFF, SVG ve HEIC formatları için destek, bu evrensel görüntü dönüştürücü yapar.</p>
      <p>Birden fazla görüntüyü tek bir PDF\'de birleştirin, bunları herhangi bir sırayla düzenleyin ve sayfa boyutu ile yönlendirmeyi özelleştirin. Fotoğraf albümleri, belge arşivleri veya portföyler oluşturmak için mükemmeldir.</p>
      <p>Tüm dönüşüm işlemleri tarayıcınızda gerçekleşir, böylece görüntüleriniz gizli kalır.</p>
    `,
    howToUse: [
      { step: 1, title: 'Görüntüleri Yükleyin', description: 'Desteklenen herhangi bir formattaki görüntüleri sürükleyip bırakın veya dosya seçmek için tıklayın.' },
      { step: 2, title: 'Düzenle ve Yapılandır', description: 'Görüntüleri yeniden sıralayın ve sayfa boyutu ile yönlendirme seçeneklerini seçin.' },
      { step: 3, title: 'Dönüştür ve İndir', description: 'PDF\'nizi oluşturmak için Dönüştür\'e tıklayın ve sonucu indirin.' },
    ],
    useCases: [
      { title: 'Fotoğraf Koleksiyonları', description: 'Çeşitli kaynaklardan fotoğrafları tek bir PDF albümünde birleştirin.', icon: 'images' },
      { title: 'Karışık Format Belgeleri', description: 'Farklı formatlardaki görüntüleri birleşik bir PDF\'ye dönüştürün.', icon: 'file-stack' },
      { title: 'Arşiv Oluşturma', description: 'Görüntü koleksiyonlarından uzun vadeli depolama için PDF arşivleri oluşturun.', icon: 'archive' },
    ],
    faq: [
      { question: 'Hangi görüntü formatları destekleniyor?', answer: 'JPG, JPEG, PNG, WebP, BMP, TIFF, TIF, SVG, HEIC ve HEIF formatlarının tümü desteklenir.' },
      { question: 'Farklı görüntü formatlarını karıştırabilir miyim?', answer: 'Evet, farklı formatlardaki görüntüleri tek bir PDF\'de birleştirebilirsiniz.' },
      { question: 'Görüntü kalitesi korunacak mı?', answer: 'Evet, görüntüler orijinal kalitelerinde gömülür. İsteğe bağlı olarak sıkıştırmayı seçebilirsiniz.' },
    ],
  },

  'png-to-pdf': {
    title: 'PNG\'den PDF\'ye',
    metaDescription: 'PNG görüntülerini PDF\'ye dönüştürün. Şeffaflığı koruyun ve birden fazla PNG dosyasını birleştirin.',
    keywords: ['png pdf\'ye', 'png dönüştür', 'png dönüştürücü', 'şeffaf görüntü pdf\'ye'],
    description: `
      <p>PNG\'den PDF\'ye, PNG görüntülerinizi şeffaflığı koruyarak PDF belgelerine dönüştürür. Grafikler, logolar, ekran görüntüleri ve şeffaf arka planlı görüntüler için mükemmeldir.</p>
      <p>Birden fazla PNG dosyasını tek bir PDF\'de birleştirin, bunları herhangi bir sırayla düzenleyin ve sayfa ayarlarını özelleştirin. Dönüşüm, orijinal görüntülerinizin yüksek kalitesini korur.</p>
      <p>Tüm dönüşüm işlemleri tarayıcınızda gerçekleşir, böylece görüntüleriniz gizli kalır.</p>
    `,
    howToUse: [
      { step: 1, title: 'PNG Dosyalarını Yükleyin', description: 'PNG görüntülerinizi sürükleyip bırakın veya dosya seçmek için tıklayın.' },
      { step: 2, title: 'Düzenle ve Yapılandır', description: 'Görüntüleri yeniden sıralayın ve sayfa boyutu seçeneklerini seçin.' },
      { step: 3, title: 'Dönüştür ve İndir', description: 'PDF\'nizi oluşturmak için Dönüştür\'e tıklayın ve indirin.' },
    ],
    useCases: [
      { title: 'Grafik Portföyü', description: 'PNG grafikleri ve tasarımları profesyonel bir portföyde derleyin.', icon: 'palette' },
      { title: 'Ekran Görüntüsü Dokümantasyonu', description: 'Ekran görüntülerini PDF dokümantasyonuna dönüştürün.', icon: 'monitor' },
      { title: 'Logo Koleksiyonları', description: 'Logo ve marka varlıklarının PDF kataloglarını oluşturun.', icon: 'award' },
    ],
    faq: [
      { question: 'Şeffaflık korunuyor mu?', answer: 'PNG şeffaflığı PDF çıktısında korunur.' },
      { question: 'PNG animasyonlarına ne oluyor?', answer: 'Animasyonlu PNG\'ler ilk kare kullanılarak statik görüntüler olarak dönüştürülür.' },
      { question: 'Arka plan rengi ayarlayabilir miyim?', answer: 'Evet, şeffaf alanlar için bir arka plan rengi seçebilirsiniz.' },
    ],
  },

  'webp-to-pdf': {
    title: 'WebP\'den PDF\'ye',
    metaDescription: 'WebP görüntülerini PDF\'ye dönüştürün. Kalite koruma ile modern görüntü formatı dönüşümü.',
    keywords: ['webp pdf\'ye', 'webp dönüştür', 'webp dönüştürücü', 'web görüntüsü pdf\'ye'],
    description: `
      <p>WebP\'den PDF\'ye, modern WebP görüntülerini PDF belgelerine dönüştürür. WebP, popüler bir web görüntü formatıdır ve bu araç bu görüntüleri yazdırma veya arşivleme için kolayca dönüştürmenizi sağlar.</p>
      <p>Özelleştirilebilir sayfa ayarlarıyla birden fazla WebP dosyasını tek bir PDF\'de birleştirin. Dönüşüm, görüntü kalitesini korurken kompakt PDF dosyaları oluşturur.</p>
      <p>Tüm dönüşüm işlemleri tarayıcınızda gerçekleşir, böylece görüntüleriniz gizli kalır.</p>
    `,
    howToUse: [
      { step: 1, title: 'WebP Dosyalarını Yükleyin', description: 'WebP görüntülerinizi sürükleyip bırakın veya dosya seçmek için tıklayın.' },
      { step: 2, title: 'Seçenekleri Yapılandır', description: 'Görüntüleri düzenleyin ve sayfa boyutu ile yönlendirmeyi seçin.' },
      { step: 3, title: 'Dönüştür ve İndir', description: 'PDF\'nizi oluşturmak için Dönüştür\'e tıklayın.' },
    ],
    useCases: [
      { title: 'Web İçeriği Arşivleme', description: 'Web görüntülerini çevrimdışı arşivleme için PDF\'ye dönüştürün.', icon: 'globe' },
      { title: 'Baskı Hazırlığı', description: 'WebP görüntülerini baskı amaçları için PDF\'ye dönüştürün.', icon: 'printer' },
      { title: 'Format Standartlaştırma', description: 'Modern WebP\'yi evrensel olarak uyumlu PDF\'ye dönüştürün.', icon: 'file-check' },
    ],
    faq: [
      { question: 'WebP formatı nedir?', answer: 'WebP, Google tarafından geliştirilen ve web görüntüleri için üstün sıkıştırma sağlayan modern bir görüntü formatıdır.' },
      { question: 'Kalite korunuyor mu?', answer: 'Evet, dönüşüm orijinal görüntü kalitesini korur.' },
      { question: 'Animasyonlu WebP\'yi dönüştürebilir miyim?', answer: 'Animasyonlu WebP dosyaları statik görüntüler olarak dönüştürülür.' },
    ],
  },

  'svg-to-pdf': {
    title: 'SVG\'den PDF\'ye',
    metaDescription: 'SVG vektör grafiklerini PDF\'ye dönüştürün. Ölçeklenebilirliği ve kaliteyi koruyun.',
    keywords: ['svg pdf\'ye', 'svg dönüştür', 'vektör pdf\'ye', 'ölçeklenebilir grafik pdf\'ye'],
    description: `
      <p>SVG\'den PDF\'ye, ölçeklenebilir vektör grafiklerini vektör kalitelerini koruyarak PDF belgelerine dönüştürür. SVG dosyaları herhangi bir boyutta keskin kalır ve bu kalite PDF çıktısında korunur.</p>
      <p>Logo, simge, illüstrasyon ve teknik çizimleri dönüştürmek için mükemmeldir. Ortaya çıkan PDF, orijinal vektör grafiklerinin ölçeklenebilirliğini korur.</p>
      <p>Tüm dönüşüm işlemleri tarayıcınızda gerçekleşir, böylece dosyalarınız gizli kalır.</p>
    `,
    howToUse: [
      { step: 1, title: 'SVG Dosyalarını Yükleyin', description: 'SVG dosyalarınızı sürükleyip bırakın veya seçmek için tıklayın.' },
      { step: 2, title: 'Ayarları Yapılandır', description: 'Sayfa boyutu ve düzenleme seçeneklerini seçin.' },
      { step: 3, title: 'Dönüştür ve İndir', description: 'Vektör PDF\'nizi oluşturmak için Dönüştür\'e tıklayın.' },
    ],
    useCases: [
      { title: 'Logo Dönüşümü', description: 'SVG logoları baskı materyalleri için PDF\'ye dönüştürün.', icon: 'award' },
      { title: 'Teknik Çizimler', description: 'CAD çıktılarını ve teknik illüstrasyonları PDF\'ye dönüştürün.', icon: 'ruler' },
      { title: 'Simge Koleksiyonları', description: 'Simge setleri ve grafiklerin PDF kataloglarını oluşturun.', icon: 'grid' },
    ],
    faq: [
      { question: 'Vektör kalitesi korunuyor mu?', answer: 'Evet, SVG vektör kalitesi PDF çıktısında tam olarak korunur.' },
      { question: 'Karmaşık SVG\'leri dönüştürebilir miyim?', answer: 'Evet, gradyanlar, filtreler ve efektler içeren karmaşık SVG\'ler desteklenir.' },
      { question: 'Gömülü yazı tiplerine ne oluyor?', answer: 'SVG dosyalarındaki gömülü yazı tipleri PDF\'de korunur.' },
    ],
  },

  'bmp-to-pdf': {
    title: 'BMP\'den PDF\'ye',
    metaDescription: 'BMP bitmap görüntülerini PDF\'ye dönüştürün. Kalite koruma ile eski format desteği.',
    keywords: ['bmp pdf\'ye', 'bmp dönüştür', 'bitmap pdf\'ye', 'bmp dönüştürücü'],
    description: `
      <p>BMP\'den PDF\'ye, bitmap görüntülerini PDF belgelerine dönüştürür. BMP, yaygın olarak Windows ortamlarında kullanılan eski bir görüntü formatıdır ve bu araç bu dosyaları modern PDF formatına kolayca dönüştürmenizi sağlar.</p>
      <p>Özelleştirilebilir ayarlarla birden fazla BMP dosyasını tek bir PDF\'de birleştirin. Dönüşüm, tipik olarak büyük BMP dosyalarını sıkıştırırken görüntü kalitesini korur.</p>
      <p>Tüm dönüşüm işlemleri tarayıcınızda gerçekleşir, böylece görüntüleriniz gizli kalır.</p>
    `,
    howToUse: [
      { step: 1, title: 'BMP Dosyalarını Yükleyin', description: 'BMP görüntülerinizi sürükleyip bırakın veya dosya seçmek için tıklayın.' },
      { step: 2, title: 'Seçenekleri Yapılandır', description: 'Görüntüleri düzenleyin ve sayfa ayarlarını seçin.' },
      { step: 3, title: 'Dönüştür ve İndir', description: 'PDF\'nizi oluşturmak için Dönüştür\'e tıklayın.' },
    ],
    useCases: [
      { title: 'Eski Dosya Dönüşümü', description: 'Eski BMP dosyalarını modern PDF formatına dönüştürün.', icon: 'history' },
      { title: 'Windows Ekran Görüntüleri', description: 'Windows bitmap ekran görüntülerini PDF\'ye dönüştürün.', icon: 'monitor' },
      { title: 'Arşiv Modernizasyonu', description: 'Eski görüntü arşivlerini PDF formatına güncelleyin.', icon: 'archive' },
    ],
    faq: [
      { question: 'Dosya boyutu azaltılacak mı?', answer: 'Evet, BMP dosyaları tipik olarak PDF\'ye dönüştürülürken önemli ölçüde sıkıştırılır.' },
      { question: 'Kalite korunuyor mu?', answer: 'Evet, dönüşüm sırasında görüntü kalitesi korunur.' },
      { question: 'Hangi BMP renk derinlikleri destekleniyor?', answer: 'Tüm standart BMP renk derinlikleri desteklenir, 24-bit ve 32-bit dahil.' },
    ],
  },

  'psd-to-pdf': {
    title: 'PSD\'den PDF\'ye',
    metaDescription: 'Adobe Photoshop (PSD) dosyalarını PDF formatına dönüştürün. Birden fazla dosyayı destekler ve görüntü kalitesini korur.',
    keywords: ['psd pdf\'ye', 'psd dönüştür', 'photoshop pdf\'ye', 'psd dönüştürücü', 'adobe psd pdf\'ye'],
    description: `
      <p>PSD\'den PDF\'ye, Adobe Photoshop (PSD) dosyalarını PDF belgelerine dönüştürür. Bu araç, Photoshop yüklü olmadan PSD tasarımlarını görüntülemenizi ve paylaşmanızı sağlar.</p>
      <p>Birden fazla PSD dosyasını aynı anda dönüştürebilir ve bunları tek bir PDF belgesinde birleştirebilirsiniz. Araç, her PSD dosyasını işleyerek görünür katmanları yüksek kaliteli PDF sayfalarına dönüştürür.</p>
      <p>Tüm dönüşüm işlemleri yerel olarak tarayıcınızda gerçekleşir, böylece tasarımlarınız gizli ve güvende kalır.</p>
    `,
    howToUse: [
      { step: 1, title: 'PSD Dosyalarını Yükleyin', description: 'PSD veya PSB dosyalarınızı sürükleyip bırakın veya cihazınızdan seçmek için tıklayın.' },
      { step: 2, title: 'Sırayı Düzenleyin', description: 'Dosya küçük resimlerini istediğiniz sırayla düzenlemek için sürükleyip bırakın.' },
      { step: 3, title: 'Dönüştür ve İndir', description: 'PSD\'leri işlemek ve PDF belgenizi indirmek için Dönüştür\'e tıklayın.' },
    ],
    useCases: [
      { title: 'Tasarımları Paylaş', description: 'Photoshop\'i olmayan müşteriler veya meslektaşlarla Photoshop tasarımlarını paylaşın.', icon: 'share-2' },
      { title: 'Portföy Oluşturma', description: 'Tasarım çalışmalarınızı profesyonel bir PDF portföyünde derleyin.', icon: 'layout' },
      { title: 'Baskı Hazırlığı', description: 'Tasarımları baskı amaçları için PDF\'ye dönüştürün.', icon: 'printer' },
    ],
    faq: [
      { question: 'Photoshop yüklemem gerekiyor mu?', answer: 'Hayır, bu araç tamamen tarayıcınızda çalışır ve Adobe Photoshop gerektirmez.' },
      { question: 'Katmanlar korunuyor mu?', answer: 'Araç PSD\'nin görünür durumunu işler (birleşik görüntü). Tek tek katmanlar PDF\'de düzleştirilir.' },
      { question: 'Maksimum dosya boyutu nedir?', answer: 'Her dosya için en fazla 100MB yükleyebilirsiniz. Büyük PSD dosyalarının işlenmesi biraz zaman alabilir.' },
    ],
  },

  'heic-to-pdf': {
    title: 'HEIC\'ten PDF\'ye',
    metaDescription: 'iPhone HEIC fotoğraflarını PDF\'ye dönüştürün. Apple görüntü formatı dönüşümü kolaylaştırıldı.',
    keywords: ['heic pdf\'ye', 'heic dönüştür', 'iphone fotoğrafı pdf\'ye', 'apple görüntüsü pdf\'ye'],
    description: `
      <p>HEIC\'ten PDF\'ye, Apple\'ın Yüksek Verimli Görüntü Formatı fotoğraflarını PDF belgelerine dönüştürür. HEIC, iPhone ve iPad\'lerde varsayılan fotoğraf formatıdır ve bu araç bu fotoğrafları paylaşmayı kolaylaştırır.</p>
      <p>Birden fazla HEIC fotoğrafını tek bir PDF\'de birleştirin, iPhone fotoğraflarından fotoğraf albümleri veya belge arşivleri oluşturmak için mükemmeldir.</p>
      <p>Tüm dönüşüm işlemleri tarayıcınızda gerçekleşir, böylece fotoğraflarınız gizli kalır.</p>
    `,
    howToUse: [
      { step: 1, title: 'HEIC Dosyalarını Yükleyin', description: 'HEIC fotoğraflarınızı sürükleyip bırakın veya dosya seçmek için tıklayın.' },
      { step: 2, title: 'Fotoğrafları Düzenleyin', description: 'Fotoğrafları yeniden sıralayın ve sayfa ayarlarını seçin.' },
      { step: 3, title: 'Dönüştür ve İndir', description: 'PDF\'nizi oluşturmak için Dönüştür\'e tıklayın.' },
    ],
    useCases: [
      { title: 'iPhone Fotoğraf Albümleri', description: 'Paylaşım için iPhone fotoğraflarından PDF albümleri oluşturun.', icon: 'smartphone' },
      { title: 'Belge Tarama', description: 'iPhone belge taramalarını PDF formatına dönüştürün.', icon: 'scan' },
      { title: 'Çapraz Platform Paylaşımı', description: 'Evrensel uyumluluk için HEIC\'i PDF\'ye dönüştürün.', icon: 'share-2' },
    ],
    faq: [
      { question: 'HEIC formatı nedir?', answer: 'HEIC (Yüksek Verimli Görüntü Konteyneri), Apple\'ın görüntü formatıdır ve JPEG\'den daha iyi sıkıştırma sağlar.' },
      { question: 'Canlı Fotoğraflar destekleniyor mu?', answer: 'Canlı Fotoğraflar ana kare kullanılarak statik görüntüler olarak dönüştürülür.' },
      { question: 'EXIF verileri korunuyor mu?', answer: 'Fotoğraf meta verileri dönüşüm sırasında isteğe bağlı olarak korunabilir veya kaldırılabilir.' },
    ],
  },

  'tiff-to-pdf': {
    title: 'TIFF\'ten PDF\'ye',
    metaDescription: 'TIFF görüntülerini PDF\'ye dönüştürün. Çok sayfalı TIFF dosyaları ve yüksek kaliteli dönüşüm desteği.',
    keywords: ['tiff pdf\'ye', 'tiff dönüştür', 'tif pdf\'ye', 'çok sayfalı tiff'],
    description: `
      <p>TIFF\'ten PDF\'ye, TIFF görüntülerini, çok sayfalı TIFF dosyaları dahil, PDF belgelerine dönüştürür. TIFF yaygın olarak yüksek kaliteli taramalar ve profesyonel grafikler için kullanılır.</p>
      <p>Çok sayfalı TIFF dosyaları otomatik olarak çok sayfalı PDF\'lere dönüştürülür. Dönüşüm, orijinal görüntülerinizin yüksek kalitesini korur.</p>
      <p>Tüm dönüşüm işlemleri tarayıcınızda gerçekleşir, böylece dosyalarınız gizli kalır.</p>
    `,
    howToUse: [
      { step: 1, title: 'TIFF Dosyalarını Yükleyin', description: 'TIFF dosyalarınızı sürükleyip bırakın veya seçmek için tıklayın.' },
      { step: 2, title: 'Seçenekleri Yapılandır', description: 'Sayfa ayarları ve sıkıştırma seçeneklerini seçin.' },
      { step: 3, title: 'Dönüştür ve İndir', description: 'PDF\'nizi oluşturmak için Dönüştür\'e tıklayın.' },
    ],
    useCases: [
      { title: 'Taranmış Belgeler', description: 'Yüksek kaliteli taramaları TIFF\'ten PDF\'ye dönüştürün.', icon: 'scan' },
      { title: 'Profesyonel Grafikler', description: 'Profesyonel TIFF grafiklerini dağıtım için dönüştürün.', icon: 'image' },
      { title: 'Arşiv Dönüşümü', description: 'TIFF arşivlerini daha erişilebilir PDF formatına dönüştürün.', icon: 'archive' },
    ],
    faq: [
      { question: 'Çok sayfalı TIFF\'ler destekleniyor mu?', answer: 'Evet, çok sayfalı TIFF dosyaları otomatik olarak çok sayfalı PDF\'lere dönüştürülür.' },
      { question: 'Kalite korunuyor mu?', answer: 'Evet, TIFF kalitesi PDF çıktısında tam olarak korunur.' },
      { question: 'Hangi sıkıştırma kullanılıyor?', answer: 'Kayıpsız ve kayıplı sıkıştırma seçenekleri arasından seçim yapabilirsiniz.' },
    ],
  },

  'txt-to-pdf': {
    title: 'Metinden PDF\'ye',
    metaDescription: 'Düz metin dosyalarını PDF\'ye dönüştürün. Yazı tiplerini, kenar boşluklarını ve sayfa düzenini özelleştirin.',
    keywords: ['txt pdf\'ye', 'metin pdf\'ye', 'metin dosyasını dönüştür', 'düz metin pdf\'ye'],
    description: `
      <p>Metinden PDF\'ye, düz metin dosyalarını biçimlendirilmiş PDF belgelerine dönüştürür. Profesyonel görünümlü belgeler oluşturmak için yazı tiplerini, boyutları, kenar boşluklarını ve sayfa düzenini özelleştirin.</p>
      <p>Kod dosyalarını, günlükleri, notları veya basit metin içeriğini paylaşılabilir PDF formatına dönüştürmek için mükemmeldir.</p>
      <p>Tüm dönüşüm işlemleri tarayıcınızda gerçekleşir, böylece dosyalarınız gizli kalır.</p>
    `,
    howToUse: [
      { step: 1, title: 'Metin Dosyasını Yükleyin', description: '.txt dosyanızı sürükleyip bırakın veya seçmek için tıklayın.' },
      { step: 2, title: 'Biçimlendirmeyi Özelleştirin', description: 'Yazı tipi, boyut, kenar boşlukları ve sayfa ayarlarını seçin.' },
      { step: 3, title: 'Dönüştür ve İndir', description: 'Biçimlendirilmiş PDF\'nizi oluşturmak için Dönüştür\'e tıklayın.' },
    ],
    useCases: [
      { title: 'Kod Dokümantasyonu', description: 'Kaynak kod dosyalarını dokümantasyon için PDF\'ye dönüştürün.', icon: 'code' },
      { title: 'Günlük Arşivleri', description: 'Günlük dosyalarını arşivleme amaçları için PDF\'ye dönüştürün.', icon: 'file-text' },
      { title: 'Not Dönüşümü', description: 'Düz metin notlarını biçimlendirilmiş PDF belgelerine dönüştürün.', icon: 'sticky-note' },
    ],
    faq: [
      { question: 'Hangi yazı tipleri mevcut?', answer: 'Kod için monospace yazı tipleri dahil olmak üzere birden fazla yazı tipi mevcuttur.' },
      { question: 'Satır kaydırma otomatik mi?', answer: 'Evet, uzun satırlar sayfaya sığacak şekilde otomatik olarak kaydırılır.' },
      { question: 'Biçimlendirmeyi koruyabilir miyim?', answer: 'Orijinal metinden boşluk ve girintiler korunur.' },
    ],
  },

  'json-to-pdf': {
    title: 'JSON\'dan PDF\'ye',
    metaDescription: 'JSON dosyalarını biçimlendirilmiş PDF\'ye dönüştürün. Sözdizimi vurgulama ve yapılandırılmış çıktı.',
    keywords: ['json pdf\'ye', 'json dönüştür', 'json görüntüleyici', 'json biçimlendirici'],
    description: `
      <p>JSON\'dan PDF\'ye, JSON veri dosyalarını biçimlendirilmiş, okunabilir PDF belgelerine dönüştürür. Çıktı, kolay okuma için sözdizimi vurgulama ve uygun girintilemeyi içerir.</p>
      <p>API yanıtlarını, yapılandırma dosyalarını veya herhangi bir JSON verisini paylaşılması veya arşivlenmesi gereken okunabilir bir formatta belgelemek için mükemmeldir.</p>
      <p>Tüm dönüşüm işlemleri tarayıcınızda gerçekleşir, böylece verileriniz gizli kalır.</p>
    `,
    howToUse: [
      { step: 1, title: 'JSON Dosyasını Yükleyin', description: '.json dosyanızı sürükleyip bırakın veya seçmek için tıklayın.' },
      { step: 2, title: 'Görünümü Yapılandır', description: 'Biçimlendirme seçeneklerini ve sözdizimi vurgulamayı seçin.' },
      { step: 3, title: 'Dönüştür ve İndir', description: 'Biçimlendirilmiş PDF\'nizi oluşturmak için Dönüştür\'e tıklayın.' },
    ],
    useCases: [
      { title: 'API Dokümantasyonu', description: 'API yanıtlarını dokümantasyon için PDF\'ye dönüştürün.', icon: 'code' },
      { title: 'Yapılandırma Arşivleri', description: 'Yapılandırma dosyalarını okunabilir PDF formatında arşivleyin.', icon: 'settings' },
      { title: 'Veri Raporları', description: 'JSON veri dışa aktarımlarından PDF raporları oluşturun.', icon: 'bar-chart' },
    ],
    faq: [
      { question: 'Sözdizimi vurgulama dahil mi?', answer: 'Evet, JSON sözdizimi anahtarlar, değerler ve türler için renklerle vurgulanır.' },
      { question: 'İç içe veriler nasıl işlenir?', answer: 'İç içe nesneler ve diziler okunabilirlik için uygun şekilde girintilenir.' },
      { question: 'Büyük JSON dosyalarına ne oluyor?', answer: 'Büyük dosyalar otomatik olarak birden fazla sayfaya bölünür.' },
    ],
  },

  'word-to-pdf': {
    title: 'Word\'den PDF\'ye',
    metaDescription: 'Word belgelerini (DOCX) PDF\'ye dönüştürün. Dönüştürülen belgelerde biçimlendirmeyi ve düzeni koruyun.',
    keywords: ['word pdf\'ye', 'docx pdf\'ye', 'word dönüştür', 'word dönüştürücü', 'microsoft word pdf\'ye'],
    description: `
      <p>Word\'den PDF\'ye, Microsoft Word belgelerini orijinal biçimlendirmeyi, düzeni ve içerik yapısını koruyarak PDF formatına dönüştürür.</p>
      <p>DOCX dosyalarınızı yükleyin ve paylaşım, baskı veya arşivleme için yüksek kaliteli PDF çıktısı alın. Dönüşüm metin biçimlendirmesini, paragraf stillerini ve temel belge yapısını korur.</p>
      <p>Tüm dönüşüm işlemleri yerel olarak tarayıcınızda gerçekleşir, böylece belgeleriniz gizli ve güvende kalır.</p>
    `,
    howToUse: [
      { step: 1, title: 'Word Belgesini Yükleyin', description: '.docx dosyanızı sürükleyip bırakın veya cihazınızdan seçmek için tıklayın.' },
      { step: 2, title: 'İşlemeyi Bekleyin', description: 'Araç belgeyi yükleyecek ve dönüşüm için hazırlayacaktır.' },
      { step: 3, title: 'PDF\'yi İndirin', description: 'Dönüştürülen PDF belgenizi kaydetmek için İndir\'e tıklayın.' },
    ],
    useCases: [
      { title: 'Belge Paylaşımı', description: 'Evrensel paylaşım ve görüntüleme için Word belgelerini PDF\'ye dönüştürün.', icon: 'share-2' },
      { title: 'Baskı Hazırlığı', description: 'Word belgelerinden baskıya hazır PDF\'ler oluşturun.', icon: 'printer' },
      { title: 'Belge Arşivi', description: 'Word belgelerini uzun vadeli depolama için kararlı PDF formatında arşivleyin.', icon: 'archive' },
    ],
    faq: [
      { question: '.doc formatı destekleniyor mu?', answer: 'Şu anda yalnızca .docx formatı desteklenmektedir. Lütfen .doc dosyalarını önce Microsoft Word veya LibreOffice kullanarak .docx\'e dönüştürün.' },
      { question: 'Görüntüler korunuyor mu?', answer: 'Metin içeriği ve temel biçimlendirme korunur. Birçok görüntü içeren karmaşık düzenler basitleştirilmiş işlemeye sahip olabilir.' },
      { question: 'Dönüşüm güvenli mi?', answer: 'Evet, tüm işlemler tarayıcınızda gerçekleşir. Belgeleriniz hiçbir zaman cihazınızdan ayrılmaz.' },
    ],
  },

  'excel-to-pdf': {
    title: 'Excel\'den PDF\'ye',
    metaDescription: 'Excel elektronik tablolarını (XLSX) PDF\'ye dönüştürün. Dönüştürülen belgelerde tabloları ve verileri koruyun.',
    keywords: ['excel pdf\'ye', 'xlsx pdf\'ye', 'excel dönüştür', 'elektronik tablo pdf\'ye', 'microsoft excel pdf\'ye'],
    description: `
      <p>Excel\'den PDF\'ye, Microsoft Excel elektronik tablolarını tablo yapısını ve veri organizasyonunu koruyarak PDF formatına dönüştürür.</p>
      <p>XLSX dosyalarınızı yükleyin ve düzgün biçimlendirilmiş tablolarla temiz PDF çıktısı alın. Çalışma kitabınızdaki her sayfa PDF\'de ayrı bir bölüm haline gelir.</p>
      <p>Tüm dönüşüm işlemleri yerel olarak tarayıcınızda gerçekleşir, böylece verileriniz gizli ve güvende kalır.</p>
    `,
    howToUse: [
      { step: 1, title: 'Excel Dosyasını Yükleyin', description: '.xlsx dosyanızı sürükleyip bırakın veya cihazınızdan seçmek için tıklayın.' },
      { step: 2, title: 'İşlemeyi Bekleyin', description: 'Araç elektronik tabloyu yükleyecek ve tüm sayfaları dönüştürecektir.' },
      { step: 3, title: 'PDF\'yi İndirin', description: 'Dönüştürülen PDF belgenizi kaydetmek için İndir\e tıklayın.' },
    ],
    useCases: [
      { title: 'Rapor Paylaşımı', description: 'Excel raporlarını paydaşlara dağıtım için PDF\'ye dönüştürün.', icon: 'file-text' },
      { title: 'Veri Arşivleme', description: 'Elektronik tablo verilerini kararlı PDF formatında arşivleyin.', icon: 'archive' },
      { title: 'Baskı Hazırlığı', description: 'Excel çalışma sayfalarından baskıya hazır PDF\'ler oluşturun.', icon: 'printer' },
    ],
    faq: [
      { question: 'Birden fazla sayfa destekleniyor mu?', answer: 'Evet, çalışma kitabındaki tüm sayfalar dönüştürülür ve PDF\'ye dahil edilir.' },
      { question: '.xls formatı destekleniyor mu?', answer: 'Şu anda yalnızca .xlsx formatı desteklenmektedir. Lütfen önce .xls dosyalarını .xlsx olarak kaydedin.' },
      { question: 'Formüller korunuyor mu?', answer: 'PDF hesaplanan değerleri gösterir. Formüller PDF formatında çalıştırılamaz.' },
    ],
  },

  'pptx-to-pdf': {
    title: 'PowerPoint\'ten PDF\'ye',
    metaDescription: 'PowerPoint sunumlarını (PPTX) PDF\'ye dönüştürün. Slaytları ve içeriği kolay paylaşım için koruyun.',
    keywords: ['powerpoint pdf\'ye', 'pptx pdf\'ye', 'pptx dönüştür', 'sunum pdf\'ye', 'slaytlar pdf\'ye'],
    description: `
      <p>PowerPoint\'ten PDF\'ye, Microsoft PowerPoint sunumlarını slayt içeriğini ve metni koruyarak PDF formatına dönüştürür, kolay paylaşım ve görüntüleme sağlar.</p>
      <p>Her slayt PDF\'de bir sayfa haline gelerek sunum akışını korur. PowerPoint yüklü olmayan kişilerle sunumları paylaşmak için mükemmeldir.</p>
      <p>Tüm dönüşüm işlemleri yerel olarak tarayıcınızda gerçekleşir, böylece sunumlarınız gizli ve güvende kalır.</p>
    `,
    howToUse: [
      { step: 1, title: 'PowerPoint Dosyasını Yükleyin', description: '.pptx dosyanızı sürükleyip bırakın veya cihazınızdan seçmek için tıklayın.' },
      { step: 2, title: 'İşlemeyi Bekleyin', description: 'Araç slayt içeriğini çıkaracak ve PDF\'yi oluşturacaktır.' },
      { step: 3, title: 'PDF\'yi İndirin', description: 'Dönüştürülen PDF belgenizi kaydetmek için İndir\'e tıklayın.' },
    ],
    useCases: [
      { title: 'Sunum Paylaşımı', description: 'PowerPoint gerektirmeden herkesle sunumları paylaşın.', icon: 'share-2' },
      { title: 'El İlanı Oluşturma', description: 'Sunum slaytlarından PDF el ilanları oluşturun.', icon: 'file-text' },
      { title: 'Sunumları Arşivle', description: 'Sunumları kararlı PDF formatında arşivleyin.', icon: 'archive' },
    ],
    faq: [
      { question: 'Animasyonlar korunuyor mu?', answer: 'PDF statik bir formattır, bu nedenle animasyonlar ve geçişler korunmaz. Her slayt statik bir sayfa haline gelir.' },
      { question: '.ppt formatı destekleniyor mu?', answer: 'Şu anda yalnızca .pptx formatı desteklenmektedir. Lütfen önce .ppt dosyalarını .pptx\'e dönüştürün.' },
      { question: 'Sunucu notları dahil ediliyor mu?', answer: 'Şu anda sunucu notları PDF çıktısına dahil edilmemektedir.' },
    ],
  },

  'xps-to-pdf': {
    title: 'XPS\'ten PDF\'ye',
    metaDescription: 'XPS belgelerini PDF formatına dönüştürün. Düzeni ve grafikleri koruyarak yüksek sadakatli dönüşüm.',
    keywords: ['xps pdf\'ye', 'xps dönüştür', 'xps dönüştürücü', 'microsoft xps pdf\'ye', 'oxps pdf\'ye'],
    description: `
      <p>XPS\'ten PDF\'ye, Microsoft XPS (XML Kağıt Belirtimi) belgelerini orijinal düzeni, metni ve vektör grafikleri koruyarak PDF formatına dönüştürür.</p>
      <p>XPS, PDF\'ye benzer sabit bir belge formatıdır. Bu araç, yerel XPS ayrıştırma kullanarak yüksek sadakatli dönüşüm sağlayarak belgelerinizin doğru yeniden üretilmesini sağlar.</p>
      <p>Tüm dönüşüm işlemleri yerel olarak tarayıcınızda gerçekleşir, böylece belgeleriniz gizli ve güvende kalır.</p>
    `,
    howToUse: [
      { step: 1, title: 'XPS Dosyasını Yükleyin', description: '.xps dosyanızı sürükleyip bırakın veya cihazınızdan seçmek için tıklayın.' },
      { step: 2, title: 'İşlemeyi Bekleyin', description: 'Araç XPS belgesini ayrıştıracak ve dönüştürecektir.' },
      { step: 3, title: 'PDF\'yi İndirin', description: 'Dönüştürülen PDF belgenizi kaydetmek için İndir\'e tıklayın.' },
    ],
    useCases: [
      { title: 'Format Dönüşümü', description: 'XPS belgelerini daha geniş desteklenen PDF formatına dönüştürün.', icon: 'file' },
      { title: 'Belge Paylaşımı', description: 'XPS görüntüleyicisi olmayan kullanıcılarla XPS belgelerini paylaşın.', icon: 'share-2' },
      { title: 'Arşiv Geçişi', description: 'XPS arşivlerini daha iyi uyumluluk için PDF formatına taşıyın.', icon: 'archive' },
    ],
    faq: [
      { question: 'XPS formatı nedir?', answer: 'XPS (XML Kağıt Belirtimi), Microsoft\'un PDF\'ye benzer sabit belge formatıdır. Windows baskısında yaygın olarak kullanılır.' },
      { question: 'Dönüşüm kayıpsız mı?', answer: 'Evet, dönüşüm metni, grafikleri ve düzeni yüksek sadakatle korur.' },
      { question: 'Çok sayfalı XPS dosyaları destekleniyor mu?', answer: 'Evet, XPS belgesindeki tüm sayfalar PDF\'ye dönüştürülür.' },
    ],
  },

  'rtf-to-pdf': {
    title: 'RTF\'den PDF\'ye',
    metaDescription: 'RTF (Zengin Metin Formatı) dosyalarını PDF\'ye dönüştürün. Belgelerdeki metin biçimlendirmesini koruyun.',
    keywords: ['rtf pdf\'ye', 'rtf dönüştür', 'zengin metin pdf\'ye', 'rtf dönüştürücü'],
    description: `
      <p>RTF\'den PDF\'ye, Zengin Metin Formatı dosyalarını PDF belgelerine dönüştürür. RTF, yazı tipleri, renkler ve stiller gibi temel biçimlendirmeyi içeren yaygın olarak desteklenen bir metin formatıdır.</p>
      <p>RTF dosyalarınızı yükleyin ve metin içeriğini ve temel biçimlendirmeyi korurken temiz PDF çıktısı alın. Eski belgeleri modern PDF formatına dönüştürmek için mükemmeldir.</p>
      <p>Tüm dönüşüm işlemleri yerel olarak tarayıcınızda gerçekleşir, böylece belgeleriniz gizli ve güvende kalır.</p>
    `,
    howToUse: [
      { step: 1, title: 'RTF Dosyasını Yükleyin', description: '.rtf dosyanızı sürükleyip bırakın veya cihazınızdan seçmek için tıklayın.' },
      { step: 2, title: 'İşlemeyi Bekleyin', description: 'Araç RTF içeriğini ayrıştıracak ve dönüştürecektir.' },
      { step: 3, title: 'PDF\'yi İndirin', description: 'Dönüştürülen PDF belgenizi kaydetmek için İndir\'e tıklayın.' },
    ],
    useCases: [
      { title: 'Eski Dönüşüm', description: 'Eski RTF belgelerini modern PDF formatına dönüştürün.', icon: 'history' },
      { title: 'Belge Paylaşımı', description: 'RTF belgelerini evrensel olarak görüntülenebilir PDF formatında paylaşın.', icon: 'share-2' },
      { title: 'Belgeleri Arşivle', description: 'RTF dosyalarını uzun vadeli depolama için kararlı PDF formatında arşivleyin.', icon: 'archive' },
    ],
    faq: [
      { question: 'Hangi biçimlendirme korunuyor?', answer: 'Temel metin biçimlendirmesi yazı tipleri, paragraflar ve stiller dahil dönüştürülür. Karmaşık RTF özellikleri basitleştirilebilir.' },
      { question: 'Birden fazla RTF dosyasını dönüştürebilir miyim?', answer: 'Şu anda bir dosya aynı anda dönüştürülür. Birden fazla dosyayı birleştirmek için PDF Birleştir\'i kullanın.' },
      { question: 'Gömülü görüntüler destekleniyor mu?', answer: 'Metin içeriği birincil odaktır. Gömülü nesneler işlenmeyebilir.' },
    ],
  },

  'epub-to-pdf': {
    title: 'EPUB\'dan PDF\'ye',
    metaDescription: 'EPUB e-kitaplarını PDF\'ye dönüştürün. Biçimlendirmeyi, görüntüleri ve bölüm yapısını koruyun.',
    keywords: ['epub pdf\'ye', 'epub dönüştür', 'e-kitap pdf\'ye', 'epub dönüştürücü'],
    description: `
      <p>EPUB\'dan PDF\'ye, elektronik kitap dosyalarını yüksek kaliteli PDF belgelerine dönüştürür. EPUB, çoğu e-okuyucu ve dijital kütüphane tarafından kullanılan en popüler e-kitap formatıdır.</p>
      <p>Bu araç, e-kitaplarınızın metin biçimlendirmesini, görüntülerini ve bölüm yapısını korur. Baskı, arşivleme veya evrensel olarak görüntülenebilir formatta e-kitapları paylaşmak için mükemmeldir.</p>
      <p>Tüm dönüşüm işlemleri yerel olarak tarayıcınızda gelişmiş işleme teknolojisi kullanarak gerçekleşir, böylece kitaplarınız gizli kalır ve dönüşüm hızlıdır.</p>
    `,
    howToUse: [
      { step: 1, title: 'EPUB Dosyasını Yükleyin', description: '.epub dosyanızı sürükleyip bırakın veya cihazınızdan seçmek için tıklayın.' },
      { step: 2, title: 'Dönüşümü Bekleyin', description: 'Araç e-kitabınızın tüm sayfalarını işleyecek ve dönüştürecektir.' },
      { step: 3, title: 'PDF\'yi İndirin', description: 'Dönüştürülen PDF belgenizi kaydetmek için İndir\'e tıklayın.' },
    ],
    useCases: [
      { title: 'E-Kitapları Yazdır', description: 'E-kitapları fiziksel baskı için PDF\'ye dönüştürün.', icon: 'printer' },
      { title: 'Kitapları Arşivle', description: 'E-kitapları uzun vadeli kararlı PDF formatında saklayın.', icon: 'archive' },
      { title: 'Belgeleri Paylaş', description: 'E-kitapları e-okuyucu olmayan herkesle paylaşın.', icon: 'share-2' },
    ],
    faq: [
      { question: 'Biçimlendirme korunuyor mu?', answer: 'Evet! Bu araç yerel EPUB işleme kullanarak metin biçimlendirmesini, görüntüleri ve düzeni yüksek sadakatle korur.' },
      { question: 'DRM korumalı EPUB\'lar destekleniyor mu?', answer: 'Hayır, DRM korumalı e-kitaplar dönüştürülemez. Yalnızca DRM\'siz EPUB dosyaları desteklenir.' },
      { question: 'Sayfa boyutu nasıl belirlenir?', answer: 'EPUB içeriği optimal okunabilirlik için standart A4 sayfa boyutuna işlenir.' },
    ],
  },

  'mobi-to-pdf': {
    title: 'MOBI\'den PDF\'ye',
    metaDescription: 'MOBI e-kitaplarını PDF\'ye dönüştürün. Yüksek kaliteli işleme ile Kindle formatı desteği.',
    keywords: ['mobi pdf\'ye', 'mobi dönüştür', 'kindle pdf\'ye', 'azw pdf\'ye', 'mobi dönüştürücü'],
    description: `
      <p>MOBI\'den PDF\'ye, Amazon Kindle e-kitap dosyalarını yüksek kaliteli PDF belgelerine dönüştürür. MOBI formatı (AZW ve AZW3 dahil), Kindle cihazlarda kullanılan Amazon\'un tescilli e-kitap formatıdır.</p>
      <p>Bu araç, Kindle kitaplarınızın metin biçimlendirmesini, görüntülerini ve yapısını korur. Baskı, arşivleme veya MOBI formatını desteklemeyen cihazlarda okuma için mükemmeldir.</p>
      <p>Tüm dönüşüm işlemleri yerel olarak tarayıcınızda gelişmiş işleme teknolojisi kullanarak gerçekleşir, böylece kitaplarınız gizli kalır.</p>
    `,
    howToUse: [
      { step: 1, title: 'MOBI Dosyasını Yükleyin', description: '.mobi, .azw veya .azw3 dosyanızı sürükleyip bırakın veya cihazınızdan seçmek için tıklayın.' },
      { step: 2, title: 'Dönüşümü Bekleyin', description: 'Araç e-kitabınızın tüm sayfalarını işleyecek ve dönüştürecektir.' },
      { step: 3, title: 'PDF\'yi İndirin', description: 'Dönüştürülen PDF belgenizi kaydetmek için İndir\'e tıklayın.' },
    ],
    useCases: [
      { title: 'Kindle Kitaplarını Yazdır', description: 'Kindle e-kitaplarını fiziksel baskı için PDF\'ye dönüştürün.', icon: 'printer' },
      { title: 'Kitapları Arşivle', description: 'Kindle kitaplarını evrensel PDF formatında saklayın.', icon: 'archive' },
      { title: 'Çapraz Cihaz Okuma', description: 'Yalnızca PDF destekleyen cihazlarda Kindle kitaplarını okuyun.', icon: 'tablet-smartphone' },
    ],
    faq: [
      { question: 'Hangi MOBI formatları destekleniyor?', answer: 'Bu araç .mobi, .azw ve .azw3 dosyalarını destekler (DRM\'siz versiyonlar).' },
      { question: 'DRM korumalı Kindle kitapları destekleniyor mu?', answer: 'Hayır, DRM korumalı e-kitaplar dönüştürülemez. Yalnızca DRM\'siz dosyalar desteklenir.' },
      { question: 'Biçimlendirmem korunacak mı?', answer: 'Evet! Araç metni, görüntüleri ve düzeni korumak için yerel MOBI işleme kullanır.' },
    ],
  },

  'djvu-to-pdf': {
    title: 'DJVU\'dan PDF\'ye',
    metaDescription: 'DJVU belge dosyalarını PDF\'ye dönüştürün. Taranmış belgeler ve kitaplar için yüksek kaliteli işleme.',
    keywords: ['djvu pdf\'ye', 'djvu dönüştür', 'djvu dönüştürücü', 'djvu pdf', 'djv pdf\'ye'],
    description: `
      <p>DJVU\'dan PDF\'ye, DjVu belge dosyalarını yüksek kaliteli PDF belgelerine dönüştürür. DjVu, öncelikle metin, çizim ve fotoğrafların birleşimini içeren taranmış belgeleri depolamak için tasarlanmış bir bilgisayar dosya formatıdır.</p>
      <p>Bu araç, DJVU dosyanızın her sayfasını seçtiğiniz DPI (inç başına nokta) ile işler ve bunları aranabilir bir PDF belgesinde birleştirir. Taranmış kitapları, teknik kılavuzları ve arşiv belgelerini dönüştürmek için mükemmeldir.</p>
      <p>Tüm dönüşüm işlemleri yerel olarak tarayıcınızda gerçekleşir, böylece belgeleriniz gizli ve güvende kalır.</p>
    `,
    howToUse: [
      { step: 1, title: 'DJVU Dosyasını Yükleyin', description: '.djvu veya .djv dosyanızı sürükleyip bırakın veya cihazınızdan seçmek için tıklayın.' },
      { step: 2, title: 'Seçenekleri Yapılandırın', description: 'PDF için çıktı DPI\'sını (72, 150 veya 300) ve görüntü kalitesini seçin.' },
      { step: 3, title: 'Dönüştür ve İndir', description: 'PDF\'ye dönüştürmek için tıklayın ve dönüştürülen belgenizi indirin.' },
    ],
    useCases: [
      { title: 'Arşiv Belgeleri', description: 'DJVU arşivlerini evrensel PDF formatına dönüştürün.', icon: 'archive' },
      { title: 'Taranmış Kitapları Paylaş', description: 'Taranmış kitapları daha geniş uyumluluk için PDF formatında paylaşın.', icon: 'share-2' },
      { title: 'Belgeleri Yazdır', description: 'DJVU\'yu yüksek kaliteli PDF\'ye dönüştürün ve yazdırın.', icon: 'printer' },
    ],
    faq: [
      { question: 'DJVU formatı nedir?', answer: 'DjVu, taranmış belgeleri depolamak için tasarlanmış bir dosya formatıdır. Metin, çizim ve görüntüler için PDF\'den daha iyi sıkıştırma sunar.' },
      { question: 'Hangi DPI\'yi seçmeliyim?', answer: '72 DPI web görüntüleme için uygundur, 150 DPI standart belgeler için, 300 DPI yüksek kaliteli baskı için.' },
      { question: 'Metin aranabilir olacak mı?', answer: 'Metin görüntü olarak işlenecektir. Aranabilir metne ihtiyacınız varsa, dönüşümden sonra OCR PDF aracımızı kullanmayı düşünün.' },
    ],
  },

  'fb2-to-pdf': {
    title: 'FB2\'den PDF\'ye',
    metaDescription: 'FictionBook (FB2) e-kitaplarını PDF\'ye dönüştürün. Birden fazla dosyayı yüksek kaliteli işleme ile destekler.',
    keywords: ['fb2 pdf\'ye', 'fb2 dönüştür', 'fictionbook pdf\'ye', 'fb2 dönüştürücü', 'fb2.zip pdf\'ye'],
    description: `
      <p>FB2\'den PDF\'ye, FictionBook (FB2) e-kitap dosyalarını yüksek kaliteli PDF belgelerine dönüştürür. FB2, Rusya ve Doğu Avrupa\'da yaygın olarak kullanılan popüler bir XML tabanlı e-kitap formatıdır.</p>
      <p>Bu araç hem .fb2 hem de .fb2.zip dosyalarını destekler ve aynı anda birden fazla dosyayı işleyebilir. E-kitaplarınızın metin biçimlendirmesini, görüntülerini ve bölüm yapısını korur.</p>
      <p>Tüm dönüşüm işlemleri yerel olarak tarayıcınızda gelişmiş işleme teknolojisi kullanarak gerçekleşir, böylece kitaplarınız gizli kalır ve dönüşüm hızlıdır.</p>
    `,
    howToUse: [
      { step: 1, title: 'FB2 Dosyalarını Yükleyin', description: 'Bir veya daha fazla .fb2 veya .fb2.zip dosyasını sürükleyip bırakın veya cihazınızdan seçmek için tıklayın.' },
      { step: 2, title: 'Kaliteyi Seçin', description: 'Çıktı kalitesini seçin: Düşük (72 DPI), Orta (150 DPI) veya Yüksek (300 DPI).' },
      { step: 3, title: 'Dönüştür ve İndir', description: 'PDF\'ye dönüştürmek için tıklayın ve dönüştürülen belge(ler)i indirin.' },
    ],
    useCases: [
      { title: 'E-Kitapları Yazdır', description: 'FB2 e-kitaplarını fiziksel baskı için PDF\'ye dönüştürün.', icon: 'printer' },
      { title: 'Toplu Dönüşüm', description: 'Birden fazla FB2 dosyasını aynı anda PDF\'ye dönüştürün.', icon: 'layers' },
      { title: 'Evrensel Format', description: 'E-kitapları herhangi bir cihazda çalışan PDF formatında paylaşın.', icon: 'share-2' },
    ],
    faq: [
      { question: 'Aynı anda birden fazla FB2 dosyasını dönüştürebilir miyim?', answer: 'Evet! Bu araç aynı anda en fazla 20 FB2 dosyasının toplu dönüşümünü destekler.' },
      { question: '.fb2.zip dosyaları destekleniyor mu?', answer: 'Evet, araç .fb2.zip arşivlerinden FB2 dosyalarını otomatik olarak çıkarır ve dönüştürür.' },
      { question: 'Biçimlendirme korunuyor mu?', answer: 'Evet! Araç yerel FB2 işleme kullanarak metin biçimlendirmesini, görüntüleri ve bölüm yapısını yüksek sadakatle korur.' },
    ],
  },

  // ==================== PDF'DEN DÖNÜŞTÜR ====================

  'pdf-to-jpg': {
    title: 'PDF\'den JPG\'ye',
    metaDescription: 'PDF sayfalarını JPG görüntülerine dönüştürün. Özelleştirilebilir çözünürlük ile yüksek kaliteli çıkarma.',
    keywords: ['pdf jpg\'ye', 'pdf jpeg\'ye', 'pdf görüntüye dönüştür', 'pdf görüntüleri çıkar'],
    description: `
      <p>PDF\'den JPG\'ye, PDF belge sayfalarını yüksek kaliteli JPG görüntülerine dönüştürür. Tüm sayfaları veya belirli sayfaları dönüştürün, özelleştirilebilir çözünürlük ve kalite ayarlarıyla.</p>
      <p>PDF\'lerden görüntü çıkarmak, küçük resimler oluşturmak veya belgeleri web kullanımı için dönüştürmek için mükemmeldir.</p>
      <p>Tüm dönüşüm işlemleri tarayıcınızda gerçekleşir, böylece belgeleriniz gizli kalır.</p>
    `,
    howToUse: [
      { step: 1, title: 'PDF\'nizi Yükleyin', description: 'PDF dosyanızı sürükleyip bırakın veya seçmek için tıklayın.' },
      { step: 2, title: 'Sayfaları ve Kaliteyi Seçin', description: 'Hangi sayfaların dönüştürüleceğini seçin ve kalite/DPI seçeneklerini ayarlayın.' },
      { step: 3, title: 'Dönüştür ve İndir', description: 'Görüntüleri çıkarmak için Dönüştür\'e tıklayın ve ZIP olarak indirin.' },
    ],
    useCases: [
      { title: 'Web Yayını', description: 'PDF sayfalarını web sitesi kullanımı için görüntülere dönüştürün.', icon: 'globe' },
      { title: 'Sosyal Medya', description: 'Sayfaları sosyal medya paylaşımı için görüntü olarak çıkarın.', icon: 'share-2' },
      { title: 'Sunumlar', description: 'PDF slaytlarını sunumlar için görüntülere dönüştürün.', icon: 'presentation' },
    ],
    faq: [
      { question: 'Hangi kalite ayarları mevcut?', answer: 'DPI\'yi 72\'den 300\'e ve JPEG kalitesini 1-100 arasında ayarlayabilirsiniz.' },
      { question: 'Yalnızca belirli sayfaları dönüştürebilir miyim?', answer: 'Evet, dönüştürmek için tek tek sayfaları veya sayfa aralıklarını seçebilirsiniz.' },
      { question: 'Birden fazla sayfa nasıl işlenir?', answer: 'Her sayfa ayrı bir JPG dosyası haline gelir ve ZIP arşivi olarak indirilir.' },
    ],
  },

  'pdf-to-png': {
    title: 'PDF\'den PNG\'ye',
    metaDescription: 'PDF sayfalarını PNG görüntülerine dönüştürün. Şeffaflık desteği ile kayıpsız kalite.',
    keywords: ['pdf png\'ye', 'pdf png\'ye dönüştür', 'pdf görüntü çıkarma', 'kayıpsız pdf dönüşümü'],
    description: `
      <p>PDF\'den PNG\'ye, PDF belge sayfalarını kayıpsız sıkıştırma ile yüksek kaliteli PNG görüntülerine dönüştürür. PNG formatı görüntü kalitesini mükemmel şekilde korur ve şeffaflığı destekler.</p>
      <p>Grafikleri, diyagramları veya kalite korumanın kritik olduğu herhangi bir içeriği çıkarmak için idealdir.</p>
      <p>Tüm dönüşüm işlemleri tarayıcınızda gerçekleşir, böylece belgeleriniz gizli kalır.</p>
    `,
    howToUse: [
      { step: 1, title: 'PDF\'nizi Yükleyin', description: 'PDF dosyanızı sürükleyip bırakın veya seçmek için tıklayın.' },
      { step: 2, title: 'Seçenekleri Yapılandır', description: 'Sayfaları seçin ve çözünürlük (DPI) seçeneklerini ayarlayın.' },
      { step: 3, title: 'Dönüştür ve İndir', description: 'PNG görüntülerini çıkarmak için Dönüştür\'e tıklayın.' },
    ],
    useCases: [
      { title: 'Grafik Çıkarma', description: 'Diyagramları ve grafikleri mükemmel kaliteyle çıkarın.', icon: 'image' },
      { title: 'Tasarım Varlıkları', description: 'PDF tasarımlarını düzenleme yazılımı için PNG\'ye dönüştürün.', icon: 'palette' },
      { title: 'Dokümantasyon', description: 'Teknik dokümantasyon için yüksek kaliteli görüntüler oluşturun.', icon: 'file-text' },
    ],
    faq: [
      { question: 'Neden JPG yerine PNG?', answer: 'PNG kayıpsız sıkıştırma ve şeffaflık desteği sunar, grafikler ve metin için idealdir.' },
      { question: 'Şeffaf arka planlar destekleniyor mu?', answer: 'Evet, şeffaflığa sahip PDF sayfaları PNG çıktısında korunur.' },
      { question: 'Hangi DPI kullanmalıyım?', answer: 'Ekran görüntüleme için 150 DPI, baskı için 300 DPI kullanın.' },
    ],
  },

  'pdf-to-webp': {
    title: 'PDF\'den WebP\'ye',
    metaDescription: 'PDF sayfalarını WebP görüntülerine dönüştürün. Mükemmel sıkıştırma ile modern format.',
    keywords: ['pdf webp\'ye', 'pdf webp\'ye dönüştür', 'modern görüntü formatı', 'web optimize görüntüler'],
    description: `
      <p>PDF\'den WebP\'ye, PDF belge sayfalarını WebP görüntülerine dönüştürür. WebP, Google\'ın mükemmel sıkıştırma ve yüksek kalite sunan modern görüntü formatıdır.</p>
      <p>WebP görüntüleri, JPG veya PNG\'ye kıyasla daha küçüktür ve karşılaştırılabilir kaliteyi korur, bu da onları web kullanımı için ideal kılar.</p>
      <p>Tüm dönüşüm işlemleri tarayıcınızda gerçekleşir, böylece belgeleriniz gizli kalır.</p>
    `,
    howToUse: [
      { step: 1, title: 'PDF\'nizi Yükleyin', description: 'PDF dosyanızı sürükleyip bırakın veya seçmek için tıklayın.' },
      { step: 2, title: 'Kalite Seçeneklerini Ayarlayın', description: 'Sayfaları seçin ve kalite/sıkıştırma ayarlarını yapın.' },
      { step: 3, title: 'Dönüştür ve İndir', description: 'WebP görüntüleri oluşturmak için Dönüştür\'e tıklayın.' },
    ],
    useCases: [
      { title: 'Web Optimizasyonu', description: 'PDF içeriğinden web için optimize edilmiş görüntüler oluşturun.', icon: 'globe' },
      { title: 'Bant Genişliği Tasarrufu', description: 'Daha hızlı yükleme için görüntü dosya boyutlarını azaltın.', icon: 'zap' },
      { title: 'Modern Web Siteleri', description: 'Çağdaş web projeleri için modern görüntü formatları kullanın.', icon: 'layout' },
    ],
    faq: [
      { question: 'WebP formatı nedir?', answer: 'WebP, Google tarafından üstün sıkıştırma sunan modern bir görüntü formatıdır.' },
      { question: 'WebP geniş çapta destekleniyor mu?', answer: 'Evet, tüm modern tarayıcılar WebP formatını destekler.' },
      { question: 'WebP dosyaları ne kadar daha küçük?', answer: 'WebP dosyaları tipik olarak eşdeğer JPG dosyalarından %25-35 daha küçüktür.' },
    ],
  },

  'pdf-to-bmp': {
    title: 'PDF\'den BMP\'ye',
    metaDescription: 'PDF sayfalarını BMP bitmap görüntülerine dönüştürün. Maksimum uyumluluk için sıkıştırılmamış format.',
    keywords: ['pdf bmp\'ye', 'pdf bitmap\'e dönüştür', 'sıkıştırılmamış görüntüler', 'eski format'],
    description: `
      <p>PDF\'den BMP\'ye, PDF belge sayfalarını BMP bitmap görüntülerine dönüştürür. BMP, eski sistemler ve uygulamalarla maksimum uyumluluk sağlayan sıkıştırılmamış bir formattır.</p>
      <p>BMP dosyaları sıkıştırılmış formatlardan daha büyük olsa da, mükemmel kalite ve evrensel uyumluluk sunar.</p>
      <p>Tüm dönüşüm işlemleri tarayıcınızda gerçekleşir, böylece belgeleriniz gizli kalır.</p>
    `,
    howToUse: [
      { step: 1, title: 'PDF\'nizi Yükleyin', description: 'PDF dosyanızı sürükleyip bırakın veya seçmek için tıklayın.' },
      { step: 2, title: 'Sayfaları Seçin', description: 'Hangi sayfaların dönüştürüleceğini seçin ve DPI ayarlayın.' },
      { step: 3, title: 'Dönüştür ve İndir', description: 'BMP görüntüleri oluşturmak için Dönüştür\'e tıklayın.' },
    ],
    useCases: [
      { title: 'Eski Sistemler', description: 'Eski yazılımlarla uyumlu görüntüler oluşturun.', icon: 'history' },
      { title: 'Windows Uygulamaları', description: 'Windows özel uygulamaları için BMP dosyaları oluşturun.', icon: 'monitor' },
      { title: 'Sıkıştırılmamış Arşivler', description: 'PDF\'lerden sıkıştırılmamış görüntü arşivleri oluşturun.', icon: 'archive' },
    ],
    faq: [
      { question: 'Neden BMP formatı kullanmalıyım?', answer: 'BMP sıkıştırılmamış kalite ve eski sistemlerle maksimum uyumluluk sunar.' },
      { question: 'BMP dosyaları daha büyük mü?', answer: 'Evet, BMP dosyaları sıkıştırılmamıştır ve JPG veya PNG\'den önemli ölçüde daha büyüktür.' },
      { question: 'Hangi renk derinlikleri destekleniyor?', answer: '24-bit ve 32-bit renk derinlikleri desteklenir.' },
    ],
  },

  'pdf-to-tiff': {
    title: 'PDF\'den TIFF\'e',
    metaDescription: 'PDF\'yi TIFF görüntülerine dönüştürün. Çok sayfalı destek ile profesyonel kalite.',
    keywords: ['pdf tiff\'e', 'pdf tiff\'e dönüştür', 'profesyonel görüntüler', 'çok sayfalı tiff'],
    description: `
      <p>PDF\'den TIFF\'e, PDF belgelerini yüksek kaliteli TIFF görüntülerine dönüştürür. TIFF, kayıpsız sıkıştırması nedeniyle profesyonel baskı ve arşivleme için tercih edilen formattır.</p>
      <p>Tek sayfalı TIFF\'ler oluşturun veya tüm sayfaları tek bir çok sayfalı TIFF dosyasında birleştirin. Profesyonel ve arşiv amaçları için mükemmeldir.</p>
      <p>Tüm dönüşüm işlemleri tarayıcınızda gerçekleşir, böylece belgeleriniz gizli kalır.</p>
    `,
    howToUse: [
      { step: 1, title: 'PDF\'nizi Yükleyin', description: 'PDF dosyanızı sürükleyip bırakın veya seçmek için tıklayın.' },
      { step: 2, title: 'Çıktıyı Yapılandır', description: 'Tek veya çok sayfalı TIFF seçin ve DPI ayarlayın.' },
      { step: 3, title: 'Dönüştür ve İndir', description: 'TIFF görüntüleri oluşturmak için Dönüştür\'e tıklayın.' },
    ],
    useCases: [
      { title: 'Profesyonel Baskı', description: 'PDF belgelerinden baskıya hazır TIFF dosyaları oluşturun.', icon: 'printer' },
      { title: 'Belge Arşivleme', description: 'Belgeleri yüksek kaliteli TIFF formatında arşivleyin.', icon: 'archive' },
      { title: 'Yayıncılık', description: 'PDF\'leri yayıncılık iş akışları için TIFF\'e dönüştürün.', icon: 'book' },
    ],
    faq: [
      { question: 'Çok sayfalı TIFF oluşturabilir miyim?', answer: 'Evet, tüm PDF sayfalarını tek bir çok sayfalı TIFF\'te birleştirebilirsiniz.' },
      { question: 'Hangi sıkıştırma seçenekleri mevcut?', answer: 'LZW, ZIP ve sıkıştırma yok seçenekleri mevcuttur.' },
      { question: 'Baskı için hangi DPI kullanmalıyım?', answer: 'Profesyonel baskı için 300 DPI veya daha yüksek kullanın.' },
    ],
  },

  'pdf-to-svg': {
    title: 'PDF\'den SVG\'ye',
    metaDescription: 'PDF sayfalarını SVG vektör grafiklerine dönüştürün. Her boyutta mükemmel ölçeklenebilirlik ile tek tek sayfa dışa aktarımı.',
    keywords: ['pdf svg\'ye', 'pdf svg\'ye dönüştür', 'vektör grafikleri', 'ölçeklenebilir pdf', 'svg dönüştürücü'],
    description: `
      <p>PDF\'den SVG\'ye, PDF belgenizin her sayfasını ölçeklenebilir vektör grafiğine (SVG) dönüştürür. SVG, herhangi bir yakınlaştırma seviyesinde veya baskı boyutunda mükemmel kaliteyi koruyan bir vektör formatıdır.</p>
      <p>Raster formatların (JPG, PNG) aksine, SVG grafikleri ölçeklendirildiğinde pikselleşmez. Bu, logoları, diyagramları, teknik çizimleri ve farklı boyutlarda görüntülenmesi gereken herhangi bir içerik için ideal kılar.</p>
      <p>Her dönüştürülen sayfayı önizleyin ve bunları tek tek veya ZIP dosyası olarak indirin. Tüm işlemler yerel olarak tarayıcınızda gerçekleşir, böylece belgelerinizin gizliliği tamamen korunur.</p>
    `,
    howToUse: [
      { step: 1, title: 'PDF\'nizi Yükleyin', description: 'PDF dosyanızı sürükleyip bırakın veya göz atmak ve seçmek için tıklayın.' },
      { step: 2, title: 'Seçenekleri Yapılandır', description: 'Çözünürlük kalitesini ayarlayın ve isteğe bağlı olarak sayfa aralıkları belirtin.' },
      { step: 3, title: 'Önizle ve Dönüştür', description: 'İşlemek için Dönüştür\'e tıklayın. Küçük resimlere tıklayarak her sayfayı önizleyin.' },
      { step: 4, title: 'İndir', description: 'Tek tek SVG dosyalarını veya tüm sayfaları ZIP arşivi olarak indirin.' },
    ],
    useCases: [
      { title: 'Logolar ve Grafikler', description: 'PDF\'lerden logoları ve vektör grafikleri tasarım yazılımında kullanmak için çıkarın.', icon: 'pen-tool' },
      { title: 'Teknik Diyagramlar', description: 'Teknik çizimleri ve diyagramları ölçeklenebilir SVG formatına dönüştürün.', icon: 'ruler' },
      { title: 'Web Geliştirme', description: 'PDF içeriğinden duyarlı web siteleri için web hazır SVG dosyaları oluşturun.', icon: 'globe' },
      { title: 'Her Boyutta Yazdır', description: 'Herhangi bir boyutta mükemmel şekilde yazdıran vektör grafikleri oluşturun.', icon: 'printer' },
    ],
    faq: [
      { question: 'SVG formatı nedir?', answer: 'SVG (Ölçeklenebilir Vektör Grafikleri), herhangi bir boyuta ölçeklendirilebilen ve kalite kaybetmeyen bir vektör görüntü formatıdır. Logolar, simgeler ve web grafikleri için yaygın olarak kullanılır.' },
      { question: 'SVG gerçekten vektör mü olacak?', answer: 'SVG, PDF sayfasının yüksek çözünürlüklü bir işlemesini içerir. Vektör içeriğe sahip PDF\'ler için herhangi bir ölçekte keskin çıktı alırsınız.' },
      { question: 'İndirmeden önce önizleyebilir miyim?', answer: 'Evet! Herhangi bir küçük resme tıklayarak SVG\'nin tam boyutlu önizlemesini görebilirsiniz. Tek tek sayfaları veya hepsini birden indirebilirsiniz.' },
      { question: 'Hangi çözünürlüğü seçmeliyim?', answer: 'Daha yüksek çözünürlük (216 veya 288 DPI) daha büyük, daha detaylı SVG\'ler üretir. Daha hızlı işleme ve daha küçük dosyalar için daha düşük ayarlar kullanın.' },
    ],
  },

  'pdf-to-greyscale': {
    title: 'PDF\'den Gri Tonlamaya',
    metaDescription: 'Renkli PDF\'yi gri tonlamaya dönüştürün. Dosya boyutunu azaltın ve siyah-beyaz baskıya hazırlayın.',
    keywords: ['pdf gri tonlamaya', 'gri tonlamalı pdf', 'siyah beyaz pdf', 'renkleri kaldır'],
    description: `
      <p>PDF\'den Gri Tonlamaya, renkli PDF belgelerini gri tonlamaya (siyah ve beyaz) dönüştürür. Bu, dosya boyutunu azaltır ve belgeleri siyah-beyaz baskıya hazırlar.</p>
      <p>Dönüşüm metin netliğini ve görüntü detayını korurken renk bilgilerini kaldırır. Taslak baskı veya yazıcı dostu versiyonlar oluşturmak için mükemmeldir.</p>
      <p>Tüm dönüşüm işlemleri tarayıcınızda gerçekleşir, böylece belgeleriniz gizli kalır.</p>
    `,
    howToUse: [
      { step: 1, title: 'PDF\'nizi Yükleyin', description: 'Renkli PDF dosyanızı sürükleyip bırakın veya seçmek için tıklayın.' },
      { step: 2, title: 'Dönüşümü Önizleyin', description: 'Gri tonlamalı versiyonun nasıl görüneceğini önizleyin.' },
      { step: 3, title: 'Dönüştür ve İndir', description: 'Gri tonlamalı PDF oluşturmak için Dönüştür\'e tıklayın.' },
    ],
    useCases: [
      { title: 'Baskı Tasarrufu', description: 'Renkli baskı maliyetlerinden tasarruf etmek için gri tonlamaya dönüştürün.', icon: 'printer' },
      { title: 'Taslak Belgeler', description: 'İnceleme için siyah-beyaz taslaklar oluşturun.', icon: 'file-text' },
      { title: 'Dosya Boyutu Azaltma', description: 'Renk bilgilerini kaldırarak PDF boyutunu azaltın.', icon: 'minimize-2' },
    ],
    faq: [
      { question: 'Metin okunabilir kalacak mı?', answer: 'Evet, metin netliği gri tonlama dönüşümü sırasında korunur.' },
      { question: 'Dosya ne kadar küçülecek?', answer: 'Dosya boyutu azaltma değişir, ancak renk ağırlıklı belgeler için %20-50 olabilir.' },
      { question: 'Yalnızca belirli sayfaları dönüştürebilir miyim?', answer: 'Evet, hangi sayfaların gri tonlamaya dönüştürüleceğini seçebilirsiniz.' },
    ],
  },

  'pdf-to-json': {
    title: 'PDF\'den JSON\'a',
    metaDescription: 'PDF içeriğini JSON formatına çıkarın. PDF belgelerinden yapılandırılmış veri alın.',
    keywords: ['pdf json\'a', 'pdf veri çıkar', 'pdf ayrıştırıcı', 'yapılandırılmış pdf verisi'],
    description: `
      <p>PDF\'den JSON\'a, PDF belgelerinden içeriği yapılandırılmış JSON formatına çıkarır. Metin, meta veri, sayfa bilgisi ve belge yapısını programatik kullanım için çıkarın.</p>
      <p>Veri çıkarma, belge analizi veya PDF içeriğini uygulamalara ve iş akışlarına entegre etmek için mükemmeldir.</p>
      <p>Tüm çıkarma işlemleri tarayıcınızda gerçekleşir, böylece belgeleriniz gizli kalır.</p>
    `,
    howToUse: [
      { step: 1, title: 'PDF\'nizi Yükleyin', description: 'PDF dosyanızı sürükleyip bırakın veya seçmek için tıklayın.' },
      { step: 2, title: 'Çıkarılacak Veriyi Seçin', description: 'Ne içeriğin çıkarılacağını seçin: metin, meta veri, yapı.' },
      { step: 3, title: 'Çıkar ve İndir', description: 'JSON oluşturmak için Çıkar\'a tıklayın ve indirin.' },
    ],
    useCases: [
      { title: 'Veri Çıkarma', description: 'PDF belgelerinden yapılandırılmış veri çıkarın.', icon: 'database' },
      { title: 'Belge Analizi', description: 'PDF yapısını ve içeriğini programatik olarak analiz edin.', icon: 'search' },
      { title: 'Entegrasyon', description: 'JSON aracılığıyla PDF içeriğini uygulamalara aktarın.', icon: 'plug' },
    ],
    faq: [
      { question: 'Hangi veri çıkarılır?', answer: 'Metin içeriği, meta veri, sayfa boyutları, yazı tipleri ve belge yapısı.' },
      { question: 'JSON formatı belgelenmiş mi?', answer: 'Evet, JSON şeması tutarlı ve iyi belgelenmiştir.' },
      { question: 'Taranmış PDF\'lerden çıkarabilir miyim?', answer: 'Taranmış PDF\'ler önce OCR gerektirir. Çıkarmadan önce OCR PDF aracımızı kullanın.' },
    ],
  },

  'pdf-to-pptx': {
    title: 'PDF\'den PowerPoint\'e',
    metaDescription: 'PDF\'yi PowerPoint sunumuna dönüştürün. Her sayfa yüksek kaliteli bir slayt haline gelir.',
    keywords: ['pdf pptx\'e', 'pdf powerpoint\'e', 'pdf slaytları dönüştür', 'pdf sunum'],
    description: `
      <p>PDF\'den PowerPoint, PDF belgelerinizi düzenlenebilir PowerPoint sunumlarına (PPTX) dönüştürür. Her PDF sayfası, görsel düzeni mükemmel şekilde koruyan yüksek kaliteli bir slayta dönüştürülür.</p>
      <p>Bu araç, raporları, el ilanlarını veya herhangi bir PDF içeriğini sunum formatına dönüştürmek için idealdir. Görsel netliği dengelemek için slaytlar için görüntü kalitesini (DPI) seçebilirsiniz.</p>
      <p>Tüm dönüşüm işlemleri yerel olarak tarayıcınızda gerçekleşir, böylece belgeleriniz gizli ve güvende kalır.</p>
    `,
    howToUse: [
      { step: 1, title: 'PDF\'nizi Yükleyin', description: 'PDF dosyanızı sürükleyip bırakın veya cihazınızdan seçmek için tıklayın.' },
      { step: 2, title: 'Kalite Ayarlarını Seçin', description: 'Slaytlar için görüntü kalitesini (DPI) seçin. Daha yüksek DPI daha iyi kalite ancak daha büyük dosya boyutu anlamına gelir.' },
      { step: 3, title: 'Dönüştür ve İndir', description: 'PowerPoint sunumunuzu oluşturmak için Dönüştür\'e tıklayın ve PPTX dosyasını indirin.' },
    ],
    useCases: [
      { title: 'Sunum Oluşturma', description: 'PDF raporlarını veya belgelerini toplantılar için sunum slaytlarına dönüştürün.', icon: 'presentation' },
      { title: 'Eğitim Materyalleri', description: 'PDF eğitim belgelerini etkileşimli PowerPoint sunumlarına dönüştürün.', icon: 'book-open' },
      { title: 'İçerik Yeniden Kullanımı', description: 'Mevcut PDF içeriğini daha fazla özelleştirme için düzenlenebilir slayt formatına dönüştürün.', icon: 'refresh-cw' },
    ],
    faq: [
      { question: 'Slaytlar düzenlenebilir olacak mı?', answer: 'Her slayt PDF sayfasının yüksek kaliteli bir görüntüsünü içerir. PowerPoint\'te üzerine metin, şekil ve açıklama ekleyebilirsiniz.' },
      { question: 'Hangi DPI\'yi seçmeliyim?', answer: 'Ekranda gösterilen sunumlar için 150 DPI kullanın. Baskı veya en yüksek kaliteye ihtiyacınız varsa 300 DPI kullanın.' },
      { question: 'Çok sayfalı PDF\'leri dönüştürebilir miyim?', answer: 'Evet, PDF\'nizin her sayfası PowerPoint sunumunda ayrı bir slayt haline gelir.' },
    ],
  },

  'pdf-to-excel': {
    title: 'PDF\'den Excel\'e',
    metaDescription: 'PDF\'yi Excel elektronik tablosuna dönüştürün. Tabloları XLSX formatına çıkarın.',
    keywords: ['pdf excel\'e', 'pdf xlsx\'e', 'pdf tablolarını dönüştür', 'tabloları çıkar'],
    description: `
      <p>PDF\'den Excel, PDF belgelerinizi düzenlenebilir Microsoft Excel elektronik tablolarına (XLSX) dönüştürür. Araç, PDF\'nizdeki tabloları otomatik olarak algılar ve bunları ayrı sayfalara çıkarır.</p>
      <p>Finansal raporları, faturaları veya tablolarda sunulan herhangi bir veriyi analiz etmek için idealdir. Her sayfanın tabloları kolay veri manipülasyonu için sayfalara düzenlenir.</p>
      <p>Tüm dönüşüm işlemleri yerel olarak tarayıcınızda gerçekleşir, böylece verileriniz gizli ve güvende kalır.</p>
    `,
    howToUse: [
      { step: 1, title: 'PDF\'nizi Yükleyin', description: 'PDF dosyanızı sürükleyip bırakın veya seçmek için tıklayın.' },
      { step: 2, title: 'İşleyin', description: 'Araç tabloları otomatik olarak tanımlayacak ve çıkaracaktır.' },
      { step: 3, title: 'Excel\'i İndirin', description: 'Çıkarılan tablolarla Excel dosyanızı indirin.' },
    ],
    useCases: [
      { title: 'Finansal Analiz', description: 'Analiz için banka ekstrelerini veya faturaları Excel\'e dönüştürün.', icon: 'trending-up' },
      { title: 'Veri Çıkarma', description: 'Araştırma makalelerinden veya raporlardan veri tablolarını çekin.', icon: 'database' },
      { title: 'Envanter Yönetimi', description: 'Envanter listelerini PDF\'den elektronik tabloya dönüştürün.', icon: 'clipboard' },
    ],
    faq: [
      { question: 'Tablolar nasıl işlenir?', answer: 'Her sayfada algılanan tablolar Excel dosyasındaki ilgili sayfalara çıkarılır.' },
      { question: 'Tablo yoksa ne olur?', answer: 'Tablo bulunamadığını belirten bir bilgi sayfası oluşturulacaktır.' },
      { question: 'Biçimlendirme korunuyor mu?', answer: 'Veri korunur, ancak karmaşık görsel biçimlendirme elektronik tablo kullanımı için basitleştirilebilir.' },
    ],
  },

  // ==================== DÜZENLE & YÖNET ====================
  'ocr-pdf': {
    title: 'PDF OCR',
    metaDescription: 'Taranmış PDF\'leri OCR ile aranabilir hale getirin. Görüntülerden ve taranmış belgelerden metin çıkarın.',
    keywords: ['ocr pdf', 'aranabilir pdf', 'metin tanıma', 'taramayı metne'],
    description: `
      <p>PDF OCR, Optik Karakter Tanıma kullanarak taranmış belgelerden ve PDF\'lerdeki görüntülerden metin çıkarır. Görüntü tabanlı PDF\'leri aranabilir, seçilebilir metin belgelerine dönüştürün.</p>
      <p>Birden fazla dil desteği, belgenin dilinden bağımsız olarak doğru metin tanıma sağlar. Orijinal düzen korunurken aranabilir bir metin katmanı eklenir.</p>
      <p>Tüm OCR işlemleri tarayıcınızda gerçekleşir, böylece belgeleriniz gizli kalır.</p>
    `,
    howToUse: [
      { step: 1, title: 'Taranmış PDF\'yi Yükleyin', description: 'Taranmış PDF\'nizi sürükleyip bırakın veya seçmek için tıklayın.' },
      { step: 2, title: 'Dili Seçin', description: 'Doğru tanıma için belge dilini seçin.' },
      { step: 3, title: 'İşleyin ve İndirin', description: 'OCR çalıştırmak için İşle\'ye tıklayın ve aranabilir PDF\'nizi indirin.' },
    ],
    useCases: [
      { title: 'Arşivleri Dijitalleştir', description: 'Taranmış belge arşivlerini aranabilir hale getirin.', icon: 'archive' },
      { title: 'Belge Arama', description: 'Taranmış belgelerde metin aramayı etkinleştirin.', icon: 'search' },
      { title: 'Metin Çıkarma', description: 'Düzenleme için taranmış belgelerden metin çıkarın.', icon: 'type' },
    ],
    faq: [
      { question: 'Hangi diller destekleniyor?', answer: 'İngilizce, Çince, Japonca, Korece ve daha fazlası dahil olmak üzere 100\'den fazla dil desteklenir.' },
      { question: 'Orijinal düzen korunacak mı?', answer: 'Evet, orijinal görsel düzen korunurken aranabilir bir metin katmanı eklenir.' },
      { question: 'OCR ne kadar doğru?', answer: 'Doğruluk tarama kalitesine bağlıdır, ancak net belgeler için tipik olarak %95\'in üzerindedir.' },
    ],
  },

  'alternate-merge': {
    title: 'Alternatif Birleştirme',
    metaDescription: 'PDF\'leri sayfaları alternatif olarak birleştirin. Ön ve arka taramaları tek belgede birleştirin.',
    keywords: ['alternatif birleştirme', 'pdf ara', 'taramaları birleştir', 'ön arka birleştirme'],
    description: `
      <p>Alternatif Birleştirme, iki PDF\'yi sayfalarını alternatif olarak birleştirerek birleştirir. Bu, ayrı ayrı taranmış ön ve arka sayfaları tek bir belgede birleştirmek için mükemmeldir.</p>
      <p>İki PDF yükleyin ve araç bunları her birinden birer sayfa alarak birleştirecektir. Arka-taraf taramaları için ikinci belgenin sırasını tersine çevirebilirsiniz.</p>
      <p>Tüm işlemler yerel olarak tarayıcınızda gerçekleşir, böylece belgeleriniz gizli kalır.</p>
    `,
    howToUse: [
      { step: 1, title: 'İki PDF Yükleyin', description: 'Ön sayfalar PDF\'sini ve arka sayfalar PDF\'sini yükleyin.' },
      { step: 2, title: 'Sırayı Yapılandırın', description: 'Arka-taraf taramaları için ikinci belgenin tersine çevrilip çevrilmeyeceğini seçin.' },
      { step: 3, title: 'Birleştir ve İndir', description: 'Sayfaları ara olarak birleştirmek için Birleştir\'e tıklayın ve indirin.' },
    ],
    useCases: [
      { title: 'Çift Taraflı Tarama', description: 'Ayrı ayrı taranmış ön ve arka sayfaları birleştirin.', icon: 'copy' },
      { title: 'Belge Birleştirme', description: 'İki ilgili belgeden sayfaları ara olarak birleştirin.', icon: 'layers' },
      { title: 'Kitap Tarama', description: 'Tek ve çift sayfa taramalarını tam kitaplarda birleştirin.', icon: 'book' },
    ],
    faq: [
      { question: 'Belgeler farklı sayıda sayfaya sahipse ne olur?', answer: 'Daha uzun belgeden fazla sayfalar sona eklenir.' },
      { question: 'Sayfa sırasını tersine çevirebilir miyim?', answer: 'Evet, birleştirmeden önce herhangi bir belgeyi tersine çevirebilirsiniz.' },
      { question: 'Bu normal birleştirmeden farklı mı?', answer: 'Evet, normal birleştirme belgeleri ekler; alternatif birleştirme sayfaları ara olarak birleştirir.' },
    ],
  },

  'add-attachments': {
    title: 'Ekleri Ekle',
    metaDescription: 'PDF belgelere dosya gömün. PDF\'lere herhangi bir dosya türünü ekleyin.',
    keywords: ['pdf ekleri', 'dosya göm', 'pdf\'ye ekle', 'pdf portföyü'],
    description: `
      <p>Ekleri Ekle, PDF belgelerinize herhangi bir dosya türünü gömmenizi sağlar. Elektronik tablolar, görüntüler, kaynak dosyalar veya diğer belgeleri kapsamlı PDF paketleri oluşturmak için ekleyin.</p>
      <p>Ekler PDF içine gömülür ve alıcılar tarafından herhangi bir PDF okuyucu kullanılarak çıkarılabilir. İlgili dosyaları birlikte dağıtmak için mükemmeldir.</p>
      <p>Tüm işlemler yerel olarak tarayıcınızda gerçekleşir, böylece dosyalarınız gizli kalır.</p>
    `,
    howToUse: [
      { step: 1, title: 'PDF\'nizi Yükleyin', description: 'PDF dosyanızı sürükleyip bırakın veya seçmek için tıklayın.' },
      { step: 2, title: 'Ekleri Ekleyin', description: 'PDF\'ye eklenecek dosyaları seçin.' },
      { step: 3, title: 'Kaydet ve İndir', description: 'Ekleri gömmek için Kaydet\'e tıklayın ve indirin.' },
    ],
    useCases: [
      { title: 'Proje Paketleri', description: 'Proje dosyalarını dokümantasyon PDF\'leriyle bir araya getirin.', icon: 'package' },
      { title: 'Rapor Dağıtımı', description: 'Rapor PDF\'lerine kaynak veri dosyalarını ekleyin.', icon: 'paperclip' },
      { title: 'Sözleşme Paketleri', description: 'Sözleşmelere destekleyici belgeleri ekleyin.', icon: 'file-text' },
    ],
    faq: [
      { question: 'Hangi dosya türleri eklenebilir?', answer: 'PDF\'ye herhangi bir dosya türü eklenebilir.' },
      { question: 'Bir boyut limiti var mı?', answer: 'Ekler dahil toplam PDF boyutu 500MB\'yi aşmamalıdır.' },
      { question: 'Alıcılar ekleri çıkarabilir mi?', answer: 'Evet, herhangi bir PDF okuyucu gömülü ekleri çıkarabilir.' },
    ],
  },

  'extract-attachments': {
    title: 'Ekleri Çıkar',
    metaDescription: 'PDF\'lerden gömülü dosyaları çıkarın. PDF belgelerinden tüm ekleri indirin.',
    keywords: ['ekleri çıkar', 'pdf ekleri', 'gömülü dosyaları indir', 'pdf çıkarma'],
    description: `
      <p>Ekleri Çıkar, PDF belgelerinden tüm gömülü dosyaları alır. Ekleri tek tek veya tüm dosyaları içeren bir ZIP arşivi olarak indirin.</p>
      <p>Kaynak dosyalara, verilere veya PDF paketlerinde gömülü tamamlayıcı materyallere erişmek için mükemmeldir.</p>
      <p>Tüm çıkarma işlemleri tarayıcınızda gerçekleşir, böylece belgeleriniz gizli kalır.</p>
    `,
    howToUse: [
      { step: 1, title: 'PDF\'nizi Yükleyin', description: 'PDF dosyanızı sürükleyip bırakın veya seçmek için tıklayın.' },
      { step: 2, title: 'Ekleri Görüntüleyin', description: 'PDF\'deki tüm gömülü dosyaların bir listesini görün.' },
      { step: 3, title: 'Çıkar ve İndir', description: 'Tek tek dosyaları veya tümünü ZIP olarak indirin.' },
    ],
    useCases: [
      { title: 'Kaynak Dosyalara Erişim', description: 'PDF raporlarından orijinal veri dosyalarını çıkarın.', icon: 'download' },
      { title: 'Ekleri Kurtar', description: 'PDF paketlerinden gömülü dosyaları alın.', icon: 'folder-open' },
      { title: 'Toplu Çıkarma', description: 'Birden fazla PDF\'den ekleri aynı anda çıkarın.', icon: 'layers' },
    ],
    faq: [
      { question: 'Eklenti yoksa ne olur?', answer: 'Araç, gömülü dosya bulunamazsa bunu belirtecektir.' },
      { question: 'Tüm ek türleri destekleniyor mu?', answer: 'Evet, tüm gömülü dosya türleri çıkarılabilir.' },
      { question: 'Birden fazla PDF\'den çıkarabilir miyim?', answer: 'Evet, birden fazla PDF işleyebilir ve tüm eklerini indirebilirsiniz.' },
    ],
  },

  'extract-images': {
    title: 'PDF\'den Görüntüleri Çıkar',
    metaDescription: 'PDF dosyalarından tüm gömülü görüntüleri çıkarın. Tek tek veya ZIP arşivi olarak indirin. Küçük görüntüleri otomatik olarak filtreleyin.',
    keywords: ['pdf görüntülerini çıkar', 'pdf görüntü çıkarma', 'pdf\'den görüntü al', 'pdf görüntülerini indir', 'pdf görüntülere'],
    description: `
      <p>PDF\'den Görüntüleri Çıkar, PDF belgelerinizden tüm gömülü görüntüleri alır. Yüksek kaliteli görüntüleri tek tek veya uygun bir ZIP arşivi olarak indirin.</p>
      <p>Araç, özelleştirilebilir boyut eşiklerine dayalı olarak simgeler ve süslemeler gibi küçük görüntüleri otomatik olarak filtreler. Verimli toplu çıkarma için birden fazla PDF\'yi aynı anda işleyin.</p>
      <p>Tüm çıkarma işlemleri yerel olarak tarayıcınızda gerçekleşir, böylece belgeleriniz gizli ve güvende kalır.</p>
    `,
    howToUse: [
      { step: 1, title: 'PDF\'lerinizi Yükleyin', description: 'Bir veya daha fazla PDF dosyasını sürükleyip bırakın veya cihazınızdan seçmek için tıklayın.' },
      { step: 2, title: 'Filtre Seçeneklerini Ayarlayın', description: 'İstenmeyen küçük görüntüleri filtrelemek için minimum genişlik, yükseklik ve dosya boyutunu ayarlayın.' },
      { step: 3, title: 'Görüntüleri Çıkarın', description: 'PDF\'lerinizdeki tüm gömülü görüntüleri bulmak için Çıkar\'a tıklayın.' },
      { step: 4, title: 'İndirin', description: 'Tek tek görüntüleri veya tümünü ZIP arşivi olarak indirin.' },
    ],
    useCases: [
      { title: 'Fotoğraf Kurtarma', description: 'PDF belgelerine gömülü fotoğrafları ve görüntüleri yeniden kullanım veya arşivleme için çıkarın.', icon: 'image' },
      { title: 'Varlık Koleksiyonu', description: 'PDF raporlarından, sunumlarından veya broşürlerinden tüm grafikleri ve görüntüleri toplayın.', icon: 'folder' },
      { title: 'İçerik Yeniden Kullanımı', description: 'PDF\'lerden görüntüleri diğer belgelerde, web sitelerinde veya sunumlarda kullanmak için çıkarın.', icon: 'refresh-cw' },
    ],
    faq: [
      { question: 'Hangi görüntü formatları çıkarılır?', answer: 'Görüntüler mümkün olduğunda yerel formatlarında (JPEG, PNG vb.) çıkarılır veya ham görüntü verileri için PNG\'ye dönüştürülür.' },
      { question: 'Neden bazı görüntüler eksik?', answer: 'Boyut eşiğinin altındaki küçük görüntüler filtrelenir. Daha küçük görüntüleri çıkarmak için filtre ayarlarını ayarlayın.' },
      { question: 'Taranmış PDF\'lerden çıkarabilir miyim?', answer: 'Taranmış PDF\'ler tipik olarak sayfa başına bir büyük tarama görüntüsü içerir. Bunun yerine sayfa bazında dönüşüm için PDF\'den Görüntü aracını kullanın.' },
    ],
  },

  'edit-attachments': {
    title: 'Ekleri Düzenle',
    metaDescription: 'PDF eklerini yönetin. Gömülü dosyaları görüntüleyin, yeniden adlandırın ve kaldırın.',
    keywords: ['ekleri düzenle', 'pdf dosyalarını yönet', 'ekleri kaldır', 'ekleri yeniden adlandır'],
    description: `
      <p>Ekleri Düzenle, PDF belgelerinizdeki gömülü dosyaları yönetmenizi sağlar. Tüm ekleri görüntüleyin, yeniden adlandırın veya PDF\'den istenmeyen dosyaları kaldırın.</p>
      <p>PDF paketlerini temizlemek veya dağıtımdan önce ek bilgilerini güncellemek için mükemmeldir.</p>
      <p>Tüm düzenleme işlemleri yerel olarak tarayıcınızda gerçekleşir, böylece belgeleriniz gizli kalır.</p>
    `,
    howToUse: [
      { step: 1, title: 'PDF\'nizi Yükleyin', description: 'PDF dosyanızı sürükleyip bırakın veya seçmek için tıklayın.' },
      { step: 2, title: 'Ekleri Yönetin', description: 'Gömülü dosyaları görüntüleyin, yeniden adlandırın veya silin.' },
      { step: 3, title: 'Kaydet ve İndir', description: 'Değişiklikleri uygulamak için Kaydet\'e tıklayın ve indirin.' },
    ],
    useCases: [
      { title: 'PDF\'leri Temizle', description: 'PDF paketlerinden gereksiz ekleri kaldırın.', icon: 'trash-2' },
      { title: 'Dosyaları Yeniden Adlandır', description: 'Netlik için ek adlarını güncelleyin.', icon: 'edit' },
      { title: 'İçerikleri İncele', description: 'Dağıtımdan önce gömülü dosyaları denetleyin.', icon: 'eye' },
    ],
    faq: [
      { question: 'Burada yeni ekler ekleyebilir miyim?', answer: 'Yeni dosyaları gömmek için Ekleri Ekle aracını kullanın.' },
      { question: 'Kaldırma kalıcı mı?', answer: 'Evet, kaldırılan ekler çıktı dosyasından kurtarılamaz.' },
      { question: 'Ekleri önizleyebilir miyim?', answer: 'Dosya adlarını ve boyutlarını görebilirsiniz; içerikleri görüntülemek için Ekleri Çıkar\'ı kullanın.' },
    ],
  },

  'divide-pages': {
    title: 'Sayfaları Böl',
    metaDescription: 'PDF sayfalarını birden fazla bölüme ayırın. Sayfaları yatay veya dikey olarak bölün.',
    keywords: ['pdf sayfalarını böl', 'sayfa böl', 'pdf sayfası kes', 'sayfa bölümleri'],
    description: `
      <p>Sayfaları Böl, tek tek PDF sayfalarını birden fazla bölüme ayırır. Sayfaları yatay, dikey veya ızgara olarak bölerek birden fazla sayfa oluşturun.</p>
      <p>Sayfa başına birden fazla öğe içeren taranmış belgeleri bölmek veya büyük formatlı sayfaları standart boyutlara ayırmak için mükemmeldir.</p>
      <p>Tüm işlemler yerel olarak tarayıcınızda gerçekleşir, böylece belgeleriniz gizli kalır.</p>
    `,
    howToUse: [
      { step: 1, title: 'PDF\'nizi Yükleyin', description: 'PDF dosyanızı sürükleyip bırakın veya seçmek için tıklayın.' },
      { step: 2, title: 'Bölümü Ayarlayın', description: 'Yatay, dikey veya ızgara bölümü seçin ve bölüm sayısını ayarlayın.' },
      { step: 3, title: 'Böl ve İndir', description: 'Sayfaları bölmek için Böl\'e tıklayın ve indirin.' },
    ],
    useCases: [
      { title: 'Taramaları Böl', description: 'Birden fazla belge içeren taranmış sayfaları bölün.', icon: 'scissors' },
      { title: 'Sayfa Boyutunu Değiştir', description: 'Büyük sayfaları standart kağıt boyutlarına bölün.', icon: 'maximize-2' },
      { title: 'Kart Oluştur', description: 'Sayfaları baskı için kart boyutlu bölümlere ayırın.', icon: 'grid' },
    ],
    faq: [
      { question: 'Eşit olmayan bölümlere bölebilir miyim?', answer: 'Şu anda bölümler eşittir. Özel bölümler için PDF Kırp aracını kullanın.' },
      { question: 'Bölme çizgilerindeki içeriğe ne olur?', answer: 'İçerik bölme çizgisinde bölünür; önemli içeriğin sınırlarda olmadığından emin olun.' },
      { question: 'Yalnızca belirli sayfaları bölebilir miyim?', answer: 'Evet, hangi sayfaların bölüneceğini seçebilirsiniz.' },
    ],
  },

  'add-blank-page': {
    title: 'Boş Sayfa Ekle',
    metaDescription: 'PDF belgelere boş sayfalar ekleyin. Herhangi bir konuma boş sayfalar ekleyin.',
    keywords: ['boş sayfa ekle', 'sayfa ekle', 'boş sayfa', 'pdf sayfa ekleme'],
    description: `
      <p>Boş Sayfa Ekle, PDF belgelerinize herhangi bir konuma boş sayfalar eklemenizi sağlar. Mevcut sayfaların öncesine, sonrasına veya arasına sayfalar ekleyin ve özelleştirilebilir sayfa boyutu.</p>
      <p>Not almak için alan eklemek, bölüm ayırıcıları oluşturmak veya baskıya hazırlamak için mükemmeldir.</p>
      <p>Tüm işlemler yerel olarak tarayıcınızda gerçekleşir, böylece belgeleriniz gizli kalır.</p>
    `,
    howToUse: [
      { step: 1, title: 'PDF\'nizi Yükleyin', description: 'PDF dosyanızı sürükleyip bırakın veya seçmek için tıklayın.' },
      { step: 2, title: 'Konum Seçin', description: 'Boş sayfaların nereye ekleneceğini ve kaç tane ekleneceğini seçin.' },
      { step: 3, title: 'Ekle ve İndir', description: 'Sayfaları eklemek için Ekle\'ye tıklayın ve indirin.' },
    ],
    useCases: [
      { title: 'Not Alanı', description: 'El yazısı notlar için boş sayfalar ekleyin.', icon: 'edit-3' },
      { title: 'Bölüm Ayırıcıları', description: 'Belge bölümleri arasına boş sayfalar ekleyin.', icon: 'minus' },
      { title: 'Baskı Hazırlığı', description: 'Çift taraflı baskı hizalaması için sayfalar ekleyin.', icon: 'printer' },
    ],
    faq: [
      { question: 'Sayfa boyutunu seçebilir miyim?', answer: 'Evet, boş sayfalar mevcut sayfalarla eşleşebilir veya özel boyutlar kullanabilir.' },
      { question: 'Birden fazla boş sayfa ekleyebilir miyim?', answer: 'Evet, aynı anda herhangi bir sayıda boş sayfa ekleyebilirsiniz.' },
      { question: 'Renkli sayfalar ekleyebilir miyim?', answer: 'Boş sayfa ekledikten sonra renk eklemek için Arka Plan Rengi aracını kullanın.' },
    ],
  },

  'reverse-pages': {
    title: 'Sayfaları Ters Çevir',
    metaDescription: 'PDF sayfa sırasını ters çevirin. Belge sayfalarını sonuncudan ilkine çevirin.',
    keywords: ['pdf ters çevir', 'sayfa sırasını çevir', 'sayfaları tersine çevir', 'belgeyi tersine çevir'],
    description: `
      <p>Sayfaları Ters Çevir, PDF belgenizdeki sayfaların sırasını çevirir, son sayfayı ilk ve ilk sayfayı son yapar. Ters sırada taranmış belgeler veya belirli baskı ihtiyaçları için kullanışlıdır.</p>
      <p>Araç tüm belgeyi veya seçili sayfa aralıklarını işler, tüm içeriği ve biçimlendirmeyi korur.</p>
      <p>Tüm işlemler yerel olarak tarayıcınızda gerçekleşir, böylece belgeleriniz gizli kalır.</p>
    `,
    howToUse: [
      { step: 1, title: 'PDF\'nizi Yükleyin', description: 'PDF dosyanızı sürükleyip bırakın veya seçmek için tıklayın.' },
      { step: 2, title: 'Sayfaları Seçin', description: 'Tüm sayfaları veya belirli bir aralığı ters çevirmeyi seçin.' },
      { step: 3, title: 'Ters Çevir ve İndir', description: 'Sayfa sırasını çevirmek için Ters Çevir\'e tıklayın ve indirin.' },
    ],
    useCases: [
      { title: 'Tarama Sırasını Düzelt', description: 'Ters sırada taranmış belgeleri düzeltin.', icon: 'refresh-cw' },
      { title: 'Baskı Hazırlığı', description: 'Belirli baskı gereksinimleri için sayfaları ters çevirin.', icon: 'printer' },
      { title: 'Belge Yeniden Sıralama', description: 'İnceleme için belge sırasını hızla çevirin.', icon: 'arrow-up-down' },
    ],
    faq: [
      { question: 'Yer imleri güncellenecek mi?', answer: 'Evet, yer imleri doğru ters çevrilmiş sayfalara işaret etmek için güncellenir.' },
      { question: 'Yalnızca bazı sayfaları ters çevirebilir miyim?', answer: 'Evet, ters çevrilecek bir sayfa aralığı seçebilirsiniz.' },
      { question: 'Bu döndürmeyle aynı mı?', answer: 'Hayır, ters çevirme sayfa sırasını değiştirir; döndürme sayfa yönlendirmesini değiştirir.' },
    ],
  },

  'rotate-pdf': {
    title: 'PDF Döndür',
    metaDescription: 'PDF sayfalarını döndürün. Sayfaları 90, 180 veya 270 derece döndürün.',
    keywords: ['pdf döndür', 'pdf sayfalarını çevir', 'pdf döndürme', 'yönlendirmeyi düzelt'],
    description: `
      <p>PDF Döndür, belgenizdeki sayfaları 90, 180 veya 270 derece döndürür. Yanlış yönlendirilmiş taramaları düzeltin, yatay sayfaları döndürün veya görüntüleme için sayfa yönlendirmesini ayarlayın.</p>
      <p>Tüm sayfaları tek tip olarak veya tek tek sayfaları seçerek döndürün. Araç tüm içeriği ve biçimlendirmeyi korur.</p>
      <p>Tüm işlemler yerel olarak tarayıcınızda gerçekleşir, böylece belgeleriniz gizli kalır.</p>
    `,
    howToUse: [
      { step: 1, title: 'PDF\'nizi Yükleyin', description: 'PDF dosyanızı sürükleyip bırakın veya seçmek için tıklayın.' },
      { step: 2, title: 'Döndürmeyi Seçin', description: 'Döndürme açısını ve hangi sayfaların döndürüleceğini seçin.' },
      { step: 3, title: 'Döndür ve İndir', description: 'Değişiklikleri uygulamak için Döndür\'e tıklayın ve indirin.' },
    ],
    useCases: [
      { title: 'Taramaları Düzelt', description: 'Taranmış belgelerin yönlendirmesini düzeltin.', icon: 'rotate-cw' },
      { title: 'Yatay Sayfalar', description: 'Yatay sayfaları düzgün görüntüleme için döndürün.', icon: 'monitor' },
      { title: 'Karışık Yönlendirme', description: 'Karışık belgelerde sayfa yönlendirmesini standartlaştırın.', icon: 'layout' },
    ],
    faq: [
      { question: 'Farklı sayfaları farklı şekillerde döndürebilir miyim?', answer: 'Evet, farklı sayfalara farklı döndürmeler uygulayabilirsiniz.' },
      { question: 'Döndürme baskı kalitesini etkiler mi?', answer: 'Hayır, döndürme tüm içerik kalitesini korur.' },
      { question: 'Özel açılarla döndürebilir miyim?', answer: 'Döndürme 90 derecelik artışlarla sınırlıdır (90, 180, 270).' },
    ],
  },

  'n-up-pdf': {
    title: 'N-Up PDF',
    metaDescription: 'Sayfa başına birden fazla PDF sayfası yazdırın. 2-up, 4-up veya özel düzenler oluşturun.',
    keywords: ['n-up pdf', 'sayfa başına birden fazla sayfa', '2-up baskı', 'sayfa yerleşimi'],
    description: `
      <p>N-Up PDF, birden fazla sayfayı tek sayfalara düzenleyerek 2-up, 4-up, 6-up, 9-up veya özel düzenler oluşturur. Baskıda kağıt tasarrufu veya el ilanları oluşturmak için mükemmeldir.</p>
      <p>Önceden ayarlanmış düzenler arasından seçim yapın veya özel düzenlemeler oluşturun. Araç, optimal sonuçlar için sayfaları otomatik olarak ölçeklendirir ve konumlandırır.</p>
      <p>Tüm işlemler yerel olarak tarayıcınızda gerçekleşir, böylece belgeleriniz gizli kalır.</p>
    `,
    howToUse: [
      { step: 1, title: 'PDF\'nizi Yükleyin', description: 'PDF dosyanızı sürükleyip bırakın veya seçmek için tıklayın.' },
      { step: 2, title: 'Düzeni Seçin', description: '2-up, 4-up, 6-up, 9-up veya özel ızgara seçin.' },
      { step: 3, title: 'Oluştur ve İndir', description: 'N-up PDF oluşturmak için Oluştur\'a tıklayın ve indirin.' },
    ],
    useCases: [
      { title: 'Kağıt Tasarrufu', description: 'Sayfa başına birden fazla sayfa yazdırarak kağıt kullanımını azaltın.', icon: 'leaf' },
      { title: 'El İlanı Oluştur', description: 'Sunum slaytlarından kompakt el ilanları oluşturun.', icon: 'file-text' },
      { title: 'Belge İnceleme', description: 'Belgeleri inceleme için küçültülmüş boyutta yazdırın.', icon: 'eye' },
    ],
    faq: [
      { question: 'Hangi düzenler mevcut?', answer: '2-up, 4-up, 6-up, 9-up ve özel ızgara düzenleri mevcuttur.' },
      { question: 'Sayfalar arasına kenarlık ekleyebilir miyim?', answer: 'Evet, sayfalar arasına kenarlıklar ve boşluklar ekleyebilirsiniz.' },
      { question: 'Sayfa sırası korunuyor mu?', answer: 'Evet, sayfalar okuma sırasına göre düzenlenir (soldan sağa, yukarıdan aşağıya).' },
    ],
  },

  'combine-single-page': {
    title: 'Tek Sayfada Birleştir',
    metaDescription: 'PDF sayfalarını tek sürekli sayfada birleştirin. Kaydırılabilir tek sayfalı belgeler oluşturun.',
    keywords: ['sayfaları birleştir', 'tek sayfalı pdf', 'sayfaları birleştir', 'sürekli kaydırma'],
    description: `
      <p>Tek Sayfada Birleştir, tüm PDF sayfalarını tek sürekli bir sayfada birleştirir. Web görüntüleme veya sürekli okuma için mükemmel kaydırılabilir belgeler oluşturun.</p>
      <p>Sayfalar özelleştirilebilir boşluklarla dikey olarak birleştirilir. Sonuç, tüm içeriği içeren tek uzun bir sayfadır.</p>
      <p>Tüm işlemler yerel olarak tarayıcınızda gerçekleşir, böylece belgeleriniz gizli kalır.</p>
    `,
    howToUse: [
      { step: 1, title: 'PDF\'nizi Yükleyin', description: 'PDF dosyanızı sürükleyip bırakın veya seçmek için tıklayın.' },
      { step: 2, title: 'Boşluğu Ayarlayın', description: 'Birleştirilmiş sayfalar arasındaki boşluğu seçin.' },
      { step: 3, title: 'Birleştir ve İndir', description: 'Tek sayfalı PDF oluşturmak için Birleştir\'e tıklayın.' },
    ],
    useCases: [
      { title: 'Web Belgeleri', description: 'Web gömme için kaydırılabilir PDF\'ler oluşturun.', icon: 'globe' },
      { title: 'Sürekli Okuma', description: 'Sayfalanmış belgeleri sürekli kaydırmaya dönüştürün.', icon: 'scroll' },
      { title: 'Uzun Form İçerik', description: 'Sorunsuz uzun form okuma için sayfaları birleştirin.', icon: 'file-text' },
    ],
    faq: [
      { question: 'Bir sayfa limiti var mı?', answer: 'Çok uzun belgeler tarayıcı belleğiyle sınırlı olabilir.' },
      { question: 'Sayfalar arasına ayırıcı ekleyebilir miyim?', answer: 'Evet, orijinal sayfalar arasına boşluk veya çizgiler ekleyebilirsiniz.' },
      { question: 'Bu baskı için işe yarayacak mı?', answer: 'Sonuç en iyi ekran görüntüleme içindir; baskı düzenleri için N-Up kullanın.' },
    ],
  },

  'view-metadata': {
    title: 'Meta Verileri Görüntüle',
    metaDescription: 'PDF belge özelliklerini görüntüleyin. Yazar, başlık, tarihler ve diğer meta verileri görün.',
    keywords: ['pdf meta veri', 'belge özellikleri', 'pdf bilgisi', 'pdf detaylarını görüntüle'],
    description: `
      <p>Meta Verileri Görüntüle, PDF dosyalarınızdan tüm belge özelliklerini ve meta verilerini görüntüler. Yazar, başlık, konu, anahtar kelimeler, oluşturma tarihi, değiştirme tarihi ve daha fazlasını görün.</p>
      <p>Belgeleri denetlemek, dosya bilgilerini kontrol etmek veya belge özgünlüğünü doğrulamak için kullanışlıdır.</p>
      <p>Tüm görüntüleme işlemleri tarayıcınızda gerçekleşir, böylece belgeleriniz gizli kalır.</p>
    `,
    howToUse: [
      { step: 1, title: 'PDF\'nizi Yükleyin', description: 'PDF dosyanızı sürükleyip bırakın veya seçmek için tıklayın.' },
      { step: 2, title: 'Özellikleri Görüntüleyin', description: 'Tüm meta verilerin düzenli bir formatta görüntülendiğini görün.' },
      { step: 3, title: 'Gerekirse Dışa Aktarın', description: 'İsteğe bağlı olarak meta verileri JSON olarak dışa aktarın.' },
    ],
    useCases: [
      { title: 'Belge Denetimi', description: 'Uyumluluk için belge özelliklerini inceleyin.', icon: 'clipboard-check' },
      { title: 'Özgünlüğü Doğrula', description: 'Oluşturma tarihleri ve yazar bilgilerini kontrol edin.', icon: 'shield' },
      { title: 'Dosya Bilgisi', description: 'PDF dosyaları hakkında ayrıntılı bilgi alın.', icon: 'info' },
    ],
    faq: [
      { question: 'Hangi meta veri gösterilir?', answer: 'Başlık, yazar, konu, anahtar kelimeler, oluşturucu, üretici, tarihler ve PDF sürümü.' },
      { question: 'Burada meta verileri düzenleyebilir miyim?', answer: 'Meta verileri değiştirmek için Meta Verileri Düzenle aracını kullanın.' },
      { question: 'XMP meta verileri dahil mi?', answer: 'Evet, hem standart hem de XMP meta verileri görüntülenir.' },
    ],
  },

  'edit-metadata': {
    title: 'Meta Verileri Düzenle',
    metaDescription: 'PDF belge özelliklerini düzenleyin. Başlık, yazar, konu ve anahtar kelimeleri değiştirin.',
    keywords: ['pdf meta veri düzenle', 'pdf özelliklerini değiştir', 'pdf yazarı', 'belge bilgisi'],
    description: `
      <p>Meta Verileri Düzenle, PDF dosyalarınızdaki belge özelliklerini değiştirmenizi sağlar. Başlık, yazar, konu, anahtar kelimeler ve diğer meta veri alanlarını değiştirin.</p>
      <p>Belge bilgilerini düzeltmek, uygun atıf eklemek veya dağıtım için dosyaları hazırlamak için mükemmeldir.</p>
      <p>Tüm düzenleme işlemleri yerel olarak tarayıcınızda gerçekleşir, böylece belgeleriniz gizli kalır.</p>
    `,
    howToUse: [
      { step: 1, title: 'PDF\'nizi Yükleyin', description: 'PDF dosyanızı sürükleyip bırakın veya seçmek için tıklayın.' },
      { step: 2, title: 'Özellikleri Düzenleyin', description: 'Başlık, yazar, konu, anahtar kelimeler ve diğer alanları değiştirin.' },
      { step: 3, title: 'Kaydet ve İndir', description: 'Değişiklikleri uygulamak için Kaydet\'e tıklayın ve indirin.' },
    ],
    useCases: [
      { title: 'Atıf Ekle', description: 'Doğru yazar ve oluşturucu bilgilerini ayarlayın.', icon: 'user' },
      { title: 'SEO Optimizasyonu', description: 'Aranabilirlik için anahtar kelimeler ve açıklamalar ekleyin.', icon: 'search' },
      { title: 'Belge Hazırlama', description: 'Paylaşımdan önce uygun meta verilere sahip belgeleri hazırlayın.', icon: 'file-check' },
    ],
    faq: [
      { question: 'Hangi alanları düzenleyebilirim?', answer: 'Başlık, yazar, konu, anahtar kelimeler, oluşturucu ve üretici alanları.' },
      { question: 'Tüm meta verileri temizleyebilir miyim?', answer: 'Tüm belge özelliklerini kaldırmak için Meta Verileri Kaldır aracını kullanın.' },
      { question: 'Tarihler düzenlenebilir mi?', answer: 'Oluşturma ve değiştirme tarihleri otomatik olarak güncellenir.' },
    ],
  },

  'pdf-to-zip': {
    title: 'PDF\'lerden ZIP\'e',
    metaDescription: 'Birden fazla PDF\'yi ZIP arşivine paketleyin. PDF dosyalarını sıkıştırın ve bir araya getirin.',
    keywords: ['pdf zip\'e', 'pdf\'leri sıkıştır', 'pdf\'leri birleştir', 'pdf\'leri arşivle'],
    description: `
      <p>PDF\'lerden ZIP\'e, birden fazla PDF dosyasını tek bir ZIP arşivine paketler. PDF\'lerinizi daha kolay paylaşım, depolama veya yedekleme için sıkıştırın ve bir araya getirin.</p>
      <p>Araç, tüm PDF dosyalarınızı içeren sıkıştırılmış bir arşiv oluşturur ve toplam boyutu azaltır ve dosya yönetimini basitleştirir.</p>
      <p>Tüm işlemler yerel olarak tarayıcınızda gerçekleşir, böylece dosyalarınız gizli kalır.</p>
    `,
    howToUse: [
      { step: 1, title: 'PDF\'leri Yükleyin', description: 'Birden fazla PDF dosyasını sürükleyip bırakın veya seçmek için tıklayın.' },
      { step: 2, title: 'Arşivi Yapılandır', description: 'İsteğe bağlı olarak arşiv adını ve sıkıştırma seviyesini ayarlayın.' },
      { step: 3, title: 'Oluştur ve İndir', description: 'ZIP arşivi oluşturmak için Oluştur\'a tıklayın.' },
    ],
    useCases: [
      { title: 'Dosya Paylaşımı', description: 'Birden fazla PDF\'yi daha kolay paylaşım için bir araya getirin.', icon: 'share-2' },
      { title: 'Yedek Oluşturma', description: 'PDF koleksiyonlarının sıkıştırılmış yedeklerini oluşturun.', icon: 'archive' },
      { title: 'E-posta Ekleri', description: 'PDF\'leri e-posta için tek bir eke birleştirin.', icon: 'mail' },
    ],
    faq: [
      { question: 'Ne kadar sıkıştırma uygulanır?', answer: 'ZIP sıkıştırması tipik olarak toplam boyutu %10-30 azaltır.' },
      { question: 'Bir dosya limiti var mı?', answer: 'Tek bir arşive en fazla 100 PDF dahil edebilirsiniz.' },
      { question: 'Şifre ayarlayabilir miyim?', answer: 'Şifre korumalı ZIP oluşturma şu anda desteklenmemektedir.' },
    ],
  },

  'compare-pdfs': {
    title: 'PDF\'leri Karşılaştır',
    metaDescription: 'İki PDF belgesini karşılaştırın. Sürümler arasındaki farkları vurgulayın.',
    keywords: ['pdf karşılaştır', 'pdf farkı', 'belge karşılaştırma', 'sürüm karşılaştırma'],
    description: `
      <p>PDF\'leri Karşılaştır, iki PDF belgesini analiz eder ve aralarındaki farkları vurgular. Belge revizyonlarını incelemek, sözleşme değişikliklerini kontrol etmek veya düzenlemeleri doğrulamak için mükemmeldir.</p>
      <p>Belgeleri yan yana veya bindirme modunda farkların vurgulandığı şekilde görüntüleyin. Araç metin değişikliklerini, eklemeleri ve silmeleri tanımlar.</p>
      <p>Tüm karşılaştırma işlemleri tarayıcınızda gerçekleşir, böylece belgeleriniz gizli kalır.</p>
    `,
    howToUse: [
      { step: 1, title: 'İki PDF Yükleyin', description: 'Orijinal ve değiştirilmiş PDF belgelerini yükleyin.' },
      { step: 2, title: 'Belgeleri Karşılaştırın', description: 'Farkların vurgulandığı yan yana veya bindirme modunda görüntüleyin.' },
      { step: 3, title: 'Sonuçları Dışa Aktarın', description: 'Karşılaştırma raporu veya açıklamalı PDF indirin.' },
    ],
    useCases: [
      { title: 'Sözleşme İnceleme', description: 'Sözleşme sürümlerini karşılaştırarak değişiklikleri tanımlayın.', icon: 'file-text' },
      { title: 'Belge Revizyonu', description: 'Belge sürümleri arasındaki düzenlemeleri inceleyin.', icon: 'git-compare' },
      { title: 'Kalite Güvencesi', description: 'Yalnızca amaçlanan değişikliklerin yapıldığını doğrulayın.', icon: 'check-circle' },
    ],
    faq: [
      { question: 'Hangi fark türleri algılanır?', answer: 'Metin eklemeleri, silmeleri, değişiklikleri ve biçimlendirme değişiklikleri.' },
      { question: 'Taranmış belgeleri karşılaştırabilir miyim?', answer: 'Taranmış belgeler metin karşılaştırması için önce OCR işlemi görmelidir.' },
      { question: 'Görsel karşılaştırma mevcut mu?', answer: 'Evet, bindirme modu sayfalar arasındaki görsel farkları gösterir.' },
    ],
  },

  'posterize-pdf': {
    title: 'PDF\'yi Posterleştir',
    metaDescription: 'Büyük PDF sayfalarını yazdırılabilir karolara bölün. PDF sayfalarından posterler oluşturun.',
    keywords: ['pdf posterleştir', 'pdf karola', 'büyük format baskı', 'pdf poster'],
    description: `
      <p>PDF\'yi Posterleştir, büyük PDF sayfalarını standart kağıtta yazdırılabilir ve birleştirilebilir daha küçük karolara böler. Büyük diyagramları, haritaları veya sanat eserlerini yazdırmak için mükemmeldir.</p>
      <p>Kolay birleştirme için ızgara boyutunu ve örtüşmeyi yapılandırın. Araç, hedef çıktı boyutunuz için karo boyutlarını otomatik olarak hesaplar.</p>
      <p>Tüm işlemler yerel olarak tarayıcınızda gerçekleşir, böylece belgeleriniz gizli kalır.</p>
    `,
    howToUse: [
      { step: 1, title: 'PDF\'nizi Yükleyin', description: 'Büyük formatlı PDF\'nizi sürükleyip bırakın veya seçmek için tıklayın.' },
      { step: 2, title: 'Karoları Yapılandır', description: 'Izgara boyutunu, örtüşmeyi ve çıktı kağıt boyutunu ayarlayın.' },
      { step: 3, title: 'Oluştur ve İndir', description: 'Yazdırılabilir karolar oluşturmak için Oluştur\'a tıklayın.' },
    ],
    useCases: [
      { title: 'Poster Baskı', description: 'Standart kağıtta büyük posterler yazdırın.', icon: 'maximize-2' },
      { title: 'Harita Baskı', description: 'Birleştirme için büyük haritaları bölümlere ayırın.', icon: 'map' },
      { title: 'Sanat Eseri Çoğaltma', description: 'PDF sanat eserinden büyük baskılar oluşturun.', icon: 'image' },
    ],
    faq: [
      { question: 'Hangi örtüşmeyi kullanmalıyım?', answer: 'Birleştirme sırasında kolay hizalama için 10-20mm örtüşme önerilir.' },
      { question: 'Kesme işaretleri ekleyebilir miyim?', answer: 'Evet, kesme ve hizalama için yardımcı olacak kesme işaretleri eklenebilir.' },
      { question: 'Hangi kağıt boyutları destekleniyor?', answer: 'A4, Letter, A3 ve özel boyutlar desteklenir.' },
    ],
  },

  // ==================== OPTİMİZE ET & ONAR ====================
  'fix-page-size': {
    title: 'Sayfa Boyutunu Düzelt',
    metaDescription: 'PDF sayfa boyutlarını standartlaştırın. Tüm sayfaları tek tip boyutlara dönüştürün.',
    keywords: ['sayfa boyutunu düzelt', 'pdf standartlaştır', 'tek tip sayfalar', 'pdf sayfalarını yeniden boyutlandır'],
    description: `
      <p>Sayfa Boyutunu Düzelt, PDF\'nizdeki tüm sayfaları tek tip boyutlara standartlaştırır. Karışık boyutlu belgeleri profesyonel sunum veya baskı için tutarlı sayfa boyutlarına dönüştürün.</p>
      <p>Standart boyutlar (A4, Letter vb.) arasından seçim yapın veya özel boyutlar ayarlayın. İçerik yeni sayfa boyutuna sığacak şekilde ölçeklenir veya konumlandırılır.</p>
      <p>Tüm işlemler yerel olarak tarayıcınızda gerçekleşir, böylece belgeleriniz gizli kalır.</p>
    `,
    howToUse: [
      { step: 1, title: 'PDF\'nizi Yükleyin', description: 'PDF dosyanızı sürükleyip bırakın veya seçmek için tıklayın.' },
      { step: 2, title: 'Hedef Boyutu Seçin', description: 'Standart bir boyut seçin veya özel boyutlar girin.' },
      { step: 3, title: 'Uygula ve İndir', description: 'Sayfaları standartlaştırmak için Uygula\'ya tıklayın ve indirin.' },
    ],
    useCases: [
      { title: 'Baskı Hazırlığı', description: 'Tutarlı baskı için sayfaları standartlaştırın.', icon: 'printer' },
      { title: 'Belge Temizleme', description: 'Tutarsız sayfa boyutlarına sahip belgeleri düzeltin.', icon: 'file-check' },
      { title: 'Profesyonel Belgeler', description: 'Dağıtım için tek tip belgeler oluşturun.', icon: 'briefcase' },
    ],
    faq: [
      { question: 'İçerik nasıl işlenir?', answer: 'İçerik yeni sayfa boyutuna sığacak şekilde ölçeklenir veya ortalanır.' },
      { question: 'En boy oranını koruyabilir miyim?', answer: 'Evet, içerik orantılı olarak sığacak şekilde ölçeklenebilir.' },
      { question: 'Hangi standart boyutlar mevcut?', answer: 'A4, A3, Letter, Legal ve diğer yaygın boyutlar.' },
    ],
  },

  'linearize-pdf': {
    title: 'PDF\'yi Doğrusallaştır',
    metaDescription: 'PDF\'yi hızlı web görüntüleme için optimize edin. Aşamalı yüklemeyi etkinleştirin.',
    keywords: ['pdf doğrusallaştır', 'hızlı web görünümü', 'pdf optimize et', 'aşamalı pdf'],
    description: `
      <p>PDF\'yi Doğrusallaştır, belgelerinizi hızlı web görüntüleme için optimize eder. Doğrusallaştırılmış PDF\'ler, tüm dosya indirilmeden önce görüntülenmeye başlayabilir ve kullanıcı deneyimini iyileştirir.</p>
      <p>"Hızlı Web Görünümü" olarak da bilinen bu optimizasyon, web tarayıcılarında aşamalı yüklenme için PDF yapısını yeniden düzenler.</p>
      <p>Tüm işlemler yerel olarak tarayıcınızda gerçekleşir, böylece belgeleriniz gizli kalır.</p>
    `,
    howToUse: [
      { step: 1, title: 'PDF\'nizi Yükleyin', description: 'PDF dosyanızı sürükleyip bırakın veya seçmek için tıklayın.' },
      { step: 2, title: 'Doğrusallaştır', description: 'Web görüntüleme için optimize etmek için Doğrusallaştır\'a tıklayın.' },
      { step: 3, title: 'İndir', description: 'Optimize edilmiş PDF\'nizi indirin.' },
    ],
    useCases: [
      { title: 'Web Yayını', description: 'PDF\'leri web sitesi indirmeleri için optimize edin.', icon: 'globe' },
      { title: 'E-posta Ekleri', description: 'Alıcılar için daha hızlı açılan PDF\'ler oluşturun.', icon: 'mail' },
      { title: 'Çevrimiçi Belgeler', description: 'Çevrimiçi belgeler için görüntüleme deneyimini iyileştirin.', icon: 'cloud' },
    ],
    faq: [
      { question: 'Doğrusallaştırma nedir?', answer: 'Doğrusallaştırma, aşamalı yüklenme için PDF verilerini yeniden düzenler.' },
      { question: 'Dosya boyutunu azaltır mı?', answer: 'Doğrusallaştırma, eklenen yapı nedeniyle dosya boyutunu hafifçe artırabilir.' },
      { question: 'Tüm görüntüleyicilerle uyumlu mu?', answer: 'Evet, doğrusallaştırılmış PDF\'ler tüm PDF okuyucularda çalışır.' },
    ],
  },

  'page-dimensions': {
    title: 'Sayfa Boyutları',
    metaDescription: 'PDF sayfa boyutlarını analiz edin. Belgenizdeki tüm sayfaların boyutlarını görüntüleyin.',
    keywords: ['pdf sayfa boyutu', 'sayfa boyutları', 'pdf ölçümleri', 'belge boyutu'],
    description: `
      <p>Sayfa Boyutları, PDF belgenizdeki her sayfanın boyutunu analiz eder ve görüntüler. Boyutları çeşitli birimlerde (inç, mm, punto) görün ve standart dışı boyutlara sahip sayfaları tanımlayın.</p>
      <p>Baskı hazırlığı, belge analizi veya tutarsız sayfa boyutlarını belirlemek için kullanışlıdır.</p>
      <p>Tüm analiz işlemleri tarayıcınızda gerçekleşir, böylece belgeleriniz gizli kalır.</p>
    `,
    howToUse: [
      { step: 1, title: 'PDF\'nizi Yükleyin', description: 'PDF dosyanızı sürükleyip bırakın veya seçmek için tıklayın.' },
      { step: 2, title: 'Boyutları Görüntüleyin', description: 'Tüm sayfalar için sayfa boyutlarının görüntülendiğini görün.' },
      { step: 3, title: 'Raporu Dışa Aktarın', description: 'İsteğe bağlı olarak boyutları JSON olarak dışa aktarın.' },
    ],
    useCases: [
      { title: 'Baskı Planlama', description: 'Baskıdan önce sayfa boyutlarını kontrol edin.', icon: 'printer' },
      { title: 'Belge Analizi', description: 'Olağandışı boyutlara sahip sayfaları tanımlayın.', icon: 'search' },
      { title: 'Kalite Kontrolü', description: 'Sayfa boyutlarının özelliklere uyduğunu doğrulayın.', icon: 'check-circle' },
    ],
    faq: [
      { question: 'Hangi birimler mevcut?', answer: 'İnç, milimetre, santimetre ve punto.' },
      { question: 'Yönlendirme gösterilir mi?', answer: 'Evet, dikey veya yatay yönlendirme belirtilir.' },
      { question: 'Tutarsız boyutları düzeltebilir miyim?', answer: 'Boyutları standartlaştırmak için Sayfa Boyutunu Düzelt aracını kullanın.' },
    ],
  },

  'remove-restrictions': {
    title: 'Kısıtlamaları Kaldır',
    metaDescription: 'PDF kısıtlamalarını kaldırın. Baskı, kopyalama ve düzenleme izinlerinin kilidini açın.',
    keywords: ['pdf kısıtlamalarını kaldır', 'pdf kilidini aç', 'pdf izinleri', 'pdf kısıtlamasını kaldır'],
    description: `
      <p>Kısıtlamaları Kaldır, baskıyı, kopyalamayı veya düzenlemeyi önleyen izin kısıtlamalarına sahip PDF\'lerin kilidini açar. Bu araç, içerik korurken sahip parolası kısıtlamalarını kaldırır.</p>
      <p>Not: Bu araç, belgeyi açmayı önleyen kullanıcı parolalarını kaldıramaz. Parola korumalı dosyalar için PDF Şifre Çöz kullanın.</p>
      <p>Tüm işlemler yerel olarak tarayıcınızda gerçekleşir, böylece belgeleriniz gizli kalır.</p>
    `,
    howToUse: [
      { step: 1, title: 'Kısıtlamalı PDF\'yi Yükleyin', description: 'Kısıtlamalı PDF\'nizi sürükleyip bırakın veya seçmek için tıklayın.' },
      { step: 2, title: 'Kısıtlamaları Kaldır', description: 'Belgenin kilidini açmak için Kaldır\'a tıklayın.' },
      { step: 3, title: 'İndir', description: 'Kısıtlamasız PDF\'nizi indirin.' },
    ],
    useCases: [
      { title: 'Baskıyı Etkinleştir', description: 'Baskıyı önleyen PDF\'lerin kilidini açın.', icon: 'printer' },
      { title: 'Kopyalamayı Etkinleştir', description: 'Metin seçimine ve kopyalamaya izin verin.', icon: 'copy' },
      { title: 'Düzenlemeyi Etkinleştir', description: 'Belge düzenleme kısıtlamalarını kaldırın.', icon: 'edit' },
    ],
    faq: [
      { question: 'Bu yasal mı?', answer: 'Sahip olduğunuz veya haklarına sahip olduğunuz belgelerden kısıtlamaları kaldırmak genellikle yasaldır.' },
      { question: 'Açık parolaları kaldırabilir mi?', answer: 'Hayır, parola korumalı belgeler için PDF Şifre Çöz kullanın.' },
      { question: 'İçerik etkilenecek mi?', answer: 'Hayır, yalnızca kısıtlamalar kaldırılır; içerik değişmeden kalır.' },
    ],
  },

  'repair-pdf': {
    title: 'PDF Onar',
    metaDescription: 'Bozuk PDF dosyalarını onarın. Hasarlı belgeleri kurtarın ve onarın.',
    keywords: ['pdf onar', 'pdf düzelt', 'pdf kurtar', 'bozuk pdf'],
    description: `
      <p>PDF Onar, bozuk veya hasarlı PDF dosyalarını onarmaya çalışır. Araç, belge yapısını analiz eder ve mümkün olduğunca çok içeriği kurtarmak için yeniden oluşturur.</p>
      <p>Açılmayan, hata gösteren veya hasar nedeniyle eksik içeriğe sahip dosyaları kurtarmak için kullanışlıdır.</p>
      <p>Tüm onarım işlemleri tarayıcınızda gerçekleşir, böylece belgeleriniz gizli kalır.</p>
    `,
    howToUse: [
      { step: 1, title: 'Hasarlı PDF\'yi Yükleyin', description: 'Bozuk PDF\'nizi sürükleyip bırakın veya seçmek için tıklayın.' },
      { step: 2, title: 'Belgeyi Onarın', description: 'Kurtarma girişiminde bulunmak için Onar\'a tıklayın.' },
      { step: 3, title: 'İndir', description: 'Başarılı olursa onarılmış PDF\'nizi indirin.' },
    ],
    useCases: [
      { title: 'Dosyaları Kurtar', description: 'Düzgün açılmayan PDF\'leri kurtarın.', icon: 'refresh-cw' },
      { title: 'Hataları Düzelt', description: 'Hata mesajları gösteren dosyaları onarın.', icon: 'wrench' },
      { title: 'İçeriği Geri Yükle', description: 'Kısmen bozuk dosyalardan içerik kurtarın.', icon: 'file-check' },
    ],
    faq: [
      { question: 'Tüm PDF\'ler onarılabilir mi?', answer: 'Başarı, bozulmanın türüne ve kapsamına bağlıdır.' },
      { question: 'Tüm içerik kurtarılacak mı?', answer: 'Araç mümkün olduğunca çoğunu kurtarır; şiddetli hasarlı dosyalar kayıplara sahip olabilir.' },
      { question: 'Orijinali saklamalı mıyım?', answer: 'Evet, her zaman orijinal dosyayı yedek olarak saklayın.' },
    ],
  },

  // ==================== PDF GÜVENLİĞİ ====================
  'encrypt-pdf': {
    title: 'PDF Şifrele',
    metaDescription: 'PDF dosyalarını parola ile koruyun. Şifreleme ekleyin ve izinleri ayarlayın.',
    keywords: ['pdf şifrele', 'pdf parola koruması', 'pdf güvenliği', 'pdf şifreleme'],
    description: `
      <p>PDF Şifrele, PDF belgelerinize parola koruması ve şifreleme ekler. Açmayı önlemek için kullanıcı parolaları ve baskı ve kopyalama gibi izinleri kontrol etmek için sahip parolaları ayarlayın.</p>
      <p>Farklı güvenlik ihtiyaçları için farklı şifreleme seviyeleri (128-bit veya 256-bit AES) arasından seçim yapın.</p>
      <p>Tüm şifreleme işlemleri tarayıcınızda gerçekleşir, böylece parolalarınız ve belgeleriniz gizli kalır.</p>
    `,
    howToUse: [
      { step: 1, title: 'PDF\'nizi Yükleyin', description: 'PDF dosyanızı sürükleyip bırakın veya seçmek için tıklayın.' },
      { step: 2, title: 'Parolaları Ayarlayın', description: 'Kullanıcı parolası ve/veya sahip parolası girin. İzinleri yapılandırın.' },
      { step: 3, title: 'Şifrele ve İndir', description: 'PDF\'nizi güvenli hale getirmek için Şifrele\'ye tıklayın ve indirin.' },
    ],
    useCases: [
      { title: 'Gizli Belgeler', description: 'Hassas iş belgelerini koruyun.', icon: 'lock' },
      { title: 'Kişisel Dosyalar', description: 'Vergi beyannameleri gibi kişisel belgeleri güvenli hale getirin.', icon: 'shield' },
      { title: 'Kontrollü Dağıtım', description: 'Alıcıların belgelerle ne yapabileceğini sınırlayın.', icon: 'key' },
    ],
    faq: [
      { question: 'Kullanıcı ve sahip parolası arasındaki fark nedir?', answer: 'Kullanıcı parolası açmayı önler; sahip parolası izinleri kontrol eder.' },
      { question: 'Hangi şifreleme kullanılıyor?', answer: '128-bit veya 256-bit AES şifreleme seçenekleri mevcuttur.' },
      { question: 'Kullanıcı parolası olmadan izinleri ayarlayabilir miyim?', answer: 'Evet, yalnızca izinleri kontrol etmek için sahip parolası ayarlayabilirsiniz.' },
    ],
  },

  'sanitize-pdf': {
    title: 'PDF\'yi Temizle',
    metaDescription: 'PDF\'lerden gizli verileri kaldırın. Meta verileri, betikleri ve hassas bilgileri temizleyin.',
    keywords: ['pdf temizle', 'pdf temizlik', 'gizli verileri kaldır', 'pdf gizliliği'],
    description: `
      <p>PDF\'yi Temizle, belgelerinizden gizli verileri ve potansiyel olarak hassas bilgileri kaldırır. Meta verileri, gömülü betikleri, ekleri, yorumları ve diğer gizli içeriği temizleyin.</p>
      <p>Kamu dağıtımı için belgeleri hazırlarken veya gizlilik bir endişe olduğunda gereklidir.</p>
      <p>Tüm temizleme işlemleri tarayıcınızda gerçekleşir, böylece belgeleriniz gizli kalır.</p>
    `,
    howToUse: [
      { step: 1, title: 'PDF\'nizi Yükleyin', description: 'PDF dosyanızı sürükleyip bırakın veya seçmek için tıklayın.' },
      { step: 2, title: 'Kaldırılacakları Seçin', description: 'Hangi gizli veri türlerinin temizleneceğini seçin.' },
      { step: 3, title: 'Temizle ve İndir', description: 'PDF\'yi temizlemek için Temizle\'ye tıklayın ve indirin.' },
    ],
    useCases: [
      { title: 'Kamu Yayını', description: 'Kamu dağıtımı için belgeleri hazırlayın.', icon: 'globe' },
      { title: 'Gizlilik Koruması', description: 'Paylaşımdan önce kişisel bilgileri kaldırın.', icon: 'shield' },
      { title: 'Güvenlik Uyumluluğu', description: 'Belge işleme için güvenlik gereksinimlerini karşılayın.', icon: 'check-circle' },
    ],
    faq: [
      { question: 'Hangi gizli veri kaldırılır?', answer: 'Meta veri, betikler, ekler, yorumlar, form verileri ve gizli katmanlar.' },
      { question: 'Görünür içerik etkilenecek mi?', answer: 'Hayır, yalnızca gizli veri kaldırılır; görünür içerik kalır.' },
      { question: 'Bu işlem tersine çevrilebilir mi?', answer: 'Hayır, kaldırılan veri kurtarılamaz. Orijinalin yedeğini tutun.' },
    ],
  },

  'find-and-redact': {
    title: 'Bul ve Karart',
    metaDescription: 'PDF\'nin tüm sayfalarında metin arayın ve karartın. Hesap numaraları, isimler ve daha fazlası gibi hassas bilgileri toplu olarak karartın.',
    keywords: ['pdf karart', 'bul ve karart', 'toplu karartma', 'metin kaldır', 'pdf sansürü', 'hassas veriyi gizle'],
    description: `
      <p>Bul ve Karart, PDF\'nizin tüm sayfalarında belirli metinleri, sayıları veya desenleri aramanızı ve tüm eşleşen örnekleri aynı anda karartmanızı sağlar. Hesap numaraları, isimler, adresler veya herhangi bir gizli veriyi kaldırmak için mükemmeldir.</p>
      <p>Karartma uygulamadan önce tüm eşleşmeleri önizleyin ve hangi örneklerin karartılacağını seçici olarak seçin. Gelişmiş desen eşleştirme için büyük/küçük harf duyarlı arama, tam kelime eşleştirme ve düzenli ifadeleri destekler.</p>
      <p>Tüm işlemler yerel olarak tarayıcınızda gerçekleşir, böylece belgeleriniz gizli ve güvende kalır.</p>
    `,
    howToUse: [
      { step: 1, title: 'PDF\'nizi Yükleyin', description: 'PDF dosyanızı sürükleyip bırakın veya seçmek için tıklayın.' },
      { step: 2, title: 'Metin Arayın', description: 'Bulmak ve karartmak istediğiniz metni, sayıyı veya regex desenini girin.' },
      { step: 3, title: 'İnceleyin ve Seçin', description: 'Tüm eşleşmeleri önizleyin ve hangilerinin karartılacağını seçin.' },
      { step: 4, title: 'Karartmayı Uygula', description: 'Karartma görünümünü özelleştirin ve seçili eşleşmelere uygulayın.' },
    ],
    useCases: [
      { title: 'Gizlilik Uyumluluğu', description: 'GDPR, HIPAA veya diğer düzenlemelere uymak için kişisel bilgileri karartın.', icon: 'shield' },
      { title: 'Hukuki Belgeler', description: 'Paylaşımdan önce hukuki belgelerden gizli verileri kaldırın.', icon: 'scale' },
      { title: 'Finansal Kayıtlar', description: 'Ekstrelerden hesap numaraları, SSN\'ler veya finansal verileri karartın.', icon: 'credit-card' },
    ],
    faq: [
      { question: 'Karartma kalıcı mı?', answer: 'Evet, karartma alttaki metni kalıcı olarak kaldırır. Orijinal içerik kurtarılamaz. Her zaman orijinal dosyanızın yedeğini tutun.' },
      { question: 'Görüntüleri veya taranmış metni karartabilir miyim?', answer: 'Bu araç metin tabanlı PDF\'lerle çalışır. Taranmış belgeler için alan tabanlı manuel karartma kullanmanız gerekir.' },
      { question: 'Karartma görünümünü özelleştirebilir miyim?', answer: 'Evet, karartma rengini ayarlayabilir, kenarlıklar ekleyebilir ve isteğe bağlı olarak "[KARARTILDI]" gibi değiştirme metni ekleyebilirsiniz.' },
      { question: 'Regex araması nasıl çalışır?', answer: '"Düzenli İfade Kullan"ı etkinleştirin ve regex desenleriyle arama yapın. Örneğin, kredi kartı numaralarını bulmak için \\d{4}-\\d{4}-\\d{4}-\\d{4}.' },
    ],
  },


  'decrypt-pdf': {
    title: 'PDF Şifre Çöz',
    metaDescription: 'PDF dosyalarından parolayı kaldırın. Parola korumalı belgelerin kilidini açın.',
    keywords: ['pdf şifre çöz', 'pdf parolasını kaldır', 'pdf kilidini aç', 'pdf parola kaldırıcı'],
    description: `
      <p>PDF Şifre Çöz, PDF belgelerinden parola korumasını kaldırır. Mevcut parolayı girerek dosyanın kilidini açın ve korumasız bir kopya oluşturun.</p>
      <p>Bu araç mevcut parolayı bilmenizi gerektirir. Bilinmeyen parolaları kıramaz veya atlayamaz.</p>
      <p>Tüm şifre çözme işlemleri tarayıcınızda gerçekleşir, böylece parolalarınız ve belgeleriniz gizli kalır.</p>
    `,
    howToUse: [
      { step: 1, title: 'Korumalı PDF\'yi Yükleyin', description: 'Parola korumalı PDF\'nizi sürükleyip bırakın.' },
      { step: 2, title: 'Parolayı Girin', description: 'Mevcut belge parolasını girin.' },
      { step: 3, title: 'Şifre Çöz ve İndir', description: 'Korumayı kaldırmak için Şifre Çöz\'e tıklayın ve indirin.' },
    ],
    useCases: [
      { title: 'Eski Parolaları Kaldır', description: 'Parola artık gerekmediğinde belgelerin kilidini açın.', icon: 'unlock' },
      { title: 'Erişimi Basitleştir', description: 'Daha kolay paylaşım için korumasız kopyalar oluşturun.', icon: 'share-2' },
      { title: 'Belgeleri Arşivle', description: 'Uzun vadeli arşivlemeden önce parolaları kaldırın.', icon: 'archive' },
    ],
    faq: [
      { question: 'Bilinmeyen parolaları kırabilir mi?', answer: 'Hayır, mevcut parolayı bilmelisiniz. Bilinmeyen parolaları kıramayız.' },
      { question: 'Orijinal dosya değiştiriliyor mu?', answer: 'Hayır, yeni bir korumasız kopya oluşturulur.' },
      { question: 'Parolayı unutursam ne olur?', answer: 'Ne yazık ki unutulan parolaları kurtaramayız.' },
    ],
  },

  'flatten-pdf': {
    title: 'PDF Düzleştir',
    metaDescription: 'PDF formlarını ve açıklamalarını düzleştirin. İçeriği düzenlenemez hale getirin.',
    keywords: ['pdf düzleştir', 'formları düzleştir', 'açıklamaları düzleştir', 'düzenlenemez pdf'],
    description: `
      <p>PDF Düzleştir, form alanları ve açıklamalar gibi etkileşimli öğeleri statik içeriğe dönüştürür. Düzleştirilmiş PDF aynı görünür ancak artık düzenlenemez.</p>
      <p>Doldurulmuş formları sonuçlandırmak, açıklamaları korumak veya düzenlenemez belge versiyonları oluşturmak için mükemmeldir.</p>
      <p>Tüm işlemler yerel olarak tarayıcınızda gerçekleşir, böylece belgeleriniz gizli kalır.</p>
    `,
    howToUse: [
      { step: 1, title: 'PDF\'nizi Yükleyin', description: 'Form veya açıklamaya sahip PDF\'nizi sürükleyip bırakın.' },
      { step: 2, title: 'Düzleştirilecekleri Seçin', description: 'Formları, açıklamaları veya her ikisini düzleştirmeyi seçin.' },
      { step: 3, title: 'Düzleştir ve İndir', description: 'Statik PDF oluşturmak için Düzleştir\'e tıklayın.' },
    ],
    useCases: [
      { title: 'Formları Sonuçlandır', description: 'Değişikliği önlemek için doldurulmuş form verilerini kilitleyin.', icon: 'lock' },
      { title: 'Açıklamaları Koru', description: 'Açıklamaları belgede kalıcı hale getirin.', icon: 'check-circle' },
      { title: 'Belgeleri Arşivle', description: 'Arşivleme için düzenlenemez versiyonlar oluşturun.', icon: 'archive' },
    ],
    faq: [
      { question: 'Düzleştirme tersine çevrilebilir mi?', answer: 'Hayır, düzleştirme kalıcıdır. Gerekirse orijinalin yedeğini tutun.' },
      { question: 'Görünüm değişecek mi?', answer: 'Hayır, belge aynı görünür ancak artık etkileşimli değildir.' },
      { question: 'Dosya boyutunu azaltır mı?', answer: 'Bazen, etkileşimli öğeler daha basit içeriğe dönüştürüldüğünde.' },
    ],
  },

  'remove-metadata': {
    title: 'Meta Verileri Kaldır',
    metaDescription: 'PDF dosyalarından meta verileri temizleyin. Yazar, tarihler ve belge özelliklerini kaldırın.',
    keywords: ['pdf meta veri kaldır', 'meta veriyi temizle', 'pdf gizliliği', 'anonim pdf'],
    description: `
      <p>Meta Verileri Kaldır, PDF dosyalarınızdan tüm belge özelliklerini ve meta verileri temizler. Yazar adları, oluşturma tarihleri, yazılım bilgileri ve diğer tanımlayıcı verileri kaldırın.</p>
      <p>Belgeleri paylaşırken veya meta veriler hassas bilgi açıklayabileceğinde gizlilik için gereklidir.</p>
      <p>Tüm işlemler yerel olarak tarayıcınızda gerçekleşir, böylece belgeleriniz gizli kalır.</p>
    `,
    howToUse: [
      { step: 1, title: 'PDF\'nizi Yükleyin', description: 'PDF dosyanızı sürükleyip bırakın veya seçmek için tıklayın.' },
      { step: 2, title: 'Meta Verileri Kaldır', description: 'Tüm meta verileri temizlemek için Kaldır\'a tıklayın.' },
      { step: 3, title: 'İndir', description: 'Meta verisiz PDF\'nizi indirin.' },
    ],
    useCases: [
      { title: 'Gizlilik Koruması', description: 'Paylaşımdan önce kişisel bilgileri kaldırın.', icon: 'shield' },
      { title: 'Anonim Belgeler', description: 'Yazar ataması olmayan belgeler oluşturun.', icon: 'user-x' },
      { title: 'Temiz Dağıtım', description: 'İç meta verileri olmayan belgeleri dağıtın.', icon: 'send' },
    ],
    faq: [
      { question: 'Hangi meta veri kaldırılır?', answer: 'Yazar, başlık, konu, anahtar kelimeler, tarihler, oluşturucu ve üretici bilgileri.' },
      { question: 'XMP meta verileri kaldırılır mı?', answer: 'Evet, hem standart hem de XMP meta verileri temizlenir.' },
      { question: 'İçerik etkilenecek mi?', answer: 'Hayır, yalnızca meta veri kaldırılır; belge içeriği değişmeden kalır.' },
    ],
  },

  'change-permissions': {
    title: 'İzinleri Değiştir',
    metaDescription: 'PDF izinlerini değiştirin. Baskıyı, kopyalamayı ve düzenleme erişimini kontrol edin.',
    keywords: ['pdf izinleri', 'pdf erişimini değiştir', 'pdf kısıtla', 'pdf güvenliği'],
    description: `
      <p>İzinleri Değiştir, PDF belgelerinizdeki erişim kontrollerini değiştirir. Baskıyı, kopyalamayı, düzenlemeyi ve açıklama izinlerini etkinleştirin veya devre dışı bırakın.</p>
      <p>Bu kısıtlamaları uygulamak için sahip parolası ayarlayın. Alıcılar belgeyi görüntüleyebilir ancak gerçekleştirebilecekleri eylemler sınırlıdır.</p>
      <p>Tüm işlemler yerel olarak tarayıcınızda gerçekleşir, böylece belgeleriniz gizli kalır.</p>
    `,
    howToUse: [
      { step: 1, title: 'PDF\'nizi Yükleyin', description: 'PDF dosyanızı sürükleyip bırakın veya seçmek için tıklayın.' },
      { step: 2, title: 'İzinleri Ayarlayın', description: 'Baskıyı, kopyalamayı, düzenlemeyi ve açıklamaları etkinleştirin veya devre dışı bırakın.' },
      { step: 3, title: 'Uygula ve İndir', description: 'Sahip parolasını ayarlayın ve kısıtlamalı PDF\'nizi indirin.' },
    ],
    useCases: [
      { title: 'Kopyalamayı Önle', description: 'İçeriği korumak için metin kopyalamayı devre dışı bırakın.', icon: 'copy' },
      { title: 'Baskıyı Kontrol Et', description: 'Belge baskısını kısıtlayın veya izin verin.', icon: 'printer' },
      { title: 'Düzenlemeyi Sınırla', description: 'Belge değişikliklerini önleyin.', icon: 'edit-3' },
    ],
    faq: [
      { question: 'Parola gerekli mi?', answer: 'İzinleri uygulamak için sahip parolası gereklidir.' },
      { question: 'İzinler kaldırılabilir mi?', answer: 'Evet, sahip parolası veya Kısıtlamaları Kaldır aracı ile.' },
      { question: 'Tüm PDF okuyucuları uyumlu mu?', answer: 'Çoğu PDF okuyucu izinlere saygı gösterir, ancak bazıları bunları uygulamayabilir.' },
    ],
  },

  'pdf-to-docx': {
    title: 'PDF\'den Word\'e',
    metaDescription: 'PDF\'yi düzenlenebilir Word (DOCX) belgelerine dönüştürün. Biçimlendirmeyi ve düzeni koruyun.',
    keywords: ['pdf word\'e', 'pdf docx\'e', 'pdf word dönüştür', 'düzenlenebilir pdf'],
    description: `
      <p>PDF\'den Word, PDF belgelerinizi düzenlenebilir Microsoft Word (DOCX) dosyalarına dönüştürür. Araç orijinal düzeni, biçimlendirmeyi, görüntüleri ve metin akışını korur.</p>
      <p>PDF içeriğini yeniden yazmadan Word\'de kolayca düzenleyin. Sözleşmeler, raporlar ve özgeçmişler için mükemmeldir.</p>
      <p>Tüm dönüşüm işlemleri yerel olarak tarayıcınızda WebAssembly teknolojisi kullanarak gerçekleşir, böylece belgeleriniz hiçbir zaman cihazınızdan ayrılmaz.</p>
    `,
    howToUse: [
      { step: 1, title: 'PDF\'nizi Yükleyin', description: 'PDF dosyanızı sürükleyip bırakın veya seçmek için tıklayın.' },
      { step: 2, title: 'Dönüştür', description: 'Dönüşüm işleminin tamamlanmasını bekleyin.' },
      { step: 3, title: 'Word Dosyasını İndirin', description: 'Tamamen düzenlenebilir DOCX dosyanızı indirin.' },
    ],
    useCases: [
      { title: 'Sözleşmeleri Düzenle', description: 'PDF sözleşmelerini düzenleme ve revizyon için Word\'e dönüştürün.', icon: 'file-text' },
      { title: 'Özgeçmiş Güncellemeleri', description: 'Eski PDF özgeçmişlerini Word\'e dönüştürerek güncelleyin.', icon: 'user' },
      { title: 'İçerik Yeniden Kullanımı', description: 'PDF raporlarından içeriği diğer belgeler için çıkarın.', icon: 'copy' },
    ],
    faq: [
      { question: 'Biçimlendirme korunuyor mu?', answer: 'Evet, araç düzeni, yazı tiplerini ve görüntüleri mümkün olduğunca yakından korumaya çalışır.' },
      { question: 'Taranmış PDF\'leri dönüştürebilir miyim?', answer: 'Taranmış PDF\'ler, önce OCR kullanmadıysanız Word\'de görüntü olarak dönüştürülür.' },
      { question: 'Word ile uyumlu mu?', answer: 'Evet, çıktı Microsoft Word ve Google Docs ile uyumlu standart bir .docx dosyasıdır.' },
    ],
  },

  'pdf-to-markdown': {
    title: 'PDF\'den Markdown\'a',
    metaDescription: 'PDF\'yi Markdown formatına dönüştürün. Metni çıkarın ve başlıklar ve listeler gibi biçimlendirmeyi koruyun.',
    keywords: ['pdf markdown\'a', 'pdf md\'ye dönüştür', 'pdf metin çıkarma', 'markdown dönüştürücü', 'pdf metne'],
    description: `
      <p>PDF\'den Markdown, PDF belgelerinizi temiz, iyi yapılandırılmış Markdown dosyalarına dönüştürür. Araç, başlıklar, listeler ve paragraflar gibi biçimlendirmeyi korumak için akıllıca metin içeriği çıkarır.</p>
      <p>Dokümantasyon, not alma veya Markdown\'ı destekleyen içerik yönetim sistemleri için PDF belgelerini düzenlenebilir formatlara dönüştürmek için mükemmeldir.</p>
      <p>Tüm dönüşüm işlemleri yerel olarak tarayıcınızda gerçekleşir, böylece belgeleriniz gizli ve güvende kalır.</p>
    `,
    howToUse: [
      { step: 1, title: 'PDF\'nizi Yükleyin', description: 'PDF dosyanızı sürükleyip bırakın veya seçmek için tıklayın.' },
      { step: 2, title: 'Seçenekleri Yapılandır', description: 'Sayfa aralığını ayarlayın, sayfa numaralarını dahil edip etmeyeceğinizi seçin ve satır sonu ayarlarını yapın.' },
      { step: 3, title: 'Dönüştür ve İndir', description: 'Markdown dosyanızı oluşturmak için Dönüştür\'e tıklayın ve indirin.' },
    ],
    useCases: [
      { title: 'Dokümantasyon', description: 'PDF kılavuzlarını ve rehberleri sürüm kontrollü dokümantasyona dönüştürün.', icon: 'file-text' },
      { title: 'Not Alma', description: 'PDF makalelerinden ve kitaplardan içeriği not alma sisteminiz için çıkarın.', icon: 'edit-3' },
      { title: 'İçerik Taşıma', description: 'Markdown\'ı destekleyen CMS platformlarına PDF içeriğini taşıyın.', icon: 'copy' },
    ],
    faq: [
      { question: 'Biçimlendirme korunuyor mu?', answer: 'Araç yazı tipi boyutuna dayalı başlıkları ve madde işaretli/numaralı listeleri algılamaya çalışır. Karmaşık düzenler manuel ayarlama gerektirebilir.' },
      { question: 'Belirli sayfaları dönüştürebilir miyim?', answer: 'Evet, yalnızca bu sayfaları dönüştürmek için "1-3, 5, 7" gibi bir sayfa aralığı belirtebilirsiniz.' },
      { question: 'Taranmış PDF\'lerle çalışıyor mu?', answer: 'Taranmış PDF\'ler görüntü içerir, metin değil. Markdown\'a dönüştürmeden önce OCR aracımızı kullanın.' },
    ],
  },

  // ==================== YENİ ARAÇLAR ====================
  'deskew-pdf': {
    title: 'PDF Eğimini Düzelt',
    metaDescription: 'Taranmış veya eğik PDF sayfalarını otomatik olarak düzleştirin. Hassas açı algılama ile eğik belgeleri düzeltin.',
    keywords: ['pdf eğim düzelt', 'pdf düzleştir', 'eğik taramayı düzelt', 'pdf otomatik döndür', 'pdf açısını düzelt'],
    description: `
      <p>PDF Eğimini Düzelt, gelişmiş projeksiyon profili varyans analizi kullanarak PDF belgelerinizdeki eğik veya çarpık sayfaları otomatik olarak algılar ve düzeltir. Bu, tarayıcıya bir açıyla beslenen taranmış belgeler için gereklidir.</p>
      <p>Araç, optimal döndürmeyi bulmak için farklı açılardaki metin ve içerik hizalamasını analiz eder, ardından düzeltmeyi uygular. Optimal sonuçlar için hassasiyet eşiğini (1-30) ve DPI ayarlarını (72-300) ayarlayabilirsiniz.</p>
      <p>Tüm işlemler yerel olarak tarayıcınızda WebAssembly teknolojisi kullanarak gerçekleşir, böylece belgeleriniz gizli ve güvende kalır.</p>
    `,
    howToUse: [
      { step: 1, title: 'PDF\'nizi Yükleyin', description: 'Taranmış PDF dosyanızı sürükleyip bırakın veya seçmek için tıklayın.' },
      { step: 2, title: 'Ayarları Yapılandırın', description: 'Daha iyi algılama için gerektiğinde hassasiyet ve DPI ayarlayın.' },
      { step: 3, title: 'İşleyin ve İndirin', description: 'Sayfaları düzleştirmek için Eğim Düzlet\'e tıklayın ve düzeltilmiş PDF\'nizi indirin.' },
    ],
    useCases: [
      { title: 'Taranmış Belgeler', description: 'Belge besleyicilerden açıyla taranmış sayfaları düzeltin.', icon: 'scan' },
      { title: 'Mobil Taramalar', description: 'Akıllı telefonlarla çekilen eğik belge fotoğraflarını düzeltin.', icon: 'smartphone' },
      { title: 'Arşiv Restorasyonu', description: 'Eski taranmış arşivleri daha iyi okunabilirlik için düzleştirin.', icon: 'archive' },
    ],
    faq: [
      { question: 'Açı algılama ne kadar doğru?', answer: 'Araç, projeksiyon profili varyans analizi kullanarak ±10 dereceye kadar eğim açılarını yüksek doğrulukla algılar. 0,3 dereceden az açıya sahip sayfaları otomatik olarak atlar.' },
      { question: 'Metin kalitesi etkilenecek mi?', answer: '90 derecenin katlarında döndürmeler için kalite kaybı olmaz. Diğer açılar için araç en yakın dereceye yuvarlar ve iyi kalite korur.' },
      { question: 'Yalnızca belirli sayfaları düzleştirebilir miyim?', answer: 'Araç tüm sayfaları analiz eder ancak yalnızca hassasiyet eşiğinin üzerinde algılanan eğimi olan sayfaları düzeltir. Minimum eğimli sayfalar değiştirilmeden bırakılır.' },
      { question: 'Hassasiyet eşiği nedir?', answer: '1-10 değerleri yalnızca belirgin eğimleri düzeltir, 11-20 orta eğimleri algılar, 21-30 ince açıları yakalar. Dengeli algılama için varsayılan 10\'dur.' },
      { question: 'İşleme ne kadar sürer?', answer: 'İşleme süresi dosya boyutu ve DPI\'ye bağlıdır. 150 DPI (varsayılan) hız ve doğruluk için iyi bir denge sağlar. Daha yüksek DPI daha doğru ancak daha yavaştır.' },
    ],
  },

  'pdf-booklet': {
    title: 'PDF Kitapçık Oluşturucu',
    metaDescription: 'PDF\'lerden kitapçık düzenleri oluşturun. Birden fazla ızgara seçeneği ile eyer dikişi bağlama için sayfaları düzenleyin.',
    keywords: ['pdf kitapçık', 'kitapçık oluşturucu', 'kitapçık yazdır', 'eyer dikişi', 'yerleşim'],
    description: `
      <p>PDF Kitapçık Oluşturucu, PDF sayfalarınızı yazdır-katla üretimi için kitapçık düzenlerine düzenler. Broşürler, dergiler, kitapçıklar ve eyer dikişli yayınlar oluşturmak için mükemmeldir.</p>
      <p>Çeşitli ızgara modları (1x2, 2x2, 2x4, 4x4), kağıt boyutları ve yönlendirme seçenekleri arasından seçim yapın. Araç, uygun katlama sırası için otomatik olarak sayfa yerleşimini yapar.</p>
      <p>Tüm işlemler yerel olarak tarayıcınızda gerçekleşir, böylece belgeleriniz gizli kalır.</p>
    `,
    howToUse: [
      { step: 1, title: 'PDF\'nizi Yükleyin', description: 'Kitapçığa dönüştürmek istediğiniz PDF belgesini yükleyin.' },
      { step: 2, title: 'Düzeni Seçin', description: 'Izgara modu, kağıt boyutu, yönlendirme ve döndürme seçeneklerini seçin.' },
      { step: 3, title: 'Oluştur ve İndir', description: 'Kitapçık düzeni oluşturun ve baskı için indirin.' },
    ],
    useCases: [
      { title: 'Broşürler', description: 'Standart PDF belgelerinden katlamaya hazır broşürler oluşturun.', icon: 'book-open' },
      { title: 'Dergiler', description: 'Kendi kendine yayınlanan dergiler için uygun sayfa yerleşimi ile üretin.', icon: 'book' },
      { title: 'Etkinlik Programları', description: 'Etkinlikler için profesyonel program kitapçıkları oluşturun.', icon: 'calendar' },
    ],
    faq: [
      { question: 'Eyer dikişi bağlama nedir?', answer: 'Eyer dikişi, katlanmış sayfaların iç içe geçirilip kıvrımdan zımbalandığı bir bağlama yöntemidir.' },
      { question: 'Hangi ızgara modunu kullanmalıyım?', answer: 'Kitapçıklar için 1x2 standarttır. Kağıt tasarrufu için çoklu baskıda 2x2 veya daha büyük kullanın.' },
      { question: 'Düzeni önizleyebilir miyim?', answer: 'Evet, araç son kitapçığı oluşturmadan önce görsel bir önizleme sağlar.' },
    ],
  },

  'rasterize-pdf': {
    title: 'PDF Rasterleştir',
    metaDescription: 'PDF sayfalarını yüksek kaliteli görüntülere dönüştürün. Özel DPI ayarları ile PNG, JPEG veya WebP olarak dışa aktarın.',
    keywords: ['pdf rasterleştir', 'pdf görüntüye', 'pdf png\'ye', 'pdf jpeg\'e', 'pdf sayfalarını dönüştür'],
    description: `
      <p>PDF Rasterleştir, PDF sayfalarınızı yüksek kaliteli raster görüntülere dönüştürür. DPI ve kalite ayarları üzerinde tam kontrol ile PNG, JPEG veya WebP çıktı formatları arasından seçim yapın.</p>
      <p>Küçük resimler oluşturmak, sosyal medya grafikleri oluşturmak veya PDF içeriğini görüntü olarak arşivlemek için mükemmeldir. Sayfa aralığı seçimi ve toplu işlemeyi destekler.</p>
      <p>Tüm işlemler yerel olarak tarayıcınızda gerçekleşir, böylece belgeleriniz gizli kalır.</p>
    `,
    howToUse: [
      { step: 1, title: 'PDF\'nizi Yükleyin', description: 'PDF dosyanızı sürükleyip bırakın veya seçmek için tıklayın.' },
      { step: 2, title: 'Çıktıyı Yapılandır', description: 'DPI, çıktı formatı (PNG/JPEG/WebP), kalite ve sayfa aralığını seçin.' },
      { step: 3, title: 'Dönüştür ve İndir', description: 'Sayfaları işleyin ve görüntüleri tek tek veya ZIP arşivi olarak indirin.' },
    ],
    useCases: [
      { title: 'Sosyal Medya', description: 'PDF slaytlarını sosyal medya gönderileri için görüntülere dönüştürün.', icon: 'share-2' },
      { title: 'Küçük Resimler', description: 'PDF belgeleri için önizleme küçük resimleri oluşturun.', icon: 'image' },
      { title: 'Web Yayını', description: 'PDF içeriğini web dostu görüntü formatlarına dönüştürün.', icon: 'globe' },
    ],
    faq: [
      { question: 'Hangi DPI kullanmalıyım?', answer: 'Ekran için 72 DPI, genel kullanım için 150 DPI, baskı kalitesi için 300 DPI.' },
      { question: 'Hangi format en iyisidir?', answer: 'Kalite/şeffaflık için PNG, küçük boyut için JPEG, modern web kullanımı için WebP.' },
      { question: 'Belirli sayfaları dönüştürebilir miyim?', answer: 'Evet, "1-5, 8, 10-15" gibi sayfa aralıkları belirtin.' },
    ],
  },

  'markdown-to-pdf': {
    title: 'Markdown\'dan PDF\'ye',
    metaDescription: 'Markdown dosyalarını güzel biçimlendirilmiş PDF belgelerine dönüştürün. GitHub Flavored Markdown ve sözdizimi vurgulama desteği.',
    keywords: ['markdown pdf\'ye', 'md pdf\'ye', 'markdown dönüştür', 'gfm pdf\'ye', 'markdown dönüştürücü'],
    description: `
      <p>Markdown\'dan PDF\'ye, Markdown dosyalarınızı profesyonel olarak biçimlendirilmiş PDF belgelerine dönüştürür. Tablolar, görev listeleri ve kod blokları dahil CommonMark ve GitHub Flavored Markdown (GFM) desteği.</p>
      <p>Birden fazla tema (açık, koyu, GitHub) arasından seçim yapın ve sayfa boyutunu ve kenar boşluklarını özelleştirin. Kod blokları daha iyi okunabilirlik için sözdizimi vurgulamasına sahiptir.</p>
      <p>Tüm dönüşüm işlemleri yerel olarak tarayıcınızda gerçekleşir, böylece içeriğiniz gizli kalır.</p>
    `,
    howToUse: [
      { step: 1, title: 'Markdown Dosyasını Yükleyin', description: '.md veya .markdown dosyanızı yükleyin.' },
      { step: 2, title: 'Tema Seçin', description: 'Görsel tema seçin ve sayfa ayarlarını yapılandırın.' },
      { step: 3, title: 'Dönüştür ve İndir', description: 'Biçimlendirilmiş PDF\'yi oluşturun ve indirin.' },
    ],
    useCases: [
      { title: 'Dokümantasyon', description: 'README dosyalarını ve dokümanları paylaşılabilir PDF\'lere dönüştürün.', icon: 'file-text' },
      { title: 'Notları Dışa Aktar', description: 'Markdown notlarını baskı veya paylaşım için PDF\'ye aktarın.', icon: 'edit-3' },
      { title: 'Raporlar', description: 'Markdown\'dan profesyonel stilleme ile raporlar oluşturun.', icon: 'bar-chart' },
    ],
    faq: [
      { question: 'GitHub Flavored Markdown destekleniyor mu?', answer: 'Evet, tablolar, görev listeleri, üstü çizili metin ve diğer GFM özellikleri desteklenir.' },
      { question: 'Stillemeyi özelleştirebilir miyim?', answer: 'Ön ayarlı temalar arasından seçim yapın veya tam kontrol için özel CSS ekleyin.' },
      { question: 'Kod blokları vurgulanıyor mu?', answer: 'Evet, kod blokları yaygın diller için sözdizimi vurgulaması içerir.' },
    ],
  },

  'email-to-pdf': {
    title: 'E-postadan PDF\'ye',
    metaDescription: 'E-posta dosyalarını (.eml, .msg) PDF belgelerine dönüştürün. Biçimlendirmeyi, satır içi görüntüleri, tıklanabilir bağlantıları koruyun ve ekleri gömün.',
    keywords: ['e-posta pdf\'ye', 'eml pdf\'ye', 'msg pdf\'ye', 'e-posta dönüştür', 'e-posta dönüştürücü', 'e-postayı pdf olarak kaydet', 'outlook pdf\'ye'],
    description: `
      <p>E-postadan PDF\'ye, e-posta dosyalarınızı (.eml ve .msg formatları) iyi biçimlendirilmiş PDF belgelerine dönüştürür. Araç, e-posta başlık bilgilerini, gövde içeriğini, CID değiştirme ile satır içi görüntüleri, tıklanabilir bağlantıları korur ve ekleri doğrudan PDF\'ye gömer.</p>
      <p>Sayfa boyutu (A4, Letter, Legal), saat dilimi desteği ile tarih biçimlendirme ve CC/BCC alanlarının ve ek bilgilerinin dahil edilip edilmeyeceği dahil çıktı seçeneklerini özelleştirin.</p>
      <p>Tüm dönüşüm işlemleri yerel olarak tarayıcınızda gerçekleşir, böylece e-postalarınız gizli ve güvende kalır.</p>
    `,
    howToUse: [
      { step: 1, title: 'E-posta Dosyasını Yükleyin', description: '.eml veya .msg e-posta dosyanızı yükleyin.' },
      { step: 2, title: 'Seçenekleri Yapılandır', description: 'Sayfa boyutunu, tarih formatını, saat dilimini ve hangi alanların dahil edileceğini ayarlayın.' },
      { step: 3, title: 'Dönüştür ve İndir', description: 'Gömülü eklerle PDF\'ye dönüştürün ve sonucu indirin.' },
    ],
    useCases: [
      { title: 'Hukuki Kayıtlar', description: 'Hukuki dokümantasyon için önemli e-postaları gömülü eklerle PDF olarak arşivleyin.', icon: 'scale' },
      { title: 'İş Arşivleri', description: 'Uzun vadeli kayıt tutma için iş yazışmalarını PDF\'ye dönüştürün.', icon: 'briefcase' },
      { title: 'Kanıt Koruma', description: 'Satır içi görüntüleri ve ekleri düzenlenemez PDF formatında e-posta kanıtlarını kaydedin.', icon: 'shield' },
    ],
    faq: [
      { question: 'Hangi e-posta formatları destekleniyor?', answer: 'Hem .eml (RFC 822) hem de .msg (Microsoft Outlook) dosyaları tam olarak desteklenir.' },
      { question: 'Ekler dahil ediliyor mu?', answer: 'Evet! Ekler doğrudan PDF dosyasına gömülür. Uyumlu bir PDF okuyucu kullanarak PDF\'den çıkarabilirsiniz.' },
      { question: 'Satır içi görüntüler görüntüleniyor mu?', answer: 'Evet, CID (İçerik-Kimliği) aracılığıyla referans verilen satır içi görüntüler otomatik olarak base64 veri URI\'lerine dönüştürülür ve PDF\'de görüntülenir.' },
      { question: 'Bağlantılar tıklanabilir mi?', answer: 'Evet, tüm HTML bağlantıları (<a> etiketleri) ve düz metin e-postalarındaki URL\'ler PDF\'de tıklanabilir bağlantılara dönüştürülür.' },
      { question: 'E-posta biçimlendirmesi korunuyor mu?', answer: 'Evet, HTML e-postaları stilleri, görüntüleri ve bağlantıları ile mümkün olduğunca yakından biçimlendirmelerini korur.' },
    ],
  },

  'cbz-to-pdf': {
    title: 'CBZ\'den PDF\'ye',
    metaDescription: 'Çizgi roman arşivlerini (CBZ) PDF\'ye dönüştürün. Dijital çizgi romanlar için görüntü sırasını ve kalitesini koruyun.',
    keywords: ['cbz pdf\'ye', 'çizgi roman pdf\'ye', 'cbz dönüştür', 'çizgi roman dönüştürücü', 'cbz dönüştürücü'],
    description: `
      <p>CBZ\'den PDF\'ye, Çizgi Roman Arşivi dosyalarını PDF belgelerine dönüştürür. Araç, CBZ arşivinden tüm görüntüleri çıkarır ve doğru okuma sırasını koruyarak bunları bir PDF\'de derler.</p>
      <p>Orijinal görüntü boyutları veya standartlaştırılmış çizgi roman boyutları dahil çeşitli sayfa boyutu seçenekleri arasından seçim yapın. CBZ değil PDF destekleyen cihazlarda çizgi romanları okumak için mükemmeldir.</p>
      <p>Tüm dönüşüm işlemleri yerel olarak tarayıcınızda gerçekleşir, böylece çizgi romanlarınız gizli kalır.</p>
    `,
    howToUse: [
      { step: 1, title: 'CBZ Dosyasını Yükleyin', description: '.cbz çizgi roman arşivi dosyanızı yükleyin.' },
      { step: 2, title: 'Seçenekleri Seçin', description: 'Sayfa boyutu ve görüntü kalitesi ayarlarını seçin.' },
      { step: 3, title: 'Dönüştür ve İndir', description: 'PDF\'ye dönüştürün ve çizgi romanınızı indirin.' },
    ],
    useCases: [
      { title: 'E-Okuyucu Uyumluluğu', description: 'Yalnızca PDF destekleyen e-okuyucular için CBZ\'yi PDF\'ye dönüştürün.', icon: 'book' },
      { title: 'Çizgi Roman Arşivleri', description: 'Dijital çizgi roman koleksiyonunuzun PDF arşivlerini oluşturun.', icon: 'archive' },
      { title: 'Baskı Hazırlığı', description: 'Dijital çizgi romanları PDF\'ye dönüştürün ve yazdırın.', icon: 'printer' },
    ],
    faq: [
      { question: 'CBZ formatı nedir?', answer: 'CBZ, .cbz uzantısıyla yeniden adlandırılmış, çizgi roman sayfalarını görüntü dosyaları olarak içeren bir ZIP arşividir.' },
      { question: 'Görüntü kalitesi korunuyor mu?', answer: 'Evet, görüntüler PDF\'de orijinal kalitelerinde gömülür.' },
      { question: 'İç içe klasörler destekleniyor mu?', answer: 'Evet, arşiv içindeki tüm klasörlerden görüntüler çıkarılır ve sıralanır.' },
    ],
  },

  'pdf-to-pdfa': {
    title: 'PDF\'den PDF/A\'ya',
    metaDescription: 'PDF\'yi PDF/A arşiv formatına dönüştürün. ISO standartları ile uzun vadeli belge koruma sağlayın.',
    keywords: ['pdf pdfa\'ya', 'pdfa dönüştürücü', 'pdf arşivle', 'pdf arşiv', 'uzun vadeli koruma'],
    description: `
      <p>PDF\'den PDF/A, PDF belgelerinizi PDF/A formatına dönüştürür, uzun vadeli belge arşivleme için ISO standardıdır. PDF/A, belgelerin on yıllar boyunca görüntülenebilir ve yeniden üretilebilir olmasını sağlar.</p>
      <p>PDF/A-1b (temel uyum), PDF/A-2b (önerilen, şeffaflığı destekler) veya PDF/A-3b (gömülü dosyalara izin verir) arasından seçim yapın. Araç gerektiğinde yazı tiplerini gömer ve şeffaflığı düzleştirir.</p>
      <p>Tüm dönüşüm işlemleri yerel olarak tarayıcınızda gerçekleşir, böylece belgeleriniz gizli kalır.</p>
    `,
    howToUse: [
      { step: 1, title: 'PDF\'nizi Yükleyin', description: 'PDF/A\'ya dönüştürmek istediğiniz PDF\'yi yükleyin.' },
      { step: 2, title: 'PDF/A Seviyesini Seçin', description: 'PDF/A-1b, PDF/A-2b veya PDF/A-3b uyum seviyesini seçin.' },
      { step: 3, title: 'Dönüştür ve İndir', description: 'PDF/A\'ya dönüştürün ve arşiv belgesini indirin.' },
    ],
    useCases: [
      { title: 'Hukuki Arşivler', description: 'Mahkeme kabul edilebilir uzun vadeli depolama için hukuki belgeleri PDF/A\'ya dönüştürün.', icon: 'scale' },
      { title: 'Devlet Kayıtları', description: 'PDF/A kullanarak devlet arşiv gereksinimlerine uyun.', icon: 'building' },
      { title: 'İş Arşivleri', description: 'Gelecekteki erişilebilirlik için önemli iş belgelerini koruyun.', icon: 'archive' },
    ],
    faq: [
      { question: 'Hangi PDF/A seviyesini kullanmalıyım?', answer: 'Çoğu kullanım için PDF/A-2b önerilir. Maksimum uyumluluk için 1b\'yi veya gömülü dosyalara ihtiyacınız varsa 3b\'yi kullanın.' },
      { question: 'PDF/A\'yı farklı kılan nedir?', answer: 'PDF/A yazı tiplerini gömer, şifrelemeyi devre dışı bırakır ve gelecekteki görüntüleme için tüm öğelerin kendi kendine yetmesini sağlar.' },
      { question: 'PDF/A\'dan geri dönüştürebilir miyim?', answer: 'PDF/A dosyaları standart PDF\'lerdir ve normal şekilde açılabilir. Arşiv özellikleri kısıtlama ekler, sınırlama getirmez.' },
    ],
  },

  'font-to-outline': {
    title: 'Yazı Tipini Anahatta Dönüştür',
    metaDescription: 'Sayfaları yüksek kaliteli görüntülere dönüştürerek PDF belgelerinden yazı tipi bağımlılıklarını kaldırın. Tüm sistemlerde uyumluluk sağlayın.',
    keywords: ['yazı tipi anahat', 'yazı tiplerini anahatla', 'yazı tiplerini kaldır', 'yazı tipi uyumluluğu', 'pdf yazı tiplerini düzleştir', 'pdf yazı tipi kaldırma'],
    description: `
      <p>Yazı Tipini Anahatta Dönüştür, her sayfayı yüksek kaliteli raster içeriğe dönüştürerek PDF\'nizden tüm yazı tipi bağımlılıklarını kaldırır. Bu, orijinal yazı tipleri kurulu olmasa bile belgenizin herhangi bir sistemde tam olarak aynı görünmesini sağlar.</p>
      <p>Araç, her sayfayı seçtiğiniz DPI\'da (150-600) işler, gömülü yazı tiplerini kaldırırken tam görsel görünümü korur. İsteğe bağlı olarak, aranabilirliği korumak için görünmez bir metin katmanı ekleyebilirsiniz.</p>
      <p>Bu, baskı hazırlığı, çapraz platform uyumluluğu ve belgeleri paylaşırken yazı tipi lisanslama sorunlarından kaçınmak için gereklidir. Tüm işlemler yerel olarak tarayıcınızda gerçekleşir.</p>
    `,
    howToUse: [
      { step: 1, title: 'PDF\'nizi Yükleyin', description: 'Yazı tiplerini kaldırmak istediğiniz PDF\'yi yükleyin.' },
      { step: 2, title: 'Kaliteyi Yapılandırın', description: 'DPI seçin (baskı için 300 önerilir, ekran için 150). Gerekirse aranabilir metni etkinleştirin.' },
      { step: 3, title: 'Dönüştür ve İndir', description: 'Dosyayı işleyin ve yazı tipi bağımsız PDF\'yi indirin.' },
    ],
    useCases: [
      { title: 'Baskı Hazırlığı', description: 'Ticari yazıcılarda yazı tipi sorunlarını ortadan kaldırmak için tüm yazı tipi bağımlılıklarını kaldırın.', icon: 'printer' },
      { title: 'Çapraz Platform Paylaşımı', description: 'Kurulu yazı tiplerinden bağımsız olarak herhangi bir cihazda aynı görünen belgeleri paylaşın.', icon: 'share-2' },
      { title: 'Yazı Tipi Lisanslama', description: 'Belgeleri dağıtırken gömülü yazı tiplerini kaldırarak lisans endişelerinden kaçının.', icon: 'shield' },
    ],
    faq: [
      { question: 'Bu nasıl çalışır?', answer: 'Araç, her sayfayı yüksek çözünürlükte (seçtiğiniz DPI) işler ve bu görüntülerden PDF\'yi yeniden oluşturur, görsel görünümü korurken tüm yazı tipi bağımlılıklarını kaldırır.' },
      { question: 'Dönüşümden sonra metni seçebilir miyim?', answer: 'Varsayılan olarak hayır. Metin görüntünün bir parçası haline gelir. Ancak, arama ve kopyalama işlevselliği için "Aranabilir metni koru"yu etkinleştirebilirsiniz.' },
      { question: 'Hangi DPI kullanmalıyım?', answer: 'Baskı kalitesi için 300 DPI önerilir. Ekran görüntüleme için 150 DPI yeterlidir ve daha küçük dosyalar üretir. En yüksek kalite için 600 DPI kullanın ancak büyük dosyalar oluşturur.' },
      { question: 'Dosya boyutu artacak mı?', answer: 'Dosya boyutu DPI ve içeriğe bağlıdır. 150 DPI genellikle daha küçük dosyalar üretir, 300 DPI boyutu artırabilir, 600 DPI boyutu önemli ölçüde artırır. Sıkıştırma otomatik olarak uygulanır.' },
      { question: 'Bu işlem tersine çevrilebilir mi?', answer: 'Hayır, yazı tipi verileri kalıcı olarak kaldırılır. Düzenlenebilir metne ihtiyacınız varsa orijinalin yedeğini tutun.' },
      { question: 'Vektör grafiklerine ne olur?', answer: 'Orijinal PDF\'deki vektör grafikleri (şekiller, çizgiler) metinle birlikte raster hale getirilecektir. Seçtiğiniz DPI\'da görsel kalite korunur.' },
    ],
  },

  'extract-tables': {
    title: 'PDF\'den Tabloları Çıkar',
    metaDescription: 'PDF belgelerinden tabloları algılayın ve çıkarın. JSON, Markdown veya CSV formatlarına aktarın.',
    keywords: ['tabloları çıkar', 'pdf tablo çıkarma', 'pdf csv\'ye', 'pdf excel\'e', 'tablo algılama'],
    description: `
      <p>PDF\'den Tabloları Çıkar, PDF belgelerinizdeki tablo verilerini algılar ve yapılandırılmış formatlara aktarır. Veri entegrasyonu için JSON, dokümantasyon için Markdown veya elektronik tablolar için CSV seçin.</p>
      <p>Araç, karmaşık belgelerde bile tablo yapılarını tanımlamak için akıllı algılama algoritmaları kullanır. Optimal sonuçlar için sayfa aralıklarını belirtin ve algılama parametrelerini ayarlayın.</p>
      <p>Tüm işlemler yerel olarak tarayıcınızda gerçekleşir, böylece belgeleriniz gizli kalır.</p>
    `,
    howToUse: [
      { step: 1, title: 'PDF\'nizi Yükleyin', description: 'Tabloları çıkarmak istediğiniz PDF\'yi yükleyin.' },
      { step: 2, title: 'Algılamayı Yapılandır', description: 'Sayfa aralığını ve minimum sütun/satır eşiklerini ayarlayın.' },
      { step: 3, title: 'Dışa Aktar ve İndir', description: 'Çıktı formatını (JSON/Markdown/CSV) seçin ve indirin.' },
    ],
    useCases: [
      { title: 'Veri Analizi', description: 'Elektronik tablolarda veya veritabanlarında analiz için tablo verilerini çıkarın.', icon: 'bar-chart' },
      { title: 'Rapor İşleme', description: 'PDF raporlarından tabloları daha fazla işleme için çekin.', icon: 'file-text' },
      { title: 'Dokümantasyon', description: 'PDF tablolarını teknik dokümantasyon için Markdown\'a dönüştürün.', icon: 'book' },
    ],
    faq: [
      { question: 'Karmaşık tabloları algılayabilir mi?', answer: 'Araç basit ızgara tablolarıyla en iyi şekilde çalışır. Karmaşık birleştirilmiş hücreler manuel ayarlama gerektirebilir.' },
      { question: 'Tablo bulunamazsa ne olur?', answer: 'Minimum sütun/satır eşiğini ayarlamayı deneyin veya PDF\'nin gerçek tablo yapıları içerip içermediğini kontrol edin.' },
      { question: 'Belirli sayfalardan çıkarabilir miyim?', answer: 'Evet, çıkarmayı belirli sayfalarla sınırlamak için bir sayfa aralığı belirtin.' },
    ],
  },

  'ocg-manager': {
    title: 'PDF Katman Yöneticisi (OCG)',
    metaDescription: 'PDF katmanlarını (İsteğe Bağlı İçerik Grupları) yönetin. PDF belgelerinizdeki katmanları görüntüleyin, değiştirin, ekleyin, silin ve yeniden adlandırın.',
    keywords: ['pdf katmanları', 'ocg yöneticisi', 'isteğe bağlı içerik grupları', 'pdf katman görünürlüğü', 'pdf katmanlarını yönet'],
    description: `
      <p>PDF Katman Yöneticisi, PDF belgelerinizdeki İsteğe Bağlı İçerik Gruplarını (OCG) görüntülemenize ve yönetmenize olanak tanır. OCG katmanları, teknik çizimlerde, haritalarda ve karmaşık belgelerde içeriği açılıp kapatılabilir katmanlara düzenlemek için kullanılır.</p>
      <p>PDF\'nizdeki tüm katmanları görüntüleyin, görünürlüklerini değiştirin, yeni katmanlar ekleyin, istenmeyenleri silin veya mevcut katmanları yeniden adlandırın. Bu araç, mimari planlar, CAD çıktıları ve baskıya hazır belgeler gibi katmanlı PDF\'lerle çalışmak için gereklidir.</p>
      <p>Tüm işlemler yerel olarak tarayıcınızda gerçekleşir, böylece belgeleriniz gizli ve güvende kalır.</p>
    `,
    howToUse: [
      { step: 1, title: 'PDF\'nizi Yükleyin', description: 'Katman içeren (OCG) bir PDF dosyası yükleyin veya katman eklemek istediğiniz bir PDF yükleyin.' },
      { step: 2, title: 'Katmanları Görüntüleyin', description: 'Araç, belgede bulunan tüm katmanları görünürlük durumlarıyla birlikte otomatik olarak listeler.' },
      { step: 3, title: 'Katmanları Yönetin', description: 'Katman görünürlüğünü değiştirin, katmanları yeniden adlandırın, yenilerini ekleyin veya istenmeyenleri silin.' },
      { step: 4, title: 'Kaydet ve İndir', description: 'Katman değişikliklerinin uygulandığı değiştirilmiş PDF\'nizi indirin.' },
    ],
    useCases: [
      { title: 'Teknik Çizimler', description: 'CAD çıktılarındaki katmanları yöneterek boyutları, açıklamaları veya farklı görünümleri gösterin/gizleyin.', icon: 'ruler' },
      { title: 'Harita Düzenleme', description: 'Özel harita baskıları için topografi, yollar ve etiketler gibi farklı harita katmanlarını değiştirin.', icon: 'map' },
      { title: 'Baskı Hazırlığı', description: 'Farklı versiyonlar için uygun katmanları açıp kapatarak katmanlı PDF\'leri baskıya hazırlayın.', icon: 'printer' },
    ],
    faq: [
      { question: 'PDF katmanları (OCG) nedir?', answer: 'İsteğe Bağlı İçerik Grupları (OCG), bir PDF\'de gösterilip gizlenebilen katmanlardır. CAD çizimlerinde, haritalarda ve karmaşık belgelerde yaygın olarak kullanılırlar.' },
      { question: 'PDF\'m neden katman göstermiyor?', answer: 'Tüm PDF\'ler katman içermez. Katmanlar tipik olarak tasarım yazılımından veya CAD uygulamalarından PDF oluşturma sırasında eklenir.' },
      { question: 'Katman değişiklikleri orijinal içeriği etkileyecek mi?', answer: 'Katman görünürlüğü değişiklikleri yalnızca görüntülenen veya yazdırılan şeyi etkiler. Gerçek içerik belgede kalır.' },
    ],
  },

  'pdf-reader': {
    title: 'PDF Okuyucu',
    metaDescription: 'Ücretsiz çevrimiçi PDF okuyucu. PDF belgelerini doğrudan tarayıcınızda görüntüleyin, gezinin, yakınlaştırın, döndürün ve yazdırın.',
    keywords: ['pdf okuyucu', 'pdf görüntüleyici', 'pdf çevrimiçi görüntüle', 'pdf oku', 'pdf tarayıcı görüntüleyici'],
    description: `
      <p>PDF Okuyucu, PDF belgelerini doğrudan tarayıcınızda okumanıza ve gezmenize olanak tanıyan tam özellikli bir PDF görüntüleyicidir. Yazılım kurulumu gerekmez - sadece PDF\'nizi yükleyin ve okumaya başlayın.</p>
      <p>Sayfalar arasında gezinin, yakınlaştırıp uzaklaştırın, görünümü döndürün ve dikkat dağıtıcı olmayan okuma için tam ekran modunu kullanın. Belgeleri ayrıca çevrimdışı erişim için yazdırabilir veya indirebilirsiniz.</p>
      <p>Tüm görüntüleme işlemleri yerel olarak tarayıcınızda gerçekleşir. Belgeleriniz hiçbir zaman sunucuya yüklenmez, böylece tam gizlilik sağlanır.</p>
    `,
    howToUse: [
      { step: 1, title: 'PDF\'nizi Açın', description: 'Okuyucuda açmak için bir PDF dosyası yüklemek için tıklayın veya sürükleyip bırakın.' },
      { step: 2, title: 'Sayfalarda Gezinin', description: 'Önceki veya sonraki sayfaya gitmek için sayfa kontrollerini kullanın veya belirli bir sayfa numarasına atlayın.' },
      { step: 3, title: 'Görünümü Ayarlayın', description: 'Rahat okuma için yakınlaştırın veya uzaklaştırın, görünümü döndürün veya tam ekran moduna girin.' },
      { step: 4, title: 'Yazdır veya İndir', description: 'Gerektiğinde belgeyi yazdırın veya çevrimdışı erişim için indirin.' },
    ],
    useCases: [
      { title: 'Belge İnceleme', description: 'Herhangi bir yazılım kurmadan hızla PDF belgelerini inceleyin.', icon: 'book-open' },
      { title: 'Mobil Okuma', description: 'Herhangi bir web tarayıcısı olan cihazda PDF belgelerini okuyun.', icon: 'smartphone' },
      { title: 'Hızlı Önizleme', description: 'PDF\'leri indirmeden veya yazdırmadan önce önizleyin.', icon: 'eye' },
    ],
    faq: [
      { question: 'Belgem güvenli mi?', answer: 'Evet, belgeniz tamamen tarayıcınızda işlenir ve hiçbir sunucuya yüklenmez.' },
      { question: 'PDF\'ye açıklama veya düzenleme yapabilir miyim?', answer: 'Bu araç yalnızca görüntüleme içindir. Düzenleme için PDF İmzala veya PDF Açıklama araçlarımızı kullanın.' },
      { question: 'Mobil cihazlarda çalışıyor mu?', answer: 'Evet, PDF Okuyucu modern bir web tarayıcısı olan tüm cihazlarda çalışır.' },
    ],
  },

  'digital-sign-pdf': {
    title: 'Dijital İmza',
    metaDescription: 'PDF belgelere X.509 dijital imzaları ekleyin. PFX, P12 veya PEM sertifikaları ile PDF\'leri imzalayın.',
    keywords: ['dijital imza pdf', 'x509 sertifikası', 'pfx imza pdf', 'p12 imza pdf', 'pem imza pdf', 'yasal imza pdf'],
    description: `
      <p>Dijital İmza, PDF belgelerinize kriptografik X.509 dijital imzalar eklemenizi sağlar. Basit çizilmiş imzaların aksine, dijital imzalar yasal geçerlilik ve belge bütünlüğü doğrulaması sağlar.</p>
      <p>Sertifika dosyanızı (PFX, P12 veya PEM formatı) yükleyin, parolayı girin ve PDF\'nizi imzalayın. Görünür imzaları özel metin, görüntü ve konumlandırma ile ekleyebilir veya yalnızca belge bütünlüğü için görünmez imzalar ekleyebilirsiniz.</p>
      <p>Tüm imzalama işlemleri yerel olarak tarayıcınızda gerçekleşir. Sertifikanız ve belgeleriniz hiçbir sunucuya yüklenmez.</p>
    `,
    howToUse: [
      { step: 1, title: 'PDF Yükleyin', description: 'Dijital olarak imzalamak istediğiniz PDF belgesini yükleyin.' },
      { step: 2, title: 'Sertifikayı Yükleyin', description: 'X.509 sertifika dosyanızı (.pfx, .p12 veya .pem) yükleyin ve parolayı girin.' },
      { step: 3, title: 'İmzayı Yapılandırın', description: 'İsteğe bağlı olarak neden, konum ve özel metin veya görüntü ile görünür imza ekleyin.' },
      { step: 4, title: 'İmzala ve İndir', description: 'Dijital imzayı uygulamak için PDF\'yi İmzala\'ya tıklayın ve imzalı belgeyi indirin.' },
    ],
    useCases: [
      { title: 'Hukuki Belgeler', description: 'Geçerli sertifika kullanarak sözleşmeleri, anlaşmaları ve hukuki belgeleri yasal olarak bağlayıcı dijital imzalarla imzalayın.', icon: 'scale' },
      { title: 'İş Onayları', description: 'Denetim izleri için faturaları, satın alma siparişlerini ve onay belgelerini dijital olarak imzalayın.', icon: 'briefcase' },
      { title: 'Belge Bütünlüğü', description: 'İmzalandıktan sonra belgelerin değiştirilmediğinden emin olun.', icon: 'shield-check' },
    ],
    faq: [
      { question: 'Hangi sertifika formatları destekleniyor?', answer: 'PFX (.pfx), PKCS#12 (.p12) ve PEM (.pem) sertifika formatları desteklenir.' },
      { question: 'İmza yasal olarak geçerli mi?', answer: 'Evet, X.509 dijital imzalar geçerli bir sertifika kullanıldığında çoğu yargı bölgesinde yasal olarak tanınır.' },
      { question: 'Görünür imza ekleyebilir miyim?', answer: 'Evet, özel metin, görüntü, konum ve stille görünür imza ekleyebilirsiniz.' },
    ],
  },

  'validate-signature': {
    title: 'İmzayı Doğrula',
    metaDescription: 'PDF belgelerindeki dijital imzaları doğrulayın. Sertifika geçerliliğini, imzalayan bilgilerini ve belge bütünlüğünü kontrol edin.',
    keywords: ['pdf imzasını doğrula', 'dijital imzayı doğrula', 'pdf sertifikasını kontrol et', 'imza doğrulama'],
    description: `
      <p>İmzayı Doğrula, PDF belgelerindeki dijital imzaları doğrulamanızı sağlar. İmzaların geçerli olup olmadığını kontrol edin, sertifika bilgilerini görüntüleyin ve belgenin imzalandıktan sonra değiştirilip değiştirilmediğini onaylayın.</p>
      <p>İmzalı bir PDF yükleyerek belgedeki tüm imzaları, geçerlilik durumlarını, imzalayan bilgilerini ve imzalama zaman damgasını görün.</p>
      <p>Tüm doğrulama işlemleri yerel olarak tarayıcınızda gerçekleşir. Belgeleriniz hiçbir sunucuya yüklenmez.</p>
    `,
    howToUse: [
      { step: 1, title: 'İmzalı PDF Yükleyin', description: 'Dijital imzalar içeren bir PDF belgesi yükleyin.' },
      { step: 2, title: 'Sonuçları Görüntüleyin', description: 'Belgede bulunan tüm imzaları geçerlilik durumlarıyla birlikte görün.' },
      { step: 3, title: 'Detayları Kontrol Edin', description: 'Sertifika bilgilerini, imzalayan detaylarını ve imzalama zaman damgasını görüntüleyin.' },
      { step: 4, title: 'Raporu Dışa Aktarın', description: 'Doğrulama sonuçlarının JSON raporunu isteğe bağlı olarak indirin.' },
    ],
    useCases: [
      { title: 'Belge Doğrulama', description: 'İmzalı belgelerin orijinal ve kurcalanmamış olduğunu doğrulayın.', icon: 'shield-check' },
      { title: 'Uyumluluk Denetimi', description: 'Uyumluluk ve denetim amaçlarıyla imza geçerliliğini kontrol edin.', icon: 'clipboard-check' },
      { title: 'Sertifika İnceleme', description: 'İmzalı belgeler için sertifika detaylarını ve son kullanma tarihlerini görüntüleyin.', icon: 'award' },
    ],
    faq: [
      { question: '"Geçerli" ne anlama geliyor?', answer: 'Geçerli imza, belgenin imzalandıktan sonra değiştirilmediği ve sertifika zincirinin sağlam olduğu anlamına gelir.' },
      { question: 'Birden fazla PDF doğrulayabilir miyim?', answer: 'Evet, birden fazla PDF yükleyebilir ve tüm imzaları toplu olarak doğrulayabilirsiniz.' },
      { question: 'Bir imza neden geçersiz olabilir?', answer: 'Belge değiştirilirse, sertifika sona ererse veya sertifika güvenilir değilse imzalar geçersiz olabilir.' },
    ],
  },
};
