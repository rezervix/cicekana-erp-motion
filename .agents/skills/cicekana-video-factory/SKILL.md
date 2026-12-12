---
name: cicekana-video-factory
description: Çiçekana ERP JSON tabanlı video fabrikası. Kullanıcı "yeni video üret" dediğinde yeni React sahnesi kodlamak yerine yalnızca mevcut 8 şablonu kullanarak Zod doğrulamalı src/projects/<proje-adi>.json dosyası üretir.
---

# Çiçekana Video Fabrikası (JSON-Only Kuralı)

Kullanıcı **"yeni video üret"** veya yeni bir tanıtım videosu istediğinde şu kurallar **zorunludur**:

1. **ASLA yeni React sahnesi (`.tsx`) yazma.** `src/templates/` altındaki 8 sabit şablonu kullan.
2. **Sadece `src/projects/<proje-adi>.json` dosyası üret.** Çıktı `src/schema/videoSchema.ts` içindeki `VideoProjectSchema` ile %100 uyumlu olmalıdır.
3. **Gerekiyorsa önce otomasyon scriptlerini çalıştır:**
   - Ses zamanlaması için: `npm run transcribe -- <mp3-yolu> <cikti-adi>`
   - Ekran görüntüsü için: `npm run capture -- <url1> <url2>`
4. **Kullanılabilir 8 Sabit Sahne Şablonu (`type` değerleri):**
   - `HookProblemScene`: `badge`, `headline`, `highlightWord?`, `subheadline`, `painPoints[]`
   - `BrowserShowcaseScene`: `badge`, `title`, `subtitle`, `screenshot`, `url`, `highlights[]`
   - `FeatureSpotlightScene`: `badge`, `title`, `description`, `features[{ icon, title, detail }]`
   - `CursorActionScene`: `badge`, `title`, `screenshot`, `url`, `cursorFrom`, `cursorTo`, `cursorLabel?`, `actionResultText?`
   - `MetricsCounterScene`: `badge`, `title`, `subtitle?`, `metrics[{ value, prefix?, suffix?, decimals?, label }]`
   - `MobileDesktopSplitScene`: `badge`, `title`, `subtitle`, `desktopScreenshot`, `mobileScreenshot`, `url`
   - `KineticTextScene`: `words[]`, `accentWords[]`, `subtitle?`
   - `BrandOutroScene`: `headline`, `subheadline`, `ctaText`, `websiteUrl`, `contactInfo?`
5. **Geçişler ve SFX:**
   - `transition`: `"blurSlide" | "crossZoom" | "zoomBlur"`
   - `sfx`: `"whoosh" | "click" | "chime" | "ping" | "pop" | "none"`
6. **Önizleme / Render:**
   - `src/Root.tsx` içindeki `VideoFactory-16x9`, `VideoFactory-1x1`, `VideoFactory-9x16` kompozisyonlarının default JSON importunu yeni `src/projects/<proje-adi>.json` dosyasına bağla (veya Studio'da `props` üzerinden ver).
   - Üç formatı tek seferde render etmek için: `npm run render:all`
