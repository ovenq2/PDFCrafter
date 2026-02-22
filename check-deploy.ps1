# PDFCraft Deploy Kontrol Scripti
# Kullanim: powershell -ExecutionPolicy Bypass -File check-deploy.ps1

$webRoot = "C:\inetpub\pdfcraft"
$buildOut = "C:\apps\pdfcraft\out"
$webConfig = "$webRoot\web.config"

$errors = @()
$warnings = @()
$ok = @()

Write-Host "`n=== PDFCraft Deploy Kontrol ===" -ForegroundColor Cyan

# -----------------------------------------------
# 1. MIME TYPE KONTROL
# -----------------------------------------------
Write-Host "`n[1] MIME Type Kontrol..." -ForegroundColor Yellow

$requiredMimeTypes = @{
    ".wasm"        = "application/wasm"
    ".webmanifest" = "application/manifest+json"
    ".whl"         = "application/octet-stream"
    ".mjs"         = "application/javascript"
    ".data"        = "application/octet-stream"
    ".js"          = "application/javascript"
    ".html"        = "text/html"
}

if (Test-Path $webConfig) {
    $configContent = Get-Content -LiteralPath $webConfig -Raw
    foreach ($ext in $requiredMimeTypes.Keys) {
        if ($configContent -match [regex]::Escape($ext)) {
            $ok += "MIME OK: $ext"
        } else {
            $errors += "MIME EKSIK: $ext -> web.config'e eklenmeli"
        }
    }
} else {
    $errors += "web.config bulunamadi: $webConfig"
}

# -----------------------------------------------
# 2. KRITIK DOSYA/KLASOR KONTROL (inetpub)
# -----------------------------------------------
Write-Host "[2] Kritik Dosya/Klasor Kontrol..." -ForegroundColor Yellow

$requiredPaths = @(
    "web.config",
    "manifest.webmanifest",
    "robots.txt",
    "sitemap.xml",
    "_next",
    "pymupdf-wasm",
    "tr",
    "en"
)

foreach ($path in $requiredPaths) {
    $fullPath = Join-Path $webRoot $path
    if (Test-Path $fullPath) {
        $ok += "VAR: $path"
    } else {
        $errors += "EKSIK: $webRoot\$path"
    }
}

# -----------------------------------------------
# 3. WASM/WHL DOSYA SAYISI KONTROL
# -----------------------------------------------
Write-Host "[3] WASM / WHL Dosya Kontrol..." -ForegroundColor Yellow

$wasmFiles = @(
    "pymupdf-wasm",
    "_next\static"
)

foreach ($dir in $wasmFiles) {
    $fullDir = Join-Path $webRoot $dir
    if (Test-Path $fullDir) {
        $count = (Get-ChildItem -LiteralPath $fullDir -Recurse -File -ErrorAction SilentlyContinue).Count
        $ok += "KLASOR ($count dosya): $dir"
    }
}

# WHL dosyalari var mi?
$whlDir = Join-Path $webRoot "pymupdf-wasm"
if (Test-Path $whlDir) {
    $whlFiles = Get-ChildItem -LiteralPath $whlDir -Filter "*.whl" -ErrorAction SilentlyContinue
    if ($whlFiles.Count -gt 0) {
        $ok += "WHL dosyalari: $($whlFiles.Count) adet"
    } else {
        $errors += "WHL dosyasi yok: $whlDir icinde .whl bulunamadi"
    }
}

# -----------------------------------------------
# 4. OUT vs INETPUB KARSILASTIRMA
# -----------------------------------------------
Write-Host "[4] Out vs Inetpub Karsilastirma..." -ForegroundColor Yellow

if (Test-Path $buildOut) {
    $outFiles = (Get-ChildItem -LiteralPath $buildOut -Recurse -File -ErrorAction SilentlyContinue).Count
    $iisFiles = (Get-ChildItem -LiteralPath $webRoot -Recurse -File -ErrorAction SilentlyContinue).Count

    if ($iisFiles -lt ($outFiles * 0.9)) {
        $warnings += "UYARI: inetpub'da beklenenin cok altinda dosya var (out: $outFiles, inetpub: $iisFiles)"
    } else {
        $ok += "Dosya sayisi OK (out: $outFiles, inetpub: $iisFiles)"
    }
} else {
    $warnings += "Build out klasoru bulunamadi: $buildOut (sunucuda degil misiniz?)"
}

# -----------------------------------------------
# SONUC
# -----------------------------------------------
Write-Host "`n=== SONUC ===" -ForegroundColor Cyan

if ($ok.Count -gt 0) {
    Write-Host "`nOK ($($ok.Count)):" -ForegroundColor Green
    $ok | ForEach-Object { Write-Host "  [OK] $_" -ForegroundColor Green }
}

if ($warnings.Count -gt 0) {
    Write-Host "`nUYARI ($($warnings.Count)):" -ForegroundColor Yellow
    $warnings | ForEach-Object { Write-Host "  [!!] $_" -ForegroundColor Yellow }
}

if ($errors.Count -gt 0) {
    Write-Host "`nHATA ($($errors.Count)):" -ForegroundColor Red
    $errors | ForEach-Object { Write-Host "  [X] $_" -ForegroundColor Red }
    Write-Host "`nDeploy eksik veya yanlis!" -ForegroundColor Red
} else {
    Write-Host "`nTum kontroller gecti - deploy tamam gorunuyor." -ForegroundColor Green
}
