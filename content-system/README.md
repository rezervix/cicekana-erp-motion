# Sunum ERP Automated Content Studio

Bu depo artık iki üretim hattının ortak prodüksiyon altyapısıdır.

## Üretim takvimi (Türkiye saati)

| Gün | Organik Reels | Meta reklam Reels | Eğitim videosu |
|---|---:|---:|---|
| Pazartesi–Cumartesi | 1 | 1 | — |
| Pazar | — | — | 1 uzun eğitim videosu |

Kısa videoların Google Drive'a 08.30'dan önce teslim edilmesi hedeflenir. Üretim 08.30'da başlatılmaz; teslimat payı bırakmak için gece çalıştırılır. İçerikler sosyal hesaplara otomatik yayımlanmaz.

## 1) Uzun eğitim hattı

`.github/workflows/sunum-erp-weekly-training.yml` tek bir master Remotion kompozisyonunu altı kare aralığında paralel render eder. Ardından FFmpeg parçaları yeniden kodlamadan birleştirir. Böylece bölüm başına müzik parçasını yeniden başlatmak yerine tek master zaman çizgisi korunur.

- Kompozisyon: `SunumERPGenelYouTube`
- Çıkış: 1920×1080, 30 FPS, H.264
- Kare aralığı: 0–50.978 (50.979 kare, yaklaşık 28:19)
- Çalışma: Pazar 00.30 (Europe/Istanbul) ve manuel tetikleme
- Teslim: GitHub Actions artifact; Google Drive yükleme adımı OAuth bağlantısı eklendiğinde aynı iş akışına bağlanacak.

## 2) Reels hattı

Reels hattı iki bağımsız içerik üretir:
- **Organik:** işletme sahipleri ve karar vericilerden nitelikli takipçi kazanımı, güven ve uzmanlık.
- **Reklam:** soğuk kitleye tek bir acı noktası, somut ürün kanıtı ve net bir dönüşüm çağrısı.

Her çıktı için MP4, senaryo, açıklama/metin, altyazı, kapak görseli ve kaynak/iddia kontrol raporu saklanır. Hiçbir içerik kendiliğinden yayımlanmaz.

## 3) Gizli anahtarlar

Hiçbir anahtar kaynak koda yazılmaz. GitHub deposunda **Settings → Secrets and variables → Actions** altında aşağıdaki secret'lar tanımlanacaktır:

- `GEMINI_API_KEY` — Gemini Developer API anahtarı.
- `GEMINI_MODEL` — kullanılacak model adı (ilk tercih: `gemini-3.8-flash`; API projesinde erişim doğrulanarak kesinleştirilecek).
- `ELEVENLABS_API_KEY` — ElevenLabs API anahtarı.
- `ELEVENLABS_VOICE_ID` — Mustafa Silici - Energetic Commercial sesinin hesap içindeki ID'si.
- `GOOGLE_DRIVE_CLIENT_ID`, `GOOGLE_DRIVE_CLIENT_SECRET`, `GOOGLE_DRIVE_REFRESH_TOKEN` — Drive OAuth bağlantısı.
- `GOOGLE_DRIVE_ROOT_FOLDER_ID` — Drive'da teslimat klasörünün kimliği.

Bu secret'lar sohbet mesajına yazılmamalıdır. Kullanıcı anahtarları kendi GitHub ayarlarından ekler.

## 4) ElevenLabs ses profili

- Voice: Mustafa Silici - Energetic Commercial
- Model: `eleven_v4`
- Stability: `0.50`
- Similarity: `0.75`
- Clone strength: `0.25` (yalnızca ses, Eleven v4 için fine-tuned Professional Voice Clone ise)
- Turkish language; script içinde bağlama uygun doğal ses etiketleri.

Eleven v4'te Style, Speed ve SSML ayarlarını API'de kullanmayacağız; duygu ve tempo senaryo metni, noktalama ve v4 ses etiketleriyle yönlendirilecek.

## 5) Maliyet kontrolü

Google AI Pro tüketici aboneliğini Gemini Developer API kullanımına otomatik olarak eşdeğer saymıyoruz. Gemini API'de ücretsiz katman, ücretli katman, model erişimi ve Google Search grounding için geçerli koşullar ayrı kontrol edilir. Üretim hattı model adını yapılandırmadan alır; API anahtarı eklenmeden otomatik üretim başlatılmaz.

GitHub Actions özel depolarda hesaba göre aylık dahil işlem süresi ve depolama kotası kullanır. Uzun render parçaları altı paralel Linux işine bölünür; toplam runner dakikaları yine hesaptan düşer. Kota ve harcama sınırları açılmadan önce GitHub Billing ekranından kontrol edilmelidir.

## 6) Gerçek ürün iddiaları

İçerik motoru yalnızca kodu, gerçek ekran görüntülerini ve doğrulanmış ürün kabiliyetleri kaydını kanıt olarak kullanır. Statik örnek veri, sahte bağlantı veya demo ekranı gerçek müşteri/gerçek zamanlı entegrasyon gibi sunulmaz. Özellikle Trendyol, Hepsiburada, Shopify ve kargo bağlantıları, her sağlayıcı için gerçek API kimlik bilgileri ve uçtan uca test doğrulanana kadar reklam iddiası olarak kullanılmaz.

## 7) Aşamalı devreye alma

1. Uzun eğitim videosunun bulut render hattı.
2. Google Drive OAuth ve otomatik teslimat.
3. ElevenLabs API ile ses profilini doğrulama.
4. Güncel ürün kabiliyetlerinden sektör önceliklendirme araştırması.
5. Reels senaryo/kreatif üretimi ve günlük zamanlama.
6. İlk haftanın çıktılarını ölçme; ardından sürekli üretim.

Otomatik zamanlama, tüm zorunlu secret'lar ve teslimat kontrolü doğrulandıktan sonra açılır.
