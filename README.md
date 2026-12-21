<div align="center">
  <img src="web/icon-192.png" alt="WERRadio Logo" width="110" />

[![Live Radio](https://img.shields.io/badge/Live_Radio-werrad.io-0ea5e9?style=for-the-badge)](https://werrad.io/)
[![Radio-Browser Verified](https://img.shields.io/badge/Radio--Browser-Verified_MP3_192kbps-10b981?style=for-the-badge)](https://www.radio-browser.info/history/ea3f5612-dcc7-48e3-84c4-780ea182f096)
[![Xiph Directory](https://img.shields.io/badge/Xiph_Icecast-Listed-0284c7?style=for-the-badge)](https://dir.xiph.org/search?q=WerrOzan)
[![Internet-Radio](https://img.shields.io/badge/Internet--Radio-Live-dc2626?style=for-the-badge)](https://www.internet-radio.com/search/?radio=WerrOzan)
[![GetMeRadio](https://img.shields.io/badge/GetMeRadio-werrozan--fm-9333ea?style=for-the-badge)](https://getme.radio/werrozan-fm)
[![License: BSL 1.1](https://img.shields.io/badge/License-BSL_1.1-f59e0b?style=for-the-badge)](LICENSE)

</div>

# WERRadio (`werrad.io`)

**WERRadio**, WerrOzan 53-Koma & Güneş Dili AI müzik ekosisteminden beslenen, düşük bellekli (~120 MB RAM) ve minimum disk kullanımlı (<50 MB dönen arabellek) **7/24 kesintisiz internet radyosu** ve kurulabilir **PWA (App-Like)** radyo arayüzüdür.

## ⚡ 30 Saniyede Hızlı Başlangıç

```bash
git clone https://github.com/pCwOrM/WERRadio.git && cd WERRadio
python -m http.server 8080 --directory web
# Tarayıcıda aç: http://localhost:8080  (veya canlı yayın: https://werrad.io)
```

## Mimari

```text
[ ozan-api.werr.io (/v1/public/songs) ]
          │  (Fisher-Yates full-cycle shuffle, 1-2 track rolling buffer)
          ▼
[ lexsrv — Liquidsoap 2.2.4 + Icecast 2.4.4 (127.0.0.1:8080, 192 kbps MP3, 2.5s crossfade, YP) ]
          │
          ▼
[ Apache2 (127.0.0.1:8088) + Cloudflare Tunnel ] ──► https://werrad.io  (rad.werr.io → 301/PWA geçişi)
```

## Klasör Yapısı

- `web/` — Kurulabilir PWA radyo arayüzü (`index.html`, `manifest.webmanifest`, `sw.js`, `stream.m3u`, `favicon.ico`, `favicon-32x32.png`, `apple-touch-icon.png`, `icon-192.png`, `icon-512.png`).
  - Canlı **Şu An Çalıyor** (`/status-json.xsl` + Türkçe HTML entity çözümü + aynı kökenli `/catalog.json`).
  - Dinamik kayan sekme başlığı (`document.title`), kilit ekranı `MediaSession` ve mobil uyku/ağ kopması otomatik yeniden bağlanma (`scheduleReconnect`).
- `radio/` — Sunucu yayın bileşenleri:
  - `next_track.py`: Keşfet API'sinden sıradaki parçayı Fisher-Yates shuffle ile seçer, `/tmp/werrozan-radio/tracks` içinde en fazla 1–2 geçici dosya tutar ve `/var/www/rad.werr.io/catalog.json` önbelleğini günceller.
  - `werrozan.liq.example`: Liquidsoap 2.2.4 yapılandırma şablonu (`crossfade(duration=2.5)` + `mksafe`).
  - `icecast.xml.example`: `127.0.0.1:8080` yerel dinlemeli, Xiph (`dir.xiph.org`) + `internet-radio.com` YellowPages ve mobil uyku dayanımlı (`queue-size: 2097152`, `burst-size: 131072`) Icecast2 şablonu.
  - `rad.werr.io.conf.example`: Güvenlik başlıklı Apache2 ters vekil şablonu.

## 📡 Canlı Yayın & Dizin Kimliği (Radio-Browser.info)

- **Ana Web Sitesi:** https://werrad.io/ *(eski `rad.werr.io` adresi otomatik yönlendirilir)*
- **Doğrudan Ses Akışı:** `https://werrad.io/stream` *(MP3 · 192 kbps · Icecast2)*
- **M3U Çalma Listesi:** `https://werrad.io/stream.m3u`
- **Logo / Favicon:** `https://werrad.io/icon-512.png`
- **Radio-Browser.info İstasyon UUID:** `ea3f5612-dcc7-48e3-84c4-780ea182f096`
- **Radio-Browser.info İstasyon Sayfası:** https://www.radio-browser.info/history/ea3f5612-dcc7-48e3-84c4-780ea182f096
- **Radio-Browser.info Arama:** https://www.radio-browser.info/search?name=WerrOzan%20FM
- **Doğrulama Durumu:** Verified (`lastcheckok: 1`, `ssl_error: 0`, `MP3 192 kbps`, `url_resolved: https://werrad.io/stream`, `TR-01 / Adana`, ilk doğrulama: `2026-12-21T14:12:13Z`)
- **Xiph Icecast Directory:** https://dir.xiph.org/search?q=WerrOzan
- **Internet-Radio.com:** https://www.internet-radio.com/search/?radio=WerrOzan
- **GetMeRadio:** https://getme.radio/werrozan-fm *(Station ID: `12861` · https://www.getmeradio.com/stations/werrozan-fm-12861)*

## İşbirliği & Katkı Akışı

- `main` dalı **Branch Protection** ile korunmaktadır.
- Yeni özellik, arayüz veya kanal geliştirmeleri için kendi branch'inizde çalışıp **Pull Request (PR)** açın; `@pCwOrM` onayı sonrası `main`'e birleştirilir.

## Lisans

**Business Source License 1.1 (BSL 1.1)** — © 2026 ITouch Systems · Çukurova Üniversitesi Teknokent (ITouch Bilişim Sistemleri Ltd. Şti.). Detaylar için [LICENSE](LICENSE) dosyasına bakın.
