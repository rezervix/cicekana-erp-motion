# Sunum ERP İçerik Stüdyosu

Bu repo, Sunum ERP için bulutta çalışan video ve içerik üretim hattıdır. Ürün özelliklerinin tek doğruluk kaynağı güncel rezervix/sunumerp deposu ve doğrulanmış demo ekranlarıdır. Eski Çiçekana ERP bilgi belgeleri kullanılmaz.

## İçerik takvimi

| Gün | İçerik | Hedef |
|---|---|---|
| Pazartesi–Cumartesi | 1 organik Reels + 1 Meta reklam Reels | 08.30'dan önce teslim hedefi |
| Pazar | 1 kapsamlı modül eğitim videosu | YouTube için 16:9 uzun video |

Hiçbir sosyal medya hesabına otomatik yayın yapılmaz. Son kontrol ve paylaşım manuel kalır.

## 1. Uzun eğitim videoları

### İlk bölüm — Genel

Workflow: .github/workflows/sunum-erp-weekly-training.yml

- Composition: SunumERPGenelYouTube
- 1920×1080, 30 FPS, H.264
- 50.979 kare, yaklaşık 28 dakika 19 saniye
- 16 küçük render parçası, en fazla dört standart GitHub runner'ı eşzamanlı çalışır; eski 6 parçalı tasarımın zaman aşımı sorunu giderildi.
- Önceden hazırlanmış altı bölüm, 45 ses dosyası ve 60 ekran görüntüsü
- Render öncesi 60 ekran görüntüsü, 45 seslendirme, 6 proje JSON'u ve 50.979 kare zaman çizelgesi otomatik doğrulanır.\n- Altı bölüm tek ana videoya birleştirilir; kare sayısı, 1080p çözünürlük, 30 FPS ve H.264 codec doğrulanmadan teslim yapılmaz.\n- Google Drive yapılandırılmışsa MP4 oraya da yüklenir; ayrıca GitHub Actions artifact'ı olarak 3 gün indirilebilir kalır. Geçici 16 parça birleştirme sonrası silinir.

Bu workflow yalnızca manuel başlatılır; tekrar eden otomatik render ve bildirim üretmez. Kaggle deneme işçisi bu Genel videosunun nihai render yolu değildir.

### Sonraki bölümler — otomatik modül üretimi

Workflow: .github/workflows/sunum-erp-module-training.yml

Her pazar 00.30 Europe/Istanbul saatinde çalışacak şekilde ayarlanmıştır. İlk sıradaki bekleyen bölüm 20 Aralık 2026 tarihli Satış / Operasyon modülüdür. 13 Aralık'taki mevcut Genel videosu bu yeni otomasyonla karıştırılmaz.

Üretim hattı şu işlemleri yapar:

1. rezervix/sunumerp deposunun güncel main kodunu buluta alır.
2. app/dashboard/layout.tsx içinden gerçek sidebar kategori ve sayfa bağlantılarını okur.
3. Her sayfanın kaynak dosyasını ve yerel bileşen/import zincirini inceler; sekme, modal başlığı, güvenli açma tetikleyicileri ve buton/form işlem işleyicilerini toplar.
4. Sunum ERP demo oturumunu açar ve Playwright ile gerçek arayüzü gezer.
5. Sayfa görünümlerini, kaydırma konumlarını, sekmeleri ve kaynak koduyla doğrulanan modal/menü açılışlarını ekran görüntüsü olarak kaydeder.
6. Ekranda görünen metinleri ve kaynak kanıtlarını Gemini'ye vererek her sayfa için Türkçe öğretici anlatım üretir.
7. ElevenLabs'ten güncel karakter kotasını kontrol eder; yeterli bakiye varsa seçili Mustafa Silici ses profiliyle seslendirmeyi oluşturur.
8. Her route için bir Remotion sahnesi hazırlar; o sayfanın yakalanan tüm arayüz durumlarını ilgili sahneye bağlar.
9. MP4, ses, altyazı, senaryo, kaynak/ekran raporu ve kapsam manifestini doğrular.
10. Başarılı render'dan sonra bölüm durumunu kaydeder. Tüm kaynak sayfaları ve ekranları yakalanmışsa COMPLETED; erişilemeyen veya kaynak eşleşmesi bulunmayan rota varsa PARTIAL_REVIEW işaretler. Böylece eksik kapsam tamamlanmış gibi gösterilmez.

**Salt-okunur güvenlik sınırı:** Demo oturumu açıldıktan sonra tarayıcı yalnızca GET/HEAD/OPTIONS API isteklerine izin verir. Formlar doldurulup gönderilmez; sipariş, müşteri, stok, ödeme, silme veya ayar değişikliği yapılmaz. Form ve modal alanları yalnızca okunur/görüntülenir. Erişilemeyen sayfalar sessizce atlanmaz; rapora yazılır. Eksik rota varsa video üretilebilir ancak bölüm PARTIAL_REVIEW olarak kalır ve otomatik biçimde tam eğitim sayılmaz.

### Üretilen dosyalar

- SunumERP-<moduleId>.mp4
- training-script.md — tüm seslendirme metni
- subtitles.srt — altyazı dosyası
- discovery.json — kaynak kodundan bulunan kategori/route haritası
- captures.json ve capture-report.md — canlı demo ekranları, sekmeler, formlar ve erişim durumu
- narration.json — ses profili, model/karakter ve üretim metaverisi
- module-manifest.json — bölüm, sahne ve ekran sayıları
- public/screens/training/<moduleId>/ — Remotion'da kullanılan ekran görüntüleri
- public/audio/training/<moduleId>/ — her bölümün ses dosyası

GitHub artifact 30 gün saklanır. Google Drive OAuth bilgileri eklenmişse MP4 ve destekleyici dosyalar ayrıca 01-Uzun-Egitim/<tarih>/<modül>/ klasörüne yüklenir. Drive bağlantısı zorunlu değildir.

## 2. Gerekli GitHub Secrets

Sonraki uzun eğitim bölümlerini otomatik üretmek için yalnızca iki anahtar zorunludur:

| Secret | Gerekli | Kullanım |
|---|---|---|
| GEMINI_API_KEY | Evet | Ekran kanıtlarından Türkçe eğitim anlatımı üretmek |
| ELEVENLABS_API_KEY | Evet | Eğitim seslendirmesini oluşturmak |
| GEMINI_MODEL | Hayır | Varsayılan: gemini-3.8-flash |
| ELEVENLABS_VOICE_ID | Hayır | Ses adıyla otomatik arama başarısız olursa |
| GOOGLE_DRIVE_CLIENT_ID | Hayır | Drive'a ek teslim |
| GOOGLE_DRIVE_CLIENT_SECRET | Hayır | Drive'a ek teslim |
| GOOGLE_DRIVE_REFRESH_TOKEN | Hayır | Drive'a ek teslim |
| GOOGLE_DRIVE_ROOT_FOLDER_ID | Hayır | Drive klasör kimliği (boşsa kök klasör otomatik açılır) |

Anahtarları GitHub deposunda Settings → Secrets and variables → Actions → New repository secret yoluyla ekle. API anahtarlarını sohbet mesajına veya kod dosyalarına yazma.

Ayrıntılı kurulum adımları: content-system/SETUP.md.

## 3. ElevenLabs ses profili

- Voice: Mustafa Silici - Energetic Commercial
- Model: eleven_v4
- Stability: 0.50
- Similarity: 0.75
- Clone strength: 0.25 (yalnızca ses ayarı bunu destekliyorsa)

Her çalışmada güncel API karakter bakiyesi alınır. Sabit/eski bir kredi bakiyesine güvenilmez. Kota senaryonun tamamına yetmiyorsa ses üretimi başlamaz.

## 4. Günlük Reels hattı

Workflow: .github/workflows/sunum-erp-daily-reels.yml

Her gün iki bağımsız 9:16 içerik üretir: organik ve Meta reklam. Video, kapak, açıklama, Türkçe seslendirme ve altyazı dosyaları hazırlanır. İçerikler sosyal hesaplara otomatik yayımlanmaz. Günlük üretim için sektör seçimi ve mevcut production.json onay koşulu geçerlidir.

Drive klasörleri:
- 03-Reels/YYYY-MM-DD/Organik/
- 03-Reels/YYYY-MM-DD/Meta-Reklam/

## 5. Sektör araştırması ve gerçek ürün iddiaları

İlk hedef sektör araştırması .github/workflows/sunum-erp-sector-research.yml, açık sektör onayı ise .github/workflows/sunum-erp-approve-sector.yml üzerinden ilerler.

content-system/knowledge/product-claims.json gerçek dışı iddiaları engeller. Demo rakamları gerçek müşteri sonucu, gelir, ROI veya performans verisi gibi sunulmaz. Trendyol, Hepsiburada, Shopify, kargo, e-fatura ve benzeri üçüncü taraf entegrasyonlar uçtan uca doğrulanmadan canlı entegrasyon gibi anlatılmaz.

## 6. Serinin sırası

Güncel bölüm listesi ve sidebar kategori kimlikleri content-system/training-series.json içindedir: Genel → Satış / Operasyon → Stok ve Depo Yönetimi → Proje & Görevler → Pazarlama & İçerik → Finans & Hesaplama → İnsan Kaynakları → İletişim & Destek → Sistem.

Sıradaki sayfalar sabit bir route listesinden körlemesine üretilmez; her çalışma başında güncel uygulama kaynak kodu yeniden okunur. Böylece yeni eklenen veya taşınan sayfalar sonraki üretime yansır.

## 7. Yerel komutlar

- npm run content:training:discover
- npm run content:training:capture
- npm run content:training:generate
- node scripts/content-system/validate-training-output.mjs
- npm run content:sector-research
- npm run content:reels

Eğitim hattı ve Reels hattı farklı secrets/üretim akışları kullanır. Google Drive ve Microsoft Copilot Cowork, uzun eğitimlerin GitHub Actions üzerinde üretilmesi için zorunlu değildir.
