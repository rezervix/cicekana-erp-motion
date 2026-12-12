# Sunum ERP Automated Content Studio

Bu repo, Sunum ERP için sürekli çalışan içerik üretim sistemidir. İlk bağlantılar için content-system/SETUP.md dosyasını izle. Geçerli ürün kaynağı rezervix/sunumerp reposudur; eski Çiçekana ERP bilgi belgesi kullanılmaz.

## Üretim takvimi (Europe/Istanbul)

| Gün | Organik Reels | Meta reklam Reels | Eğitim |
|---|---:|---:|---|
| Pazartesi–Cumartesi | 1 | 1 | — |
| Pazar | — | — | 1 uzun eğitim videosu |

Reels iş akışı pazartesi–cumartesi 02.00'de çalışacak şekilde planlandı; teslim hedefi 08.30'dan öncedir. GitHub zamanlanmış işleri yoğunluk nedeniyle gecikebilir; bu nedenle 08.30 bir hedef saattir, garantili yayın SLA'i değildir. İçerikler sosyal hesaplara otomatik yayımlanmaz.

## 1) Uzun eğitim hattı

Workflow: .github/workflows/sunum-erp-weekly-training.yml

- Kompozisyon: SunumERPGenelYouTube
- Çıkış: 1920×1080, 30 FPS, H.264
- Kare aralığı: 0–50.978 (50.979 kare, yaklaşık 28:19)
- Altı ayrı chunk, en fazla iki eşzamanlı Linux runner ile render edilir.
- FFmpeg parçaları yeniden kodlamadan birleştirir; tek ana kompozisyonun global kare/ses zaman çizgisi kullanılır.
- Son MP4 ve manifest Google Drive'da 01-Uzun-Egitim/YYYY-MM-DD/ klasörüne yüklenir. GitHub artifact yedi gün yedek olarak tutulur.
- Manuel çalıştırılır; pazar günü yeni eğitim içeriği hazır olduğunda başlatılır. İlk Genel Modül videosu aynı eğitim videosunun her hafta tekrar üretilmesini önlemek için otomatik haftalık zamanlamaya bağlanmadı.

## 2) Günlük Reels hattı

Workflow: .github/workflows/sunum-erp-daily-reels.yml

Her gün iki bağımsız 9:16 içerik oluşturulur:
- **Organik:** işletme sahipleri ve karar vericilerden nitelikli takipçi kazanımı, güven ve uzmanlık.
- **Meta reklam:** soğuk/sıcak kitlede tek bir acı noktası, somut ürün kanıtı ve demo/site çağrısı.

Her video: 1080×1920, 30 FPS, 20–45 saniye. Beş sahne, beş ayrı ElevenLabs ses parçası, gerçek ürün ekran görüntüsü, sahne geçişleri, videonun içine işlenmiş Türkçe altyazı, ayrıca SRT dosyası, müzik, kapak, açıklama ve kaynak manifesti içerir.

Drive klasörleri:
- 03-Reels/YYYY-MM-DD/Organik/
- 03-Reels/YYYY-MM-DD/Meta-Reklam/

Günlük üretim, hedef sektör production.json içinde kullanıcı tarafından onaylanmadan başlamaz. İlk araştırma .github/workflows/sunum-erp-sector-research.yml ile çalışır; rapor sector-selection-research.json artifact olarak gelir. Seçilen sektör .github/workflows/sunum-erp-approve-sector.yml üzerinden açık kullanıcı onayıyla kaydedilir.

## 3) GitHub Secrets

GitHub deposunda Settings → Secrets and variables → Actions bölümüne eklenir. Anahtarlar sohbet mesajına yazılmamalıdır.

| Secret | Gerekli mi? | Açıklama |
|---|---|---|
| GEMINI_API_KEY | Evet | Gemini Developer API anahtarı |
| GEMINI_MODEL | Hayır | Varsayılan gemini-3.8-flash |
| ELEVENLABS_API_KEY | Evet | ElevenLabs API anahtarı |
| ELEVENLABS_VOICE_ID | Hayır | Boş bırakılırsa tam ses adıyla arama yapar |
| GOOGLE_DRIVE_CLIENT_ID | Evet | Google OAuth istemci kimliği |
| GOOGLE_DRIVE_CLIENT_SECRET | Evet | Google OAuth istemci sırrı |
| GOOGLE_DRIVE_REFRESH_TOKEN | Evet | Drive OAuth yenileme anahtarı |
| GOOGLE_DRIVE_ROOT_FOLDER_ID | Hayır | Boş bırakılırsa Sunum ERP İçerik Stüdyosu klasörü oluşturulur |

Drive OAuth bağlantısı için yalnızca gerekli Drive dosya erişimini veren drive.file kapsamı tercih edilir. OAuth yenileme belirteci GitHub Secret olarak saklanır.

## 4) ElevenLabs ses profili ve kredi koruması

- Voice: Mustafa Silici - Energetic Commercial
- Model: eleven_v4
- Stability: 0.50
- Similarity: 0.75
- Clone strength: 0.25 (yalnızca voice settings yanıtı desteklediğini gösterirse)
- Voice ID, API'de tam adla otomatik aranır; eşleşme belirsizse durur.

Üretim başlamadan önce ElevenLabs abonelik endpoint'i üzerinden güncel karakter bakiyesi alınır. İki Reels için gereken toplam karakter, kalan bakiyeden yüksekse hiçbir ses dosyası üretilmez. Her sahne sesinin gerçek süresi ölçülür; 20–45 saniye sınırına uymayan video render'a gönderilmez.

## 5) Gemini ve maliyet kontrolü

Google AI Pro tüketici aboneliği Gemini Developer API kullanımını otomatik olarak kapsamaz. Gemini API için API anahtarı ve ilgili proje/ücretlendirme ayarları ayrıca gereklidir. İçerik araştırmasında Google Search grounding kullanılır; Gemini Developer API fiyatlandırmasında Search grounding kotası ve ücretleri model/plan türüne göre değişir. Resmî güncel fiyatlar: https://ai.google.dev/gemini-api/docs/pricing

Varsayılan metin modeli gemini-3.8-flash olarak belirlenmiştir. Model erişimi/ücretlendirme sorununda GEMINI_MODEL Secret ile API hesabının desteklediği bir modele geçilebilir.

## 6) Gerçek ürün iddiaları

content-system/knowledge/product-claims.json yalnızca güncel kod ve varlıklarla doğrulanmış ürün alanlarını listeler. Statik örnek veri, sahte entegrasyon, uydurma müşteri logoları/testimonial, ROI, zaman tasarrufu veya gerçek olmayan kullanım rakamı içerik iddiası olamaz. Trendyol, Hepsiburada, Shopify ve kargo bağlantıları provider credentials ile uçtan uca test edilene kadar canlı entegrasyon gibi anlatılmaz. Demo ekranı sayıları örnek veri olarak belirtilir.

## 7) Çalıştırma komutları

- Araştırma: npm run content:sector-research
- Reels üretimi: npm run content:reels
- Eğitim videosu teslimi: npm run content:deliver-training

Üretim öncesi zorunlu API ve Drive Secret'ları eklenmelidir. Günlük Reels ayrıca sektör onayı bekler. Hiçbir sosyal hesapta otomatik paylaşım yapılmaz.

## Sunday module-by-module training series

The official sequence and the current Sunum ERP sidebar route inventory are recorded in content-system/training-series.json. The first episode is the already prepared Genel course, targeted for Sunday 13 December 2026. The next sidebar categories are Satış / Operasyon, Stok ve Depo Yönetimi, Proje & Görevler, Pazarlama & İçerik, Finans & Hesaplama, İnsan Kaynakları, İletişim & Destek and Sistem. Each later episode must inspect every child route, nested page, tab, modal and meaningful workflow. The full automatic page-discovery and screenshot-capture pipeline for later modules is not yet complete; do not treat the route registry alone as a completed episode generator.

The General video render can run without Google Drive secrets. When Drive OAuth is not configured, the finished MP4 remains available as a GitHub Actions artifact for seven days. Google Drive upload is optional until the OAuth setup is complete.
