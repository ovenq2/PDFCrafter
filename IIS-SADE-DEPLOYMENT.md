# PDFCraft — Windows Server 2022 / IIS / Docker'sız Deployment Guide

**Senaryo:** Domain ağındaki Windows Server 2022'de, `pdf.paramtech.local` adresiyle yalnızca iç ağdan erişilebilen intranet yayını.

**Docker, WSL2 veya sanallaştırma gerekmez.**

Tüm adımlar **Windows Server 2022 üzerinde** çalıştırılır.

---

## Mimari

```
[Ofis Bilgisayarları — Domain Üyeleri]
    │ HTTPS:443
    │ pdf.paramtech.local
    ▼
[Windows Server 2022]
[IIS 10]  ← SSL + statik dosya servisi
    │
    ▼
[C:\inetpub\pdfcraft\]  ← Derlenmiş statik dosyalar (HTML, JS, CSS, WASM)
```

Sunucu yalnızca hazır dosyaları okur. Tüm PDF işlemleri kullanıcının tarayıcısında gerçekleşir; sunucuya hiçbir dosya gönderilmez.

---

## Gereksinimler

| Bileşen | Açıklama |
|---------|----------|
| Windows Server 2022 | Tüm adımlar burada yapılır |
| İnternet bağlantısı | Node.js ve IIS modülü indirmek için |
| Domain DNS erişimi | pdf.paramtech.local A kaydı eklemek için |
| RDP veya lokal erişim | Sunucuya bağlanmak için |

---

## Adım 1 — Sunucuya Bağlan ve PowerShell Hazırlığı

RDP ile sunucuya bağlan.

**PowerShell'i Yönetici Olarak Aç:**
Başlat → PowerShell → Sağ tık → **Yönetici olarak çalıştır**

```powershell
# Script çalıştırma iznini ver (bu adım atlanırsa sonraki komutlar hata verir)
Set-ExecutionPolicy RemoteSigned -Scope LocalMachine -Force

# Geçici klasör oluştur
New-Item -ItemType Directory -Path "C:\Temp" -Force
New-Item -ItemType Directory -Path "C:\apps\pdfcraft" -Force
New-Item -ItemType Directory -Path "C:\inetpub\pdfcraft" -Force
New-Item -ItemType Directory -Path "C:\certs" -Force
New-Item -ItemType Directory -Path "C:\logs" -Force
```

---

## Adım 2 — Node.js Kur

Node.js uygulamayı derlemek için gereklidir. Derleme bittikten sonra kaldırılabilir.

```powershell
# Node.js 22 LTS indirici — resmi Microsoft paket yöneticisi
Invoke-WebRequest `
  -Uri "https://nodejs.org/dist/v22.14.0/node-v22.14.0-x64.msi" `
  -OutFile "C:\Temp\nodejs.msi"

# Sessiz kurulum
Start-Process msiexec.exe `
  -ArgumentList "/i C:\Temp\nodejs.msi /quiet /norestart" `
  -Wait

# PATH'i yenile
$env:Path = [System.Environment]::GetEnvironmentVariable("Path", "Machine")

# Doğrula
node --version   # v22.x.x çıkmalı
npm --version    # 10.x.x çıkmalı
```

---

## Adım 3 — Kaynak Kodu Sunucuya Aktar

Kaynak kod şu an geliştirici bilgisayarındadır. İki yöntemden birini kullan:

### Yöntem A — GitHub'dan İndir (İnternet varsa — Önerilen)

```powershell
# ZIP olarak indir
Invoke-WebRequest `
  -Uri "https://github.com/PDFCraftTool/pdfcraft/archive/refs/heads/main.zip" `
  -OutFile "C:\Temp\pdfcraft.zip"

# Aç
Expand-Archive -Path "C:\Temp\pdfcraft.zip" -DestinationPath "C:\apps\" -Force
Rename-Item "C:\apps\pdfcraft-main" "C:\apps\pdfcraft" -ErrorAction SilentlyContinue

Write-Host "Kaynak kod hazir: C:\apps\pdfcraft"
```

### Yöntem B — Geliştirici Bilgisayarından Kopyala (İnternet yoksa)

**Geliştirici bilgisayarında** (RDP öncesinde):
```powershell
# Geliştirici bilgisayarında kaynak kodu ZIP'le
Compress-Archive `
  -Path "E:\AI\PDF\pdfcraft-main\*" `
  -DestinationPath "E:\pdfcraft-kaynak.zip" `
  -Force
```

ZIP dosyasını RDP bağlantısı üzerinden (kopyala-yapıştır veya paylaşımlı sürücü) `C:\Temp\` altına kopyala.

**Sunucuda:**
```powershell
Expand-Archive `
  -Path "C:\Temp\pdfcraft-kaynak.zip" `
  -DestinationPath "C:\apps\pdfcraft" `
  -Force
```

### Kaynak Dosyaları Kontrol Et

```powershell
@("Dockerfile", "package.json", "next.config.js", "nginx.conf") | ForEach-Object {
    $yol = "C:\apps\pdfcraft\$_"
    if (Test-Path $yol) { Write-Host "OK  : $_" -ForegroundColor Green }
    else { Write-Host "EKSIK: $_" -ForegroundColor Red }
}
```

---

## Adım 4 — Uygulamayı Derle

```powershell
cd "C:\apps\pdfcraft"

# Bağımlılıkları kur (~5-10 dakika, ilk seferde uzun sürer)
npm ci

# Uygulamayı derle (~5-10 dakika)
npm run build
```

> **Başarı belirtisi:** `C:\apps\pdfcraft\out\` klasörü oluştu ve içinde `index.html`, `_next\`, `en\` gibi klasörler var.

```powershell
# Kontrol et
Test-Path "C:\apps\pdfcraft\out\index.html"
# True dönmeli
```

---

## Adım 5 — LibreOffice WASM Dosyalarını Aç

Word/Excel → PDF dönüşümü için gerekli büyük dosyalar sıkıştırılmış gelir. Açılmazsa bu özellik çalışmaz.

```powershell
# Decompress fonksiyonu
function Expand-GzipFile($kaynak, $hedef) {
    Write-Host "Aciliyor: $([System.IO.Path]::GetFileName($kaynak))..."
    $okuma = [System.IO.File]::OpenRead($kaynak)
    $gzip  = [System.IO.Compression.GzipStream]::new(
                 $okuma, [System.IO.Compression.CompressionMode]::Decompress)
    $yazma = [System.IO.File]::OpenWrite($hedef)
    $gzip.CopyTo($yazma)
    $yazma.Close(); $gzip.Close(); $okuma.Close()
    $mb = [Math]::Round((Get-Item $hedef).Length / 1MB, 1)
    Write-Host "Tamam : $([System.IO.Path]::GetFileName($hedef)) ($mb MB)" -ForegroundColor Green
}

$wasmDir = "C:\apps\pdfcraft\out\libreoffice-wasm"

# soffice.wasm.gz (~47MB) → soffice.wasm (~147MB), 1-2 dakika sürer
Expand-GzipFile "$wasmDir\soffice.wasm.gz" "$wasmDir\soffice.wasm"

# soffice.data.gz (~29MB) → soffice.data (~100MB)
Expand-GzipFile "$wasmDir\soffice.data.gz" "$wasmDir\soffice.data"

Write-Host "WASM dosyalari hazir."
```

---

## Adım 6 — Dosyaları IIS Dizinine Kopyala

```powershell
# out/ içeriğini IIS klasörüne kopyala
Copy-Item "C:\apps\pdfcraft\out\*" "C:\inetpub\pdfcraft\" -Recurse -Force

# Kontrol
@(
    "index.html",
    "_next",
    "en",
    "libreoffice-wasm\soffice.wasm",
    "libreoffice-wasm\soffice.data",
    "workers\pdf.worker.min.mjs"
) | ForEach-Object {
    $yol = "C:\inetpub\pdfcraft\$_"
    if (Test-Path $yol) { Write-Host "OK  : $_" -ForegroundColor Green }
    else { Write-Host "EKSIK: $_" -ForegroundColor Red }
}
```

---

## Adım 7 — IIS Kur

```powershell
# IIS ve gerekli tüm bileşenler
Install-WindowsFeature -Name Web-Server          -IncludeManagementTools
Install-WindowsFeature -Name Web-Static-Content   # Statik dosya servisi
Install-WindowsFeature -Name Web-Default-Doc      # index.html desteği
Install-WindowsFeature -Name Web-Http-Errors      # Özel hata sayfaları
Install-WindowsFeature -Name Web-Http-Redirect    # HTTP yönlendirme
Install-WindowsFeature -Name Web-Stat-Compression # Statik sıkıştırma
Install-WindowsFeature -Name Web-Mgmt-Console     # IIS Manager GUI

Write-Host "IIS kurulumu tamamlandi."
```

---

## Adım 8 — URL Rewrite Modülünü Kur

IIS varsayılanında URL yeniden yazma yoktur. Bu modül **olmadan sayfalar 404 verir.**

```powershell
Invoke-WebRequest `
  -Uri "https://download.microsoft.com/download/1/2/8/128E2E22-C1B9-44A4-BE2A-5859ED1D4592/rewrite_amd64_en-US.msi" `
  -OutFile "C:\Temp\url-rewrite.msi"

Start-Process msiexec.exe `
  -ArgumentList "/i C:\Temp\url-rewrite.msi /quiet /norestart" `
  -Wait

iisreset /restart
Write-Host "URL Rewrite kuruldu."
```

---

## Adım 9 — IIS Site Oluştur

```powershell
# Mevcut varsayılan siteyi durdur (port çakışmasını önlemek için)
Stop-WebSite "Default Web Site" -ErrorAction SilentlyContinue

# Uygulama havuzu oluştur
New-WebAppPool -Name "pdfcraft" -Force
Set-ItemProperty "IIS:\AppPools\pdfcraft" managedRuntimeVersion ""
Set-ItemProperty "IIS:\AppPools\pdfcraft" startMode "AlwaysRunning"

# Site oluştur
New-Website `
  -Name "pdfcraft" `
  -PhysicalPath "C:\inetpub\pdfcraft" `
  -ApplicationPool "pdfcraft" `
  -Port 80 `
  -HostHeader "pdf.paramtech.local" `
  -Force

Start-Website "pdfcraft"
Write-Host "IIS site olusturuldu ve baslatildi."
```

---

## Adım 10 — web.config Oluştur

Bu dosya MIME tipleri, güvenlik başlıkları ve URL yönlendirmesini ayarlar. **Olmadan uygulama çalışmaz.**

```powershell
@'
<?xml version="1.0" encoding="UTF-8"?>
<configuration>
  <system.webServer>

    <!-- MIME Tipleri — .wasm tarayıcı için zorunlu -->
    <staticContent>
      <remove fileExtension=".wasm" />
      <mimeMap fileExtension=".wasm" mimeType="application/wasm" />
      <remove fileExtension=".mjs"  />
      <mimeMap fileExtension=".mjs"  mimeType="application/javascript" />
      <remove fileExtension=".data" />
      <mimeMap fileExtension=".data" mimeType="application/octet-stream" />
    </staticContent>

    <!-- URL Yönlendirme -->
    <rewrite>
      <rules>

        <!-- HTTP → HTTPS zorunlu yönlendirme -->
        <rule name="HTTPS Zorunlu" stopProcessing="true">
          <match url="(.*)" />
          <conditions>
            <add input="{HTTPS}" pattern="^OFF$" />
          </conditions>
          <action type="Redirect"
                  url="https://{HTTP_HOST}/{R:1}"
                  redirectType="Permanent" />
        </rule>

        <!-- Trailing slash ekle (Next.js uyumu) -->
        <rule name="Trailing Slash Ekle" stopProcessing="true">
          <match url="^([^.]+[^/])$" />
          <conditions>
            <add input="{REQUEST_FILENAME}" matchType="IsFile"      negate="true" />
            <add input="{REQUEST_FILENAME}" matchType="IsDirectory" negate="true" />
          </conditions>
          <action type="Redirect" url="{R:1}/" redirectType="Permanent" />
        </rule>

      </rules>
    </rewrite>

    <!-- Güvenlik Başlıkları — COEP/COOP Word/Excel dönüşümü için ZORUNLU -->
    <httpProtocol>
      <customHeaders>
        <add name="Cross-Origin-Opener-Policy"   value="same-origin" />
        <add name="Cross-Origin-Embedder-Policy" value="require-corp" />
        <add name="Cross-Origin-Resource-Policy" value="cross-origin" />
        <add name="X-Content-Type-Options"       value="nosniff" />
        <add name="X-Frame-Options"              value="SAMEORIGIN" />
        <add name="Referrer-Policy"              value="strict-origin-when-cross-origin" />
        <add name="Permissions-Policy"           value="camera=(), microphone=(), geolocation=()" />
        <add name="Strict-Transport-Security"    value="max-age=31536000; includeSubDomains" />
      </customHeaders>
    </httpProtocol>

    <!-- Varsayılan Sayfa -->
    <defaultDocument>
      <enabled>true</enabled>
      <files>
        <clear />
        <add value="index.html" />
      </files>
    </defaultDocument>

    <!-- Özel 404 Sayfası -->
    <httpErrors errorMode="Custom" existingResponse="Replace">
      <remove statusCode="404" />
      <error statusCode="404" path="/404.html" responseMode="ExecuteURL" />
    </httpErrors>

    <!-- Büyük PDF yükleme sınırı (500 MB) -->
    <security>
      <requestFiltering>
        <requestLimits maxAllowedContentLength="524288000" />
      </requestFiltering>
    </security>

    <!-- Statik Sıkıştırma -->
    <urlCompression doStaticCompression="true" doDynamicCompression="false" />

  </system.webServer>
</configuration>
'@ | Set-Content "C:\inetpub\pdfcraft\web.config" -Encoding UTF8

Write-Host "web.config olusturuldu."
```

---

## Adım 11 — DNS Kaydı Oluştur

Bu adım **Domain Controller üzerinde** yapılır.

### Sunucunun IP Adresini Öğren (Windows Server 2022'de)

```powershell
Get-NetIPAddress -AddressFamily IPv4 |
  Where-Object { $_.InterfaceAlias -notlike "*Loopback*" } |
  Select-Object IPAddress, InterfaceAlias
# Örnek: 192.168.10.50
```

### Sunucunun IP'sini Statik Yap (Windows Server 2022'de)

```powershell
# Kendi ağ bilgilerinize göre düzenleyin
New-NetIPAddress `
  -InterfaceAlias "Ethernet0" `
  -IPAddress "192.168.10.50" `
  -PrefixLength 24 `
  -DefaultGateway "192.168.10.1"

Set-DnsClientServerAddress `
  -InterfaceAlias "Ethernet0" `
  -ServerAddresses ("192.168.10.1")
```

### DNS A Kaydı Ekle (Domain Controller'da)

```powershell
# Domain Controller'da PowerShell (Yönetici olarak)
Add-DnsServerResourceRecordA `
  -Name "pdf" `
  -ZoneName "paramtech.local" `
  -IPv4Address "192.168.10.50" `
  -TimeToLive 01:00:00

# Doğrula
Resolve-DnsName "pdf.paramtech.local"
# IPAddress: 192.168.10.50 dönmeli
```

---

## Adım 12 — SSL Sertifikası

`.local` domain'ler için Let's Encrypt çalışmaz. İki seçenek var:

---

### Seçenek A — ADCS (Active Directory Certificate Services) — Önerilen

Ortamınızda Active Directory varsa en temiz çözümdür. Domain bilgisayarları sertifikayı otomatik güvenilir kabul eder.

#### ADCS Kurulmamışsa — Domain Controller'da Kur

```powershell
# Domain Controller'da (Yönetici olarak)
Install-WindowsFeature AD-Certificate -IncludeManagementTools

Install-AdcsCertificationAuthority `
  -CAType EnterpriseRootCA `
  -CACommonName "Paramtech Internal CA" `
  -KeyLength 2048 `
  -HashAlgorithmName SHA256 `
  -ValidityPeriod Years -ValidityPeriodUnits 10 `
  -Force

Start-Service certsvc
Set-Service certsvc -StartupType Automatic
Write-Host "ADCS kuruldu."
```

#### Sertifika İste — Windows Server 2022'de (IIS Manager ile)

1. **IIS Manager** aç
2. Sol panelde **sunucu adını** seç (site değil)
3. **Server Certificates** → **Create Domain Certificate...**
4. Doldur:
   - **Common name:** `pdf.paramtech.local`
   - Organization, City, Country: doldur
5. **Next** → Online CA listesinden CA'yı seç
6. **Friendly name:** `pdfcraft-ssl`
7. **Finish**

---

### Seçenek B — Self-Signed Sertifika (ADCS yoksa)

```powershell
# Windows Server 2022'de (Yönetici olarak)
$cert = New-SelfSignedCertificate `
  -DnsName "pdf.paramtech.local" `
  -CertStoreLocation "Cert:\LocalMachine\My" `
  -NotAfter (Get-Date).AddYears(5) `
  -KeyAlgorithm RSA -KeyLength 2048 -HashAlgorithm SHA256 `
  -FriendlyName "PDFCraft SSL"

Write-Host "Sertifika olusturuldu: $($cert.Thumbprint)"

# GPO ile dağıtmak için kök sertifikayı dışa aktar
Export-Certificate `
  -Cert $cert `
  -FilePath "C:\certs\pdfcraft-root.cer"
Write-Host "GPO dosyasi: C:\certs\pdfcraft-root.cer"
```

#### Self-Signed için GPO Dağıtımı (Domain Controller'da)

Domain bilgisayarlarında "Güvenli değil" uyarısı çıkmaması için:

```powershell
# Domain Controller'da
$sysvolPath = "\\paramtech.local\SYSVOL\paramtech.local\Certificates"
New-Item -ItemType Directory -Path $sysvolPath -Force

# Sertifika dosyasını sunucudan kopyala
Copy-Item "\\192.168.10.50\C$\certs\pdfcraft-root.cer" "$sysvolPath\"
```

```
Group Policy Management'ta:
  Domains → paramtech.local → sağ tık → Create a GPO → "PDFCraft SSL Root"

  GPO Edit:
  Computer Configuration
  └── Policies → Windows Settings → Security Settings
      └── Public Key Policies
          └── Trusted Root Certification Authorities
              → Import → pdfcraft-root.cer → Next → Finish
```

---

## Adım 13 — IIS'e HTTPS Bağlaması Ekle

```powershell
# Windows Server 2022'de (Yönetici olarak)

# Sertifikanın thumbprint'ini al
$thumbprint = (Get-ChildItem "Cert:\LocalMachine\My" |
  Where-Object { $_.Subject -like "*pdf.paramtech.local*" } |
  Sort-Object NotAfter -Descending |
  Select-Object -First 1).Thumbprint

Write-Host "Sertifika: $thumbprint"

# HTTPS binding ekle
New-WebBinding `
  -Name "pdfcraft" `
  -Protocol "https" `
  -Port 443 `
  -HostHeader "pdf.paramtech.local" `
  -SslFlags 1

# Sertifikayı bağlamaya ata
$binding = Get-WebBinding -Name "pdfcraft" -Protocol "https" -Port 443
$binding.AddSslCertificate($thumbprint, "My")

iisreset /restart
Write-Host "HTTPS binding tamamlandi."
```

---

## Adım 14 — Firewall Kuralları

```powershell
# HTTP — iç ağdan erişim (kendi subnet'inizi girin)
New-NetFirewallRule `
  -DisplayName "PDFCraft HTTP" `
  -Direction Inbound -Protocol TCP -LocalPort 80 `
  -Action Allow -Profile Domain `
  -RemoteAddress "192.168.10.0/24"

# HTTPS — iç ağdan erişim
New-NetFirewallRule `
  -DisplayName "PDFCraft HTTPS" `
  -Direction Inbound -Protocol TCP -LocalPort 443 `
  -Action Allow -Profile Domain `
  -RemoteAddress "192.168.10.0/24"

# Kontrol
Get-NetFirewallRule -DisplayName "PDFCraft*" |
  Select-Object DisplayName, Enabled, Action | Format-Table -AutoSize
```

---

## Adım 15 — Test

### Sunucu Üzerinden

```powershell
# HTTP test (HTTPS'e yönlendiriyor mu?)
Invoke-WebRequest -Uri "http://pdf.paramtech.local" -UseBasicParsing -MaximumRedirection 0 |
  Select-Object StatusCode
# 301 dönmeli (HTTPS'e yönlendirildi)

# HTTPS test
Invoke-WebRequest -Uri "https://pdf.paramtech.local" `
  -UseBasicParsing -SkipCertificateCheck |
  Select-Object StatusCode
# 200 dönmeli

# Güvenlik başlıklarını kontrol et
$h = (Invoke-WebRequest "https://pdf.paramtech.local" -UseBasicParsing -SkipCertificateCheck).Headers
$h["Cross-Origin-Opener-Policy"]    # same-origin çıkmalı
$h["Cross-Origin-Embedder-Policy"]  # require-corp çıkmalı

# WASM MIME tipi
(Invoke-WebRequest "https://pdf.paramtech.local/libreoffice-wasm/soffice.wasm" `
  -UseBasicParsing -SkipCertificateCheck).Headers["Content-Type"]
# application/wasm çıkmalı
```

### Domain Bilgisayarından Tarayıcıda

```
https://pdf.paramtech.local
```

- Sayfa açılıyor mu? → ✓
- Sertifika uyarısı yok mu? → ✓ (GPO uygulandıysa)

### Word/Excel → PDF Dönüşüm Testi

1. Herhangi bir `.docx` veya `.xlsx` dosyasını sürükle-bırak
2. Dönüşüm başlıyor mu? → ✓ (LibreOffice WASM çalışıyor)

Çalışmıyorsa F12 → Console → `typeof SharedArrayBuffer` yaz → `"function"` çıkmalı.

---

## Adım 16 — Güncelleme (Yeni Sürüm)

Yeni sürüm yayınlandığında **Windows Server 2022 üzerinde**:

```powershell
cd "C:\apps\pdfcraft"

# Kaynak kodu güncelle
# Yöntem A — GitHub'dan:
Invoke-WebRequest `
  -Uri "https://github.com/PDFCraftTool/pdfcraft/archive/refs/heads/main.zip" `
  -OutFile "C:\Temp\pdfcraft-yeni.zip"
Remove-Item "C:\apps\pdfcraft" -Recurse -Force
Expand-Archive "C:\Temp\pdfcraft-yeni.zip" -DestinationPath "C:\apps\" -Force
Rename-Item "C:\apps\pdfcraft-main" "C:\apps\pdfcraft"
cd "C:\apps\pdfcraft"

# Derle
npm ci
npm run build

# WASM aç
function Expand-GzipFile($kaynak, $hedef) {
    $okuma = [System.IO.File]::OpenRead($kaynak)
    $gzip  = [System.IO.Compression.GzipStream]::new($okuma, [System.IO.Compression.CompressionMode]::Decompress)
    $yazma = [System.IO.File]::OpenWrite($hedef)
    $gzip.CopyTo($yazma); $yazma.Close(); $gzip.Close(); $okuma.Close()
}
$wasmDir = "C:\apps\pdfcraft\out\libreoffice-wasm"
Expand-GzipFile "$wasmDir\soffice.wasm.gz" "$wasmDir\soffice.wasm"
Expand-GzipFile "$wasmDir\soffice.data.gz" "$wasmDir\soffice.data"

# web.config'i yedekle
$wc = Get-Content "C:\inetpub\pdfcraft\web.config"

# IIS klasörünü güncelle
Remove-Item "C:\inetpub\pdfcraft\*" -Recurse -Force
Copy-Item "C:\apps\pdfcraft\out\*" "C:\inetpub\pdfcraft\" -Recurse -Force

# web.config'i geri yaz (derleme üzerine yazmış olabilir)
$wc | Set-Content "C:\inetpub\pdfcraft\web.config" -Encoding UTF8

iisreset /restart
Write-Host "Guncelleme tamamlandi."

# Test
Invoke-WebRequest "https://pdf.paramtech.local" -UseBasicParsing -SkipCertificateCheck |
  Select-Object StatusCode
```

---

## Sorun Giderme

### 404 — Sayfa Bulunamadı

```powershell
# Dosyalar doğru yerde mi?
Test-Path "C:\inetpub\pdfcraft\index.html"

# URL Rewrite modülü kurulu mu?
Get-WebGlobalModule | Where-Object { $_.Name -like "*rewrite*" }
# Boş dönerse Adım 8'i tekrarla
```

### 500 — Internal Server Error

```powershell
# IIS loglarında hata ara
Get-ChildItem "C:\inetpub\logs\LogFiles" -Recurse -Filter "*.log" |
  Sort-Object LastWriteTime -Descending |
  Select-Object -First 1 |
  Get-Content -Tail 30 |
  Where-Object { $_ -like "*500*" }
```

### Sertifika Uyarısı / HTTPS Çalışmıyor

```powershell
# Sertifika mevcut mu?
Get-ChildItem "Cert:\LocalMachine\My" |
  Where-Object { $_.Subject -like "*pdf.paramtech*" } |
  Select-Object Subject, NotAfter

# Binding doğru mu?
Get-WebBinding -Name "pdfcraft" | Format-Table -AutoSize
```

### Word/Excel → PDF Çalışmıyor

```powershell
# COEP/COOP başlıkları var mı?
$r = Invoke-WebRequest "https://pdf.paramtech.local" -UseBasicParsing -SkipCertificateCheck
$r.Headers["Cross-Origin-Opener-Policy"]   # same-origin olmalı
$r.Headers["Cross-Origin-Embedder-Policy"] # require-corp olmalı
```

F12 → Console → aşağıdaki hataları kontrol et:
- `SharedArrayBuffer is not defined` → COEP/COOP header eksik → web.config'i kontrol et
- `soffice.wasm: 404` → Adım 5'i tekrarla (WASM decompress)
- `Content-Type: application/octet-stream` → MIME tipi yanlış → web.config staticContent bölümünü kontrol et

### DNS Çözümlenemiyor

```powershell
# Sunucuda test
Resolve-DnsName "pdf.paramtech.local"

# Tek bir domain bilgisayarında geçici çözüm (hosts dosyası)
Add-Content "C:\Windows\System32\drivers\etc\hosts" "192.168.10.50 pdf.paramtech.local"
```

---

## Hızlı Kontrol Listesi

```
SUNUCU HAZIRLIĞI
[ ] PowerShell Execution Policy ayarlandı
[ ] Node.js 22 kuruldu (node --version → v22.x.x)

KAYNAK KOD VE DERLEME
[ ] Kaynak kod C:\apps\pdfcraft\ altına aktarıldı
[ ] npm ci tamamlandı
[ ] npm run build tamamlandı (out\ oluştu)
[ ] soffice.wasm decompress edildi (~147 MB)
[ ] soffice.data decompress edildi (~100 MB)
[ ] Dosyalar C:\inetpub\pdfcraft\ altına kopyalandı

IIS KURULUMU
[ ] IIS kuruldu (Install-WindowsFeature)
[ ] URL Rewrite modülü kuruldu
[ ] "pdfcraft" app pool oluşturuldu
[ ] "pdfcraft" site oluşturuldu (port 80 + 443)
[ ] web.config oluşturuldu (MIME + COEP/COOP)

AĞ VE GÜVENLİK
[ ] Sunucu IP'si statik yapıldı
[ ] DNS A kaydı: pdf → sunucu IP'si
[ ] SSL sertifikası oluşturuldu
[ ] IIS'e HTTPS binding eklendi
[ ] GPO ile sertifika dağıtıldı (self-signed kullanılıyorsa)
[ ] Firewall kuralları eklendi

TESTLER
[ ] https://pdf.paramtech.local → 200 OK
[ ] Sertifika uyarısı yok
[ ] Word/Excel → PDF dönüşümü çalışıyor ✓
```

---

*PDFCraft v0.1.0 | Windows Server 2022 | IIS | Docker'sız*
*pdf.paramtech.local | Kaynak: https://github.com/PDFCraftTool/pdfcraft*
