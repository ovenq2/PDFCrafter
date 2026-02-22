# PDFCraft — Windows Server 2022 / VMware / İç Ağ Deployment Guide

**Senaryo:** VMware üzerindeki Windows Server 2022 VM'de, `pdf.paramtech.local` adresiyle sadece domain ağından erişilebilen intranet yayını.

> **İnternet bağlantısı gerekmez.** Uygulama tamamen tarayıcı tabanlıdır; tüm PDF işlemleri istemci tarafında gerçekleşir. Sunucu yalnızca statik dosyaları servis eder.

---

## İçindekiler

1. [Mimari ve Genel Bakış](#1-mimari-ve-genel-bakış)
2. [VMware VM Hazırlığı (Nested Virtualization)](#2-vmware-vm-hazırlığı-nested-virtualization)
3. [Windows Server 2022 Hazırlığı](#3-windows-server-2022-hazırlığı)
4. [WSL 2 Kurulumu (Hyper-V Gerekmez)](#4-wsl-2-kurulumu-hyper-v-gerekmez)
5. [Docker Desktop Kurulumu](#5-docker-desktop-kurulumu)
6. [Kaynak Kodu Sunucuya Aktarma](#6-kaynak-kodu-sunucuya-aktarma)
7. [Docker Image Build](#7-docker-image-build)
8. [Uygulamayı Çalıştırma](#8-uygulamayı-çalıştırma)
9. [IIS Kurulumu ve Reverse Proxy](#9-iis-kurulumu-ve-reverse-proxy)
10. [DNS Kaydı Oluşturma (pdf.paramtech.local)](#10-dns-kaydı-oluşturma-pdfparamtechlocal)
11. [SSL Sertifikası — İç Ağ İçin](#11-ssl-sertifikası--iç-ağ-için)
    - 11A. Active Directory Certificate Services (ADCS) — Önerilen
    - 11B. Self-Signed Sertifika (ADCS Yoksa)
12. [Sertifikayı Domain Bilgisayarlarına Dağıtma (GPO)](#12-sertifikayı-domain-bilgisayarlarına-dağıtma-gpo)
13. [IIS HTTPS Binding ve web.config](#13-iis-https-binding-ve-webconfig)
14. [Windows Firewall — Sadece İç Ağ](#14-windows-firewall--sadece-iç-ağ)
15. [Servis Olarak Otomatik Başlatma](#15-servis-olarak-otomatik-başlatma)
16. [Güncelleme (Yeni Sürüm Deploy)](#16-güncelleme-yeni-sürüm-deploy)
17. [İzleme ve Log Yönetimi](#17-izleme-ve-log-yönetimi)
18. [Sorun Giderme](#18-sorun-giderme)

---

## 1. Mimari ve Genel Bakış

```
[Ofis Bilgisayarları — Domain Üyeleri]
    │ HTTPS:443
    │ pdf.paramtech.local
    ▼
[VMware VM — Windows Server 2022]
[IIS 10 + ARR]       ← SSL termination (iç CA sertifikası), Reverse Proxy
    │ HTTP:8080 (localhost — dışa kapalı)
    ▼
[Docker Container: pdfcraft]
[Nginx 1.25]         ← Statik dosya sunucu, sıkıştırma, önbellekleme
    │
    ▼
[Next.js Static Export]
[PDF araçları — tamamen tarayıcıda çalışır, sunucuya dosya gönderilmez]
```

**Neden IIS + Docker?**
- Docker/Nginx statik dosya servisi için optimize edilmiştir
- IIS SSL termination ve erişim kontrolü için kullanılır
- Kurumsal ortamlarda IIS yönetimi daha tanıdıktır

**`.local` domain ve SSL:** Let's Encrypt `.local` TLD'yi desteklemez. İç ağ için iki seçenek vardır: Active Directory Certificate Services (ADCS) ile iç CA, veya self-signed sertifika + GPO dağıtımı.

---

## 2. VMware VM Hazırlığı (Nested Virtualization)

Docker, WSL 2 backend kullandığında sanallaştırma desteği gerektirir. VMware VM içinde bu özelliği açmanız gerekir.

> ⚠️ Bu adım **VMware Host**'ta (fiziksel sunucuda), VM kapalıyken yapılır.

### 2.1 VMware Workstation / ESXi'de Nested Virtualization Açma

**VMware Workstation / Fusion:**
1. VM'yi **kapatın** (Suspend değil, Power Off)
2. VM'yi sağ tıklayın → **Settings** → **Processors**
3. **"Virtualize Intel VT-x/EPT or AMD-V/RVI"** seçeneğini işaretleyin
4. **"Virtualize IOMMU (IO memory management unit)"** seçeneğini işaretleyin
5. Kaydedin

**VMware ESXi (vSphere):**
1. VM'yi kapatın
2. vSphere Client → VM → **Edit Settings** → **CPU**
3. **Hardware virtualization** → **"Expose hardware assisted virtualization to the guest OS"** işaretleyin
4. Kaydedin

**VMX dosyasından manuel (Workstation):**
```
vhv.enable = "TRUE"
vpmc.enable = "TRUE"
```

### 2.2 Doğrulama (VM başlatıldıktan sonra)

```powershell
# VM içinde PowerShell (Yönetici olarak)
# Sanallaştırma desteği kontrol
(Get-ComputerInfo).HyperVisorPresent
# True dönmeli

# İşlemci sanallaştırma desteği
[System.Environment]::GetEnvironmentVariable("PROCESSOR_ARCHITECTURE")
```

---

## 3. Windows Server 2022 Hazırlığı

Tüm adımlar VM içinde, **PowerShell (Yönetici olarak)** çalıştırılır.

### 3.1 Sistemi Güncelleme

```powershell
# Windows Update — kritik güvenlik yamalarını yükleyin
Install-Module PSWindowsUpdate -Force -Confirm:$false
Import-Module PSWindowsUpdate
Install-WindowsUpdate -AcceptAll -AutoReboot
```

### 3.2 Gerekli Windows Özelliklerini Açma

```powershell
# IIS
Install-WindowsFeature -Name Web-Server -IncludeManagementTools
Install-WindowsFeature -Name Web-Asp-Net45

# IIS Management Console (GUI)
Install-WindowsFeature -Name Web-Mgmt-Console

# Containers özelliği (Docker için)
Install-WindowsFeature -Name Containers

# NOT: Hyper-V kurmanıza GEREK YOK.
# Docker, WSL 2 üzerinden çalışacak.
```

> **Neden Hyper-V yok?** VMware VM içinde Hyper-V etkinleştirmek mümkün değildir (nested Hyper-V), ancak WSL 2 ayrı bir hypervisor katmanı kullanır ve VMware'in nested virtualization özelliğiyle çalışabilir.

### 3.3 Yeniden Başlatma

```powershell
Restart-Computer -Force
```

---

## 4. WSL 2 Kurulumu (Hyper-V Gerekmez)

### 4.1 WSL 2 Kurulumu

```powershell
# PowerShell (Yönetici olarak)
wsl --install --no-distribution
# Bu komut WSL 2 çekirdekini kurar, dağıtım yüklemez

# Kernel güncellemesi (gerekirse)
wsl --update

# WSL 2'nin varsayılan sürüm olduğunu doğrulayın
wsl --set-default-version 2
```

### 4.2 Yeniden Başlatma

```powershell
Restart-Computer -Force
```

### 4.3 WSL 2 Doğrulama

```powershell
wsl --version
# WSL version: 2.x.x.x
# Kernel version: 5.x.x
```

---

## 5. Docker Desktop Kurulumu

> **Not:** Docker Desktop, VMware VM'lerde lisans gerektirir (ücretsiz değil, ticari kullanım için Docker Business/Pro gerekir). Lisans sorunu yaşamamak için **Docker Engine** (Mirantis Container Runtime) kullanabilirsiniz. Her iki yöntem de aşağıda açıklanmıştır.

### Yöntem A — Docker Desktop (Daha kolay yönetim)

```powershell
# Installer'ı indirin (internet bağlantısı gerekir — ya da başka makineden kopyalayın)
Invoke-WebRequest `
  -Uri "https://desktop.docker.com/win/main/amd64/Docker%20Desktop%20Installer.exe" `
  -OutFile "C:\Temp\DockerDesktopInstaller.exe"

# Sessiz kurulum — WSL 2 backend, Hyper-V kullanma
Start-Process "C:\Temp\DockerDesktopInstaller.exe" `
  -ArgumentList "install --quiet --accept-license --backend=wsl-2" `
  -Wait
```

Kurulum sonrası:
1. Docker Desktop'ı açın
2. **Settings** → **General** → "Use WSL 2 based engine" seçili olsun
3. **Settings** → **Resources** → **Memory:** en az 4 GB atayın
4. Apply & Restart

### Yöntem B — Mirantis Container Runtime (Lisans gerektirmez)

```powershell
# NuGet provider kur
Install-PackageProvider -Name NuGet -Force

# DockerMsftProvider modülünü kur
Install-Module DockerMsftProvider -Repository PSGallery -Force

# Docker Engine kur
Install-Package Docker -ProviderName DockerMsftProvider -Force

# Servisi başlat
Start-Service docker
Set-Service -Name docker -StartupType Automatic
```

> Bu yöntemde Docker Desktop GUI olmaz ama `docker` komutları aynı şekilde çalışır.

### 5.1 Docker Doğrulama

```powershell
docker --version
# Docker version 27.x.x, build ...

docker info
# Contexts: default, desktop-linux ...

# Test container'ı çalıştırın
docker run --rm hello-world
# "Hello from Docker!" görülmeli
```

---

## 6. Kaynak Kodu Sunucuya Aktarma

İki yöntem var: repo'dan ZIP indirme veya dosyaları kopyalama.

### 6.1 Çalışma Dizini Oluşturma

```powershell
New-Item -ItemType Directory -Path "C:\apps\pdfcraft" -Force
cd C:\apps\pdfcraft
```

### Yöntem A — GitHub'dan ZIP (Önerilen — kurulum sırasında tek seferlik internet gerekir)

```powershell
# GitHub'dan ZIP indir
Invoke-WebRequest `
  -Uri "https://github.com/PDFCraftTool/pdfcraft/archive/refs/heads/main.zip" `
  -OutFile "C:\Temp\pdfcraft.zip"

# Aç
Expand-Archive -Path "C:\Temp\pdfcraft.zip" -DestinationPath "C:\apps\" -Force

# Klasörü yeniden adlandır
Move-Item "C:\apps\pdfcraft-main" "C:\apps\pdfcraft"
cd C:\apps\pdfcraft
```

### Yöntem B — Yerel Makineden Kopyalama (İnternet yoksa)

Kaynak: `E:\AI\PDF\pdfcraft-main`

```powershell
# Yerel makinede (ZIP oluştur):
Compress-Archive `
  -Path "E:\AI\PDF\pdfcraft-main\*" `
  -DestinationPath "E:\pdfcraft-deploy.zip"
```

ZIP'i VM'e kopyalayın (RDP, paylaşım klasörü veya VMware Shared Folders ile).

```powershell
# VM'de:
Expand-Archive -Path "C:\Temp\pdfcraft-deploy.zip" -DestinationPath "C:\apps\pdfcraft" -Force
cd C:\apps\pdfcraft
```

### 6.2 Dosya Bütünlüğü Kontrolü

```powershell
cd C:\apps\pdfcraft

# Kritik dosyalar
@("Dockerfile", "nginx.conf", "security-headers.conf", "package.json", "next.config.js") | ForEach-Object {
    if (Test-Path $_) { Write-Host "OK: $_" -ForegroundColor Green }
    else { Write-Host "EKSIK: $_" -ForegroundColor Red }
}
```

---

## 7. Docker Image Build

### 7.1 Build

```powershell
cd C:\apps\pdfcraft

# İlk build: ~15-25 dakika (Node.js bağımlılıkları + Next.js derleme)
# Sonraki buildler: ~3-5 dakika (Docker layer cache)
docker build -t pdfcraft:latest .
```

Build aşamaları:
| Aşama | Açıklama | Süre (tahmini) |
|---|---|---|
| Stage 1: npm ci | Node.js paket kurulumu | 5-10 dk |
| Stage 1: npm run build | Next.js static export | 5-10 dk |
| Stage 2: Nginx | Statik dosyaları kopyala | <1 dk |

### 7.2 Build Başarı Kontrolü

```powershell
docker images | findstr pdfcraft
# pdfcraft   latest   abc123def456   2 minutes ago   ~80MB

# İmaj boyutu ~50-100 MB arasında olmalı
```

### 7.3 Build Hatası — Bellek Yetersizliği

```powershell
# Docker Desktop → Settings → Resources → Memory: 4096 MB yapın
# veya:
docker build --memory=4g -t pdfcraft:latest .
```

---

## 8. Uygulamayı Çalıştırma

### 8.1 Container Başlatma

```powershell
docker run -d `
  --name pdfcraft `
  --restart unless-stopped `
  -p 127.0.0.1:8080:80 `
  pdfcraft:latest
```

> **Önemli:** `-p 127.0.0.1:8080:80` yazımı, portu **sadece localhost'a** bağlar. `0.0.0.0:8080:80` (tüm arayüzler) kullanmayın — 8080'i dışarıya kapatın, yalnızca IIS erişsin.

### 8.2 Container Durumu Kontrolü

```powershell
docker ps
# CONTAINER ID   IMAGE             COMMAND                  CREATED        STATUS        PORTS
# abc123def456   pdfcraft:latest   "/docker-entrypoint.…"   1 minute ago   Up 1 minute   127.0.0.1:8080->80/tcp

docker logs pdfcraft
# nginx: the configuration file /etc/nginx/nginx.conf syntax is ok
# nginx: configuration file /etc/nginx/nginx.conf test is successful
```

### 8.3 Hızlı Erişim Testi (Sunucu Üzerinden)

```powershell
Invoke-WebRequest -Uri "http://127.0.0.1:8080" -UseBasicParsing | Select-Object StatusCode
# StatusCode: 200
```

---

## 9. IIS Kurulumu ve Reverse Proxy

### 9.1 ARR (Application Request Routing) Modülünü Yükleme

ARR ve URL Rewrite modülleri IIS'e kurulmalıdır.

```powershell
# İndirme dizini
New-Item -ItemType Directory -Path "C:\Temp\iis-modules" -Force
cd C:\Temp\iis-modules

# 1. URL Rewrite 2.1
Invoke-WebRequest `
  -Uri "https://download.microsoft.com/download/1/2/8/128E2E22-C1B9-44A4-BE2A-5859ED1D4592/rewrite_amd64_en-US.msi" `
  -OutFile "url-rewrite.msi"
Start-Process msiexec.exe -ArgumentList "/i url-rewrite.msi /quiet /norestart" -Wait

# 2. ARR 3.0
Invoke-WebRequest `
  -Uri "https://download.microsoft.com/download/E/9/8/E9849D6A-020E-47E4-9FD0-A023E99B54EB/requestRouter_amd64.msi" `
  -OutFile "arr.msi"
Start-Process msiexec.exe -ArgumentList "/i arr.msi /quiet /norestart" -Wait

Write-Host "Modüller kuruldu. IIS'i yeniden başlatın."
iisreset /restart
```

### 9.2 ARR Proxy Özelliğini Etkinleştirme

```powershell
# PowerShell üzerinden ARR proxy'yi etkinleştir
Add-WebConfigurationProperty `
  -PSPath "MACHINE/WEBROOT/APPHOST" `
  -Filter "system.webServer/proxy" `
  -Name "enabled" `
  -Value "True"
```

Veya IIS Manager üzerinden:
1. **IIS Manager** → Sol panelde sunucu adını seçin (site değil)
2. **Application Request Routing Cache** → **Server Proxy Settings**
3. **Enable proxy** kutusunu işaretleyin → **Apply**

### 9.3 IIS Site Dizini ve web.config Oluşturma

```powershell
# Site için boş dizin
New-Item -ItemType Directory -Path "C:\inetpub\pdfcraft" -Force
```

`C:\inetpub\pdfcraft\web.config` oluşturun:

```xml
<?xml version="1.0" encoding="UTF-8"?>
<configuration>
    <system.webServer>

        <!-- ================================================
             Reverse Proxy Kuralları
             ================================================ -->
        <rewrite>
            <rules>

                <!-- HTTP → HTTPS Yönlendirmesi -->
                <rule name="HTTP to HTTPS Redirect" stopProcessing="true">
                    <match url="(.*)" />
                    <conditions>
                        <add input="{HTTPS}" pattern="^OFF$" />
                    </conditions>
                    <action type="Redirect"
                            url="https://{HTTP_HOST}/{R:1}"
                            redirectType="Permanent" />
                </rule>

                <!-- Docker/Nginx'e Reverse Proxy -->
                <rule name="ReverseProxy-PDFCraft" stopProcessing="true">
                    <match url="(.*)" />
                    <action type="Rewrite" url="http://127.0.0.1:8080/{R:1}" />
                </rule>

            </rules>
        </rewrite>

        <!-- ================================================
             Güvenlik Başlıkları
             LibreOffice WASM için COEP/COOP zorunludur!
             ================================================ -->
        <httpProtocol>
            <customHeaders>
                <!-- LibreOffice WASM (SharedArrayBuffer) için ZORunlu -->
                <add name="Cross-Origin-Opener-Policy"   value="same-origin" />
                <add name="Cross-Origin-Embedder-Policy" value="require-corp" />
                <add name="Cross-Origin-Resource-Policy" value="cross-origin" />
                <!-- Genel güvenlik -->
                <add name="X-Content-Type-Options"       value="nosniff" />
                <add name="X-Frame-Options"              value="SAMEORIGIN" />
                <add name="X-XSS-Protection"             value="1; mode=block" />
                <add name="Referrer-Policy"              value="strict-origin-when-cross-origin" />
            </customHeaders>
        </httpProtocol>

        <!-- ================================================
             Yükleme Boyutu Sınırı (PDF dosyaları için)
             500 MB = 524288000 byte
             ================================================ -->
        <security>
            <requestFiltering>
                <requestLimits maxAllowedContentLength="524288000" />
            </requestFiltering>
        </security>

    </system.webServer>
</configuration>
```

---

## 10. DNS Kaydı Oluşturma (pdf.paramtech.local)

Bu adım **Active Directory DNS Sunucusunda** yapılır (genellikle Domain Controller).

### 10.1 DNS Manager ile (GUI)

1. Domain Controller'da **DNS Manager** açın
2. Sol panelde: **Forward Lookup Zones** → **paramtech.local**
3. Sağ tıklayın → **New Host (A or AAAA)...**
4. Doldurun:
   - **Name:** `pdf`
   - **IP Address:** VM'nin iç IP adresi (örn. `192.168.10.50`)
   - "Create associated pointer (PTR) record" — isteğe bağlı
5. **Add Host** → **Done**

### 10.2 PowerShell ile (Domain Controller'da)

```powershell
# Domain Controller'da PowerShell (Yönetici olarak)

# VM'nin IP adresi — kendi ortamınıza göre değiştirin
$vmIP = "192.168.10.50"
$zone = "paramtech.local"
$hostname = "pdf"

# A kaydını oluştur
Add-DnsServerResourceRecordA `
  -Name $hostname `
  -ZoneName $zone `
  -IPv4Address $vmIP `
  -TimeToLive 01:00:00

# Doğrulama
Resolve-DnsName "pdf.paramtech.local"
# Name         Type  TTL   Section    IPAddress
# ----         ----  ---   -------    ---------
# pdf.para...  A     3600  Answer     192.168.10.50
```

### 10.3 VM'nin IP Adresini Sabitleme

DNS kaydının geçerliliğini korumak için VM'nin IP'si statik olmalıdır:

```powershell
# VM üzerinde PowerShell (Yönetici olarak)

# Mevcut ağ adaptörünü bulun
Get-NetAdapter | Where-Object { $_.Status -eq "Up" }

# Statik IP atayın (kendi ağınıza göre düzenleyin)
New-NetIPAddress `
  -InterfaceAlias "Ethernet0" `
  -IPAddress "192.168.10.50" `
  -PrefixLength 24 `
  -DefaultGateway "192.168.10.1"

# DNS sunucusu olarak DC'yi gösterin
Set-DnsClientServerAddress `
  -InterfaceAlias "Ethernet0" `
  -ServerAddresses ("192.168.10.1", "192.168.10.2")
```

---

## 11. SSL Sertifikası — İç Ağ İçin

> **Önemli:** `.local` TLD için **Let's Encrypt çalışmaz** (internet doğrulaması gerektirir, `.local` domain doğrulaması yapılamaz). İki seçenek vardır:

---

### 11A. Active Directory Certificate Services (ADCS) — Önerilen

ADCS, ortamınızda zaten AD varsa en temiz çözümdür. Oluşturulan sertifikalar domain üyelerine otomatik olarak güvenilir hale getirilebilir.

#### Adım 1: ADCS Rolünü Kurma (DC üzerinde veya ayrı sunucuda)

```powershell
# Domain Controller veya üye sunucuda (Yönetici olarak)
Install-WindowsFeature AD-Certificate -IncludeManagementTools

# Sertifikasyon yetkilisi yapılandırması
Install-AdcsCertificationAuthority `
  -CAType EnterpriseRootCA `
  -CACommonName "Paramtech Internal CA" `
  -KeyLength 2048 `
  -HashAlgorithmName SHA256 `
  -ValidityPeriod Years `
  -ValidityPeriodUnits 10 `
  -Force

# Hizmetleri başlat
Start-Service certsvc
Set-Service certsvc -StartupType Automatic

Write-Host "ADCS kurulumu tamamlandı."
```

> ⚠️ ADCS zaten kuruluysa bu adımı atlayın. `certlm.msc` → **Certification Authority** ile mevcut CA'yı kontrol edin.

#### Adım 2: Web Sunucusu Sertifika Şablonu Kontrolü

```powershell
# Mevcut şablonları listele
certutil -CATemplates
# "WebServer" şablonu listede görünmeli
```

#### Adım 3: pdf.paramtech.local İçin Sertifika İstemek

**Yöntem A — IIS Manager üzerinden (Kolay):**

1. VM'de **IIS Manager** açın
2. Sol panelde sunucu adını seçin
3. **Server Certificates** → **Create Domain Certificate...**
4. Doldurun:
   - **Common name:** `pdf.paramtech.local`
   - **Organization:** Paramtech
   - **Organizational unit:** IT
   - **City/locality, State, Country:** doldurun
5. **Next** → **Online Certification Authority** seçin → CA sunucunuzu seçin
6. **Friendly name:** `pdfcraft-ssl`
7. **Finish**

**Yöntem B — PowerShell (Daha kontrollü):**

```powershell
# VM'de PowerShell (Yönetici olarak)

# Sertifika isteği oluştur ve CA'ya gönder
$cert = Get-Certificate `
  -Template "WebServer" `
  -SubjectName "CN=pdf.paramtech.local" `
  -DnsName "pdf.paramtech.local" `
  -CertStoreLocation "Cert:\LocalMachine\My"

# Sertifikanın parmak izini not alın
$cert.Certificate.Thumbprint
# ör: A1B2C3D4E5F6...
```

#### Adım 4: Sertifikayı PFX Olarak Dışa Aktarma (Yedek için)

```powershell
# VM'de
$thumbprint = "A1B2C3D4E5F6..."  # Kendi parmak izinizi girin
$pfxPassword = ConvertTo-SecureString -String "GucluBirSifre123!" -Force -AsPlainText

Export-PfxCertificate `
  -Cert "Cert:\LocalMachine\My\$thumbprint" `
  -FilePath "C:\certs\pdfcraft-ssl.pfx" `
  -Password $pfxPassword

Write-Host "PFX dışa aktarıldı: C:\certs\pdfcraft-ssl.pfx"
# Bu dosyayı güvenli yerde saklayın!
```

---

### 11B. Self-Signed Sertifika (ADCS Yoksa)

ADCS kurulu değilse self-signed sertifika oluşturabilirsiniz. Bu durumda sertifikayı GPO ile dağıtmanız **zorunludur** (bkz. Bölüm 12).

#### Adım 1: Self-Signed Sertifika Oluşturma

```powershell
# VM'de PowerShell (Yönetici olarak)

# Sertifika deposu dizini
New-Item -ItemType Directory -Path "C:\certs" -Force

# 5 yıl geçerli self-signed sertifika oluştur
$cert = New-SelfSignedCertificate `
  -DnsName "pdf.paramtech.local" `
  -CertStoreLocation "Cert:\LocalMachine\My" `
  -NotAfter (Get-Date).AddYears(5) `
  -KeyAlgorithm RSA `
  -KeyLength 2048 `
  -HashAlgorithm SHA256 `
  -KeyUsage DigitalSignature, KeyEncipherment `
  -FriendlyName "PDFCraft SSL - pdf.paramtech.local" `
  -TextExtension @("2.5.29.37={text}1.3.6.1.5.5.7.3.1")
  # 1.3.6.1.5.5.7.3.1 = TLS Web Server Authentication

Write-Host "Sertifika oluşturuldu. Thumbprint: $($cert.Thumbprint)"
$cert.Thumbprint | Out-File "C:\certs\thumbprint.txt"
```

#### Adım 2: Kök Sertifikayı Dışa Aktarma (GPO dağıtımı için)

```powershell
# Kök (root) sertifikayı DER formatında dışa aktar — GPO'ya yüklenecek
Export-Certificate `
  -Cert "Cert:\LocalMachine\My\$($cert.Thumbprint)" `
  -FilePath "C:\certs\pdfcraft-root-ca.cer" `
  -Type CERT

# PFX olarak da dışa aktar (IIS binding için)
$pfxPassword = ConvertTo-SecureString -String "GucluBirSifre123!" -Force -AsPlainText
Export-PfxCertificate `
  -Cert "Cert:\LocalMachine\My\$($cert.Thumbprint)" `
  -FilePath "C:\certs\pdfcraft-ssl.pfx" `
  -Password $pfxPassword

Write-Host "Dosyalar hazır:"
Write-Host "  GPO dağıtımı için: C:\certs\pdfcraft-root-ca.cer"
Write-Host "  IIS binding için:  C:\certs\pdfcraft-ssl.pfx"
```

---

## 12. Sertifikayı Domain Bilgisayarlarına Dağıtma (GPO)

Domain bilgisayarlarında tarayıcı **"Bağlantı güvenli değil"** uyarısı vermemesi için kök sertifikanın **Trusted Root Certification Authorities** deposuna eklenmesi gerekir. Bu GPO ile otomatik yapılır.

### 12A. ADCS Kullanıyorsanız — Otomatik Dağıtım

ADCS Enterprise Root CA sertifikası domain'e otomatik olarak güvenilen CA olarak eklenir. **Ek bir işlem gerekmez.** Domain üyesi bilgisayarlar oturum açtıklarında sertifikayı alırlar.

Doğrulama (herhangi bir domain bilgisayarında):
```powershell
# Domain bilgisayarında
Get-ChildItem "Cert:\LocalMachine\Root" | Where-Object { $_.Subject -like "*Paramtech*" }
# "Paramtech Internal CA" listede görünmeli
```

### 12B. Self-Signed Sertifika İçin GPO Dağıtımı

#### Adım 1: Sertifika Dosyasını SYSVOL'e Kopyalama

```powershell
# Domain Controller'da PowerShell (Yönetici olarak)

# SYSVOL paylaşımı üzerinden erişilebilir bir konuma kopyalayın
$domain = "paramtech.local"
$sysvolPath = "\\$domain\SYSVOL\$domain\Certificates"

New-Item -ItemType Directory -Path $sysvolPath -Force

# Sertifika dosyasını buraya kopyalayın (VM'den veya ağ üzerinden)
Copy-Item "\\<VM-IP>\C$\certs\pdfcraft-root-ca.cer" "$sysvolPath\pdfcraft-root-ca.cer"
```

#### Adım 2: GPO Oluşturma

1. Domain Controller'da **Group Policy Management** açın
2. Orman → **Domains** → **paramtech.local**
3. Sağ tıklayın → **Create a GPO in this domain, and Link it here...**
4. İsim: `PDFCraft - SSL Root Certificate`
5. Yeni GPO'ya sağ tıklayın → **Edit**

#### Adım 3: GPO İçinde Sertifika Ekleme

GPO Editor'da:
```
Computer Configuration
└── Policies
    └── Windows Settings
        └── Security Settings
            └── Public Key Policies
                └── Trusted Root Certification Authorities
```

1. **Trusted Root Certification Authorities** → sağ tıklayın → **Import**
2. SYSVOL'deki `pdfcraft-root-ca.cer` dosyasını seçin
3. **Next** → **Next** → **Finish**

#### Adım 4: GPO'nun Uygulandığını Doğrulama

```powershell
# Domain Controller'da
gpupdate /force

# Bir domain bilgisayarında (oturum açma gerekebilir)
gpupdate /force
Get-ChildItem "Cert:\LocalMachine\Root" | Where-Object { $_.Subject -like "*pdfcraft*" -or $_.Subject -like "*pdf.paramtech*" }
```

#### Manuel Test (Tek Bilgisayar)

GPO'yu beklemeden tek bir bilgisayara sertifika eklemek için:
```powershell
# Domain bilgisayarında (Yönetici olarak)
$certFile = "\\paramtech.local\SYSVOL\paramtech.local\Certificates\pdfcraft-root-ca.cer"
Import-Certificate -FilePath $certFile -CertStoreLocation "Cert:\LocalMachine\Root"
```

---

## 13. IIS HTTPS Binding ve web.config

### 13.1 IIS'te Site Oluşturma

```powershell
# VM'de PowerShell (Yönetici olarak)

# Varsayılan site'yi durdurun (port çakışmasını önlemek için)
Stop-WebSite "Default Web Site"
Set-WebConfiguration "/system.applicationHost/sites/site[@name='Default Web Site']/bindings" -Value @()

# Site dizini
New-Item -ItemType Directory -Path "C:\inetpub\pdfcraft" -Force

# Yeni site oluştur (HTTP — başlangıç için, HTTPS'i ayrıca ekleyeceğiz)
New-Website `
  -Name "pdfcraft" `
  -PhysicalPath "C:\inetpub\pdfcraft" `
  -Port 80 `
  -HostHeader "pdf.paramtech.local" `
  -Force

Start-Website "pdfcraft"
```

### 13.2 HTTPS Binding Ekleme

```powershell
# Sertifikanın thumbprint'ini bulun
$thumbprint = (Get-ChildItem "Cert:\LocalMachine\My" |
  Where-Object { $_.Subject -like "*pdf.paramtech.local*" } |
  Sort-Object NotAfter -Descending |
  Select-Object -First 1).Thumbprint

Write-Host "Kullanılacak sertifika thumbprint: $thumbprint"

# HTTPS binding ekle
New-WebBinding `
  -Name "pdfcraft" `
  -Protocol "https" `
  -Port 443 `
  -HostHeader "pdf.paramtech.local" `
  -SslFlags 1  # SNI etkinleştir

# Sertifikayı binding'e ata
$binding = Get-WebBinding `
  -Name "pdfcraft" `
  -Protocol "https" `
  -Port 443

$binding.AddSslCertificate($thumbprint, "My")

Write-Host "HTTPS binding oluşturuldu."
```

Veya IIS Manager üzerinden:
1. **Sites** → **pdfcraft** → **Bindings...**
2. **Add** → Protocol: `https`, Port: `443`, Host name: `pdf.paramtech.local`
3. SSL certificate: Açılan listeden `pdfcraft-ssl` seçin
4. **OK**

### 13.3 web.config'i Yerleştirme

Bölüm 9.3'te hazırladığınız `web.config` dosyasını buraya kopyalayın:
```
C:\inetpub\pdfcraft\web.config
```

### 13.4 Uçtan Uca Test

```powershell
# VM üzerinden
Invoke-WebRequest -Uri "https://pdf.paramtech.local" -UseBasicParsing | Select-Object StatusCode
# 200 olmalı (sertifika güvenilir değilse -SkipCertificateCheck ekleyin)

# Domain bilgisayarlarından tarayıcıda:
# https://pdf.paramtech.local
```

---

## 14. Windows Firewall — Sadece İç Ağ

### 14.1 Mevcut Profil Durumu

```powershell
Get-NetFirewallProfile | Select-Object Name, Enabled
# Domain   : True   ← Domain ağı için geçerli profil budur
# Private  : True
# Public   : True
```

### 14.2 Kurallar (Domain Profili)

```powershell
# HTTP — domain ağından erişim
New-NetFirewallRule `
  -DisplayName "PDFCraft - HTTP (İç Ağ)" `
  -Direction Inbound `
  -Protocol TCP `
  -LocalPort 80 `
  -Action Allow `
  -Profile Domain `
  -RemoteAddress "192.168.10.0/24"   # Kendi ağ aralığınızı girin

# HTTPS — domain ağından erişim
New-NetFirewallRule `
  -DisplayName "PDFCraft - HTTPS (İç Ağ)" `
  -Direction Inbound `
  -Protocol TCP `
  -LocalPort 443 `
  -Action Allow `
  -Profile Domain `
  -RemoteAddress "192.168.10.0/24"   # Kendi ağ aralığınızı girin

# 8080 portunu tamamen kapalı tutun (Docker container portu — localhost'a bağlı zaten)
# Bu kural sadece ek güvenlik için:
New-NetFirewallRule `
  -DisplayName "PDFCraft - Docker Port BLOKLA (8080)" `
  -Direction Inbound `
  -Protocol TCP `
  -LocalPort 8080 `
  -Action Block `
  -Profile Any
```

### 14.3 Birden Fazla Ofis / VLAN Varsa

```powershell
# Birden fazla subnet eklemek için virgülle ayırın
New-NetFirewallRule `
  -DisplayName "PDFCraft - HTTPS (Tüm Ofisler)" `
  -Direction Inbound `
  -Protocol TCP `
  -LocalPort 443 `
  -Action Allow `
  -Profile Domain `
  -RemoteAddress "192.168.10.0/24","192.168.20.0/24","10.10.0.0/16"
```

### 14.4 Kural Doğrulama

```powershell
Get-NetFirewallRule -DisplayName "PDFCraft*" |
  Select-Object DisplayName, Enabled, Action, Profile |
  Format-Table -AutoSize
```

---

## 15. Servis Olarak Otomatik Başlatma

### 15.1 Docker Servisi Otomatik Başlatma

```powershell
# Docker Desktop servisi
Set-Service -Name "com.docker.service" -StartupType Automatic

# Docker Engine (Mirantis kullanıyorsanız)
Set-Service -Name "docker" -StartupType Automatic
```

### 15.2 Container Başlatma Scripti

`C:\scripts\Start-PDFCraft.ps1`:

```powershell
#Requires -RunAsAdministrator
# PDFCraft Container Başlatma Scripti
# Task Scheduler tarafından sistem başlangıcında çalıştırılır

$containerName = "pdfcraft"
$image = "pdfcraft:latest"
$logFile = "C:\logs\pdfcraft-startup.log"

# Log dizini
New-Item -ItemType Directory -Path "C:\logs" -Force | Out-Null

function Write-Log($msg) {
    $entry = "[$(Get-Date -Format 'yyyy-MM-dd HH:mm:ss')] $msg"
    Add-Content -Path $logFile -Value $entry
    Write-Host $entry
}

Write-Log "PDFCraft başlatma scripti çalışıyor..."

# Docker servisinin hazır olmasını bekle (başlangıçta gecikme olabilir)
$maxWait = 60
$waited = 0
while ($waited -lt $maxWait) {
    try {
        docker info 2>$null | Out-Null
        if ($LASTEXITCODE -eq 0) { break }
    } catch {}
    Start-Sleep -Seconds 5
    $waited += 5
    Write-Log "Docker bekleniyor... ($waited/$maxWait sn)"
}

if ($waited -ge $maxWait) {
    Write-Log "HATA: Docker $maxWait saniyede başlamadı. Script sonlandırılıyor."
    exit 1
}

# Container durumunu kontrol et
$running = docker ps -q -f "name=$containerName"
$exists  = docker ps -aq -f "name=$containerName"

if ($running) {
    Write-Log "Container zaten çalışıyor. İşlem yapılmadı."
} elseif ($exists) {
    Write-Log "Container durmuş. Başlatılıyor..."
    docker start $containerName
    Write-Log "Container başlatıldı."
} else {
    Write-Log "Container bulunamadı. Yeniden oluşturuluyor..."
    docker run -d `
        --name $containerName `
        --restart unless-stopped `
        -p 127.0.0.1:8080:80 `
        $image
    Write-Log "Container oluşturuldu ve başlatıldı."
}

Write-Log "Script tamamlandı."
```

### 15.3 Task Scheduler'a Kayıt

```powershell
# Scriptin çalışma iznini ver
New-Item -ItemType Directory -Path "C:\scripts" -Force

# Scheduled Task oluştur
$action = New-ScheduledTaskAction `
  -Execute "powershell.exe" `
  -Argument "-NonInteractive -ExecutionPolicy Bypass -File C:\scripts\Start-PDFCraft.ps1"

$trigger = New-ScheduledTaskTrigger -AtStartup

$settings = New-ScheduledTaskSettingsSet `
  -ExecutionTimeLimit (New-TimeSpan -Minutes 5) `
  -RestartCount 3 `
  -RestartInterval (New-TimeSpan -Minutes 1)

$principal = New-ScheduledTaskPrincipal `
  -UserId "SYSTEM" `
  -LogonType ServiceAccount `
  -RunLevel Highest

Register-ScheduledTask `
  -TaskName "PDFCraft-AutoStart" `
  -Action $action `
  -Trigger $trigger `
  -Settings $settings `
  -Principal $principal `
  -Description "PDFCraft Docker container'ını sistem başlangıcında başlatır" `
  -Force

Write-Host "Scheduled Task kaydedildi."
```

### 15.4 Manuel Test

```powershell
# Scripti hemen çalıştırarak test edin
Start-ScheduledTask -TaskName "PDFCraft-AutoStart"
Start-Sleep 10
docker ps | findstr pdfcraft
```

---

## 16. Güncelleme (Yeni Sürüm Deploy)

### 16.1 Kaynak Kodu Güncelleme

```powershell
cd C:\apps\pdfcraft

# Yöntem A — GitHub'dan ZIP indir
Invoke-WebRequest `
  -Uri "https://github.com/PDFCraftTool/pdfcraft/archive/refs/heads/main.zip" `
  -OutFile "C:\Temp\pdfcraft-new.zip"
Expand-Archive -Path "C:\Temp\pdfcraft-new.zip" -DestinationPath "C:\Temp\pdfcraft-new" -Force

# Eski klasörü yedekle
Rename-Item "C:\apps\pdfcraft" "C:\apps\pdfcraft-backup-$(Get-Date -Format 'yyyyMMdd')"

# Yeni klasörü yerleştir
Move-Item "C:\Temp\pdfcraft-new\pdfcraft-main" "C:\apps\pdfcraft"
cd C:\apps\pdfcraft
```

### 16.2 Yeni Image Build ve Swap (Kısa Kesintili)

```powershell
cd C:\apps\pdfcraft

# Yeni image build
docker build -t pdfcraft:new .

# Eski container'ı durdur
docker stop pdfcraft
docker rm pdfcraft

# Yeni image ile başlat
docker run -d `
  --name pdfcraft `
  --restart unless-stopped `
  -p 127.0.0.1:8080:80 `
  pdfcraft:new

# Test
Start-Sleep 5
Invoke-WebRequest -Uri "https://pdf.paramtech.local" -UseBasicParsing -SkipCertificateCheck |
  Select-Object StatusCode

# Başarılıysa image'ları düzenle
docker rmi pdfcraft:latest 2>$null
docker tag pdfcraft:new pdfcraft:latest
docker rmi pdfcraft:new
```

### 16.3 Kesintisiz Güncelleme (Blue-Green)

```powershell
cd C:\apps\pdfcraft

# Yeni image'ı farklı portta çalıştır
docker build -t pdfcraft:new .
docker run -d --name pdfcraft-new -p 127.0.0.1:8081:80 pdfcraft:new

# Test et
Start-Sleep 10
Invoke-WebRequest -Uri "http://127.0.0.1:8081" -UseBasicParsing | Select-Object StatusCode

# Başarılıysa IIS'i yeni container'a yönlendir
# web.config'de 8080 → 8081 değiştirin
(Get-Content "C:\inetpub\pdfcraft\web.config") -replace "8080", "8081" |
  Set-Content "C:\inetpub\pdfcraft\web.config"

# Eski container'ı kaldır
docker stop pdfcraft
docker rm pdfcraft

# Yeni container'ı kalıcı hale getir
docker stop pdfcraft-new
docker rm pdfcraft-new
docker run -d --name pdfcraft --restart unless-stopped -p 127.0.0.1:8080:80 pdfcraft:new

# web.config'i geri 8080'e çevir
(Get-Content "C:\inetpub\pdfcraft\web.config") -replace "8081", "8080" |
  Set-Content "C:\inetpub\pdfcraft\web.config"

# Temizlik
docker rmi pdfcraft:latest 2>$null
docker tag pdfcraft:new pdfcraft:latest
docker rmi pdfcraft:new
```

---

## 17. İzleme ve Log Yönetimi

### 17.1 Container Logları

```powershell
# Son 50 satır
docker logs pdfcraft --tail 50

# Canlı log
docker logs pdfcraft -f --timestamps

# Belirli tarihten itibaren
docker logs pdfcraft --since "2024-01-15T08:00:00"

# Hata satırlarını filtrele
docker logs pdfcraft 2>&1 | Select-String "error","warn" -CaseSensitive:$false
```

### 17.2 Kaynak Kullanımı

```powershell
# Anlık kullanım
docker stats pdfcraft --no-stream --format "table {{.Name}}\t{{.CPUPerc}}\t{{.MemUsage}}\t{{.MemPerc}}"

# Sürekli izleme (Ctrl+C ile durdur)
docker stats pdfcraft
```

### 17.3 IIS Erişim Logları

```powershell
# IIS log dizini
$iisLogPath = "C:\inetpub\logs\LogFiles\W3SVC*"
Get-ChildItem $iisLogPath -Recurse | Sort-Object LastWriteTime -Descending | Select-Object -First 5

# Son IIS log girişleri
Get-Content (Get-ChildItem $iisLogPath -Recurse | Sort-Object LastWriteTime -Descending | Select-Object -First 1 -ExpandProperty FullName) -Tail 50
```

### 17.4 Düzenli Bakım Scripti

`C:\scripts\Maintenance-PDFCraft.ps1`:

```powershell
# Haftalık çalıştırın
Write-Host "[$(Get-Date)] Bakım başlıyor..."

# Kullanılmayan Docker nesnelerini temizle (son image hariç)
docker image prune -f
docker container prune -f

# Log dosyası boyutlarını kontrol et
$logSize = (Get-ChildItem "C:\inetpub\logs" -Recurse | Measure-Object Length -Sum).Sum / 1MB
Write-Host "IIS Log boyutu: $([Math]::Round($logSize, 2)) MB"

# 30 günden eski log dosyalarını sil
Get-ChildItem "C:\inetpub\logs" -Recurse -Filter "*.log" |
  Where-Object { $_.LastWriteTime -lt (Get-Date).AddDays(-30) } |
  Remove-Item -Force

Write-Host "[$(Get-Date)] Bakım tamamlandı."
```

Haftada bir çalışacak şekilde kayıt:
```powershell
$action = New-ScheduledTaskAction -Execute "powershell.exe" -Argument "-File C:\scripts\Maintenance-PDFCraft.ps1"
$trigger = New-ScheduledTaskTrigger -Weekly -DaysOfWeek Sunday -At "03:00AM"
Register-ScheduledTask -TaskName "PDFCraft-WeeklyMaintenance" -Action $action -Trigger $trigger `
  -Principal (New-ScheduledTaskPrincipal -UserId "SYSTEM" -LogonType ServiceAccount -RunLevel Highest) -Force
```

---

## 18. Sorun Giderme

### Docker başlamıyor / WSL 2 hatası

```powershell
# WSL 2 durumunu kontrol et
wsl --status
wsl --update

# Docker servisi durumunu kontrol et
Get-Service docker, "com.docker.service" | Select-Object Name, Status, StartType
```

Eğer `"WSL 2 requires an update to its kernel component"` hatası alırsanız:
```powershell
wsl --update
Restart-Computer
```

### Container başlamıyor

```powershell
docker logs pdfcraft
docker inspect pdfcraft | ConvertFrom-Json | Select-Object -ExpandProperty State
```

### 502 Bad Gateway (IIS'ten)

```powershell
# Container çalışıyor mu?
docker ps | findstr pdfcraft

# Porta erişim test
Test-NetConnection -ComputerName 127.0.0.1 -Port 8080

# ARR proxy etkin mi?
Get-WebConfigurationProperty -PSPath "MACHINE/WEBROOT/APPHOST" -Filter "system.webServer/proxy" -Name "enabled"
# True olmalı
```

### Sertifika Hatası — Tarayıcıda "Güvenli değil"

```powershell
# GPO uygulandı mı?
gpresult /R /Scope Computer | findstr "PDFCraft"

# Sertifika Trusted Root'ta var mı?
Get-ChildItem "Cert:\LocalMachine\Root" |
  Where-Object { $_.Subject -like "*pdf.paramtech*" -or $_.Subject -like "*Paramtech*" }

# GPO'yu zorla yenile
gpupdate /force
```

### LibreOffice WASM çalışmıyor (Word/Excel dönüşüm)

```powershell
# IIS'te COEP/COOP header'ları var mı?
Invoke-WebRequest -Uri "https://pdf.paramtech.local" -UseBasicParsing -SkipCertificateCheck |
  Select-Object -ExpandProperty Headers |
  Where-Object { $_.Keys -like "*Cross-Origin*" -or $_.Keys -like "*Opener*" }
```

Tarayıcı geliştirici araçlarında (F12) **Network** sekmesinde `soffice.wasm.gz` isteğini bulun:
- **Status:** 200 olmalı
- **Response Headers'da** `Cross-Origin-Opener-Policy: same-origin` bulunmalı

### DNS çözümlenmiyor

```powershell
# DNS A kaydı var mı?
Resolve-DnsName "pdf.paramtech.local" -Server <DC-IP>

# Hosts dosyasına geçici ekleme (test için)
Add-Content "C:\Windows\System32\drivers\etc\hosts" "192.168.10.50 pdf.paramtech.local"
```

### VMware'de Docker performans sorunu

```powershell
# WSL 2 bellek limitini artırın
# C:\Users\<kullanıcı>\.wslconfig dosyasını oluşturun:
@"
[wsl2]
memory=4GB
processors=2
swap=2GB
"@ | Set-Content "$env:USERPROFILE\.wslconfig"

wsl --shutdown
# Docker Desktop'ı yeniden başlatın
```

---

## Hızlı Kontrol Listesi — İlk Kurulum

```
[ ] VMware nested virtualization etkinleştirildi
[ ] WSL 2 kuruldu ve çalışıyor (wsl --status)
[ ] Docker kuruldu ve test edildi (docker run hello-world)
[ ] IIS kuruldu (URL Rewrite + ARR)
[ ] Kaynak kod C:\apps\pdfcraft'a kopyalandı
[ ] docker build -t pdfcraft:latest . başarılı
[ ] Container başlatıldı (127.0.0.1:8080:80)
[ ] DNS A kaydı oluşturuldu (pdf.paramtech.local → VM IP)
[ ] SSL sertifikası oluşturuldu (ADCS veya self-signed)
[ ] GPO ile sertifika dağıtıldı (domain bilgisayarlarına)
[ ] IIS site oluşturuldu (port 80 + 443, pdf.paramtech.local)
[ ] web.config yerleştirildi (COEP/COOP başlıkları dahil)
[ ] Firewall kuralları eklendi (sadece iç ağ, 8080 bloklu)
[ ] Task Scheduler kayıt edildi (otomatik başlatma)
[ ] https://pdf.paramtech.local tarayıcıda açılıyor ✓
[ ] Word/Excel → PDF dönüşümü test edildi ✓
```

---

## Hızlı Referans

```powershell
docker start pdfcraft          # Başlat
docker stop pdfcraft           # Durdur
docker restart pdfcraft        # Yeniden başlat
docker logs pdfcraft --tail 50 # Log
docker stats pdfcraft          # Kaynak kullanımı
docker exec -it pdfcraft sh    # Container'a gir
docker exec pdfcraft nginx -t  # Nginx config test
iisreset /restart              # IIS yeniden başlat
gpupdate /force                # GPO yenile
```

---

*PDFCraft v0.1.0 | Windows Server 2022 | VMware | İç Ağ*
*pdf.paramtech.local | Repo: https://github.com/PDFCraftTool/pdfcraft*
