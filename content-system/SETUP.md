# İlk Kurulum — Sunum ERP İçerik Stüdyosu

Bu dosya yalnızca ilk bağlantıları kurmak içindir. API anahtarlarını veya Google yenileme anahtarını sohbet mesajına, kod dosyalarına ya da Git commit'ine yazma. Bunlar yalnızca GitHub Repository Secrets alanına kaydedilmelidir.

## A. Gemini — araştırma ve senaryo motoru

1. Google AI Studio üzerinden Gemini Developer API için bir API key oluştur: https://aistudio.google.com/app/apikey
2. Anahtarı GitHub deposunda Settings → Secrets and variables → Actions → New repository secret yoluyla GEMINI_API_KEY adıyla kaydet.
3. GEMINI_MODEL isteğe bağlıdır. Boş bırakılırsa sistem gemini-3.8-flash kullanır. API projenin eriştiği başka bir model istersen bu secret ile model adını değiştirebilirsin.

**Önemli:** Google AI Pro tüketici aboneliği, Gemini Developer API kullanım ücretlerini otomatik olarak kapsamaz. API kullanımı ayrı projeye ve API faturalandırmasına bağlıdır. Gemini 3.8 Flash için Google Search grounding ücretsiz API katmanında kullanılamaz; ücretli katmanda aylık 5.000 grounding araması dahil edilir, sonrasında 1.000 arama başına 14 USD uygulanır. Modelin token ücretleri ayrıca hesaplanır ve 1 Ocak 2027'de değişecek fiyatlar vardır. Güncel tabloyu başlamadan önce kontrol et: https://ai.google.dev/gemini-api/docs/pricing . Google Cloud tarafında bütçe bildirimi ve harcama sınırı ayarla.

## B. ElevenLabs — Mustafa Silici ses profili

1. ElevenLabs hesabında API Keys alanından bir API key oluştur.
2. API anahtarında en az şu erişimleri aç:
   - Text to Speech oluşturma
   - Voice listesini görüntüleme
   - Ses ayarlarını görüntüleme
   - Kullanıcı abonelik/kota bilgisini görüntüleme
3. Anahtarı GitHub Secrets alanına ELEVENLABS_API_KEY adıyla ekle.
4. ELEVENLABS_VOICE_ID isteğe bağlıdır. Boş bırakılırsa sistem hesabındaki Mustafa Silici - Energetic Commercial sesini tam adıyla arar. Bulamazsa veya birden fazla eşleşme bulursa yanlış ses üretmemek için durur. Bu durumda ElevenLabs My Voices bölümünde ilgili sesin menüsünden Copy Voice ID ile kimliği alıp ELEVENLABS_VOICE_ID secret'ına ekleyebilirsin.

Eleven v4 API kullanımı, metin karakteri başına 1 kredi tüketir. Dolayısıyla toplam iki videonun beşer sahneye ayrılmış seslendirme metinlerinin karakter uzunluğu günlük kredi tüketimini belirler. Sistem gerçek bakiyeyi her çalışmada kontrol eder ve günlük iki videonun tamamına yetmiyorsa seslendirmeye hiç başlamaz.

Sistem her günlük çalışmada ElevenLabs'in güncel karakter kotasını API üzerinden okur. İki videonun seslendirmesi için kota yetmiyorsa hiçbir ses dosyası üretmez. Kullanıcının daha önce belirttiği 8.423 kredi sabit bakiye olarak kabul edilmez; her seferinde gerçek API kotası esas alınır.

Kullanılacak ses profili:
- Mustafa Silici - Energetic Commercial
- Eleven v4 (eleven_v4)
- Stability: 0.50
- Similarity: 0.75
- Clone strength: 0.25 — yalnızca seçili Professional Voice Clone bu ayarı destekliyorsa.

## C. Google Drive — videoları otomatik teslim etme

Drive bağlantısı için Google OAuth yenileme anahtarı gerekir. Tek seferlik access token kullanılamaz; günlük/saatli otomasyon, sen bilgisayar başında değilken de yeni access token alabilmelidir.

1. Google Cloud Console'da bir proje oluştur veya mevcut projeyi seç: https://console.cloud.google.com/
2. Bu projede Google Drive API hizmetini etkinleştir.
3. Google Auth Platform / OAuth consent screen bölümünde uygulamayı yapılandır. Kişisel Gmail hesabı kullanıyorsan External kullanıcı türünü seçip hesabını test kullanıcısı olarak ekleyebilirsin.
4. OAuth uygulamasının yayın durumunu kalıcı kullanım için In production yap. External uygulama Testing durumunda ve Drive gibi profil dışı kapsamlar kullanıldığında Google refresh token'ı 7 gün sonra sona erdirebilir. Bu nedenle sürekli çalışan otomasyonu Testing durumunda bırakma.
5. OAuth Client ID oluştur. Uygulama türü olarak Web application seç ve şu redirect URI adresini ekle:
   https://developers.google.com/oauthplayground
6. Google OAuth Playground'u aç: https://developers.google.com/oauthplayground
7. Sağ üstteki ayarlardan Use your own OAuth credentials seçeneğini aç; Google Cloud'da oluşturduğun Client ID ve Client Secret bilgilerini gir.
8. Yetki kapsamı alanına şu kapsamı ekle ve API erişimini yetkilendir:
   https://www.googleapis.com/auth/drive.file
9. OAuth Playground'da Access type: Offline ve Force prompt: Consent Screen seçeneklerini kullan. Yetkilendirmeyi tamamladıktan sonra authorization code'u token'a dönüştür; dönen Refresh token değerini al.
10. Aşağıdaki üç değeri GitHub Secrets içine ekle:
    - GOOGLE_DRIVE_CLIENT_ID
    - GOOGLE_DRIVE_CLIENT_SECRET
    - GOOGLE_DRIVE_REFRESH_TOKEN

GOOGLE_DRIVE_ROOT_FOLDER_ID isteğe bağlıdır. Boş bırakılırsa otomasyon Google Drive içinde Sunum ERP İçerik Stüdyosu adlı ana klasörü kendisi oluşturur. İlk kurulumda bu alanı boş bırak. Bir klasör kimliği gireceksen bunun bu uygulama tarafından daha önce oluşturulmuş veya uygulamaya erişim verilmiş bir klasör olması gerekir; drive.file kapsamı tüm Drive'ını tarama izni vermez.

drive.file kapsamı, uygulamanın oluşturduğu veya kullanıcı tarafından uygulamayla açılıp paylaşılan dosyalarla sınırlıdır; tüm Drive arşivine genel erişim talep etmez. OAuth yenileme anahtarı kaybolur, iptal edilir veya sona ererse aynı akışla yeniden oluşturup GitHub Secret'ını güncellemek gerekir.

## D. GitHub Secrets kontrol listesi

GitHub'da şu adresi aç: https://github.com/rezervix/cicekana-erp-motion/settings/secrets/actions

| Secret adı | Durum |
|---|---|
| GEMINI_API_KEY | Zorunlu |
| GEMINI_MODEL | İsteğe bağlı |
| ELEVENLABS_API_KEY | Zorunlu |
| ELEVENLABS_VOICE_ID | İsteğe bağlı; otomatik ses araması başarısız olursa eklenir |
| GOOGLE_DRIVE_CLIENT_ID | Zorunlu |
| GOOGLE_DRIVE_CLIENT_SECRET | Zorunlu |
| GOOGLE_DRIVE_REFRESH_TOKEN | Zorunlu |
| GOOGLE_DRIVE_ROOT_FOLDER_ID | İsteğe bağlı |

## E. İlk çalıştırma sırası

İlk sektör araştırmasını başlatmak için şimdilik yalnızca GEMINI_API_KEY gerekir. Mevcut 28 dakikalık eğitim videosunu Drive'a göndermek için Google Drive OAuth bilgileri gerekir. Günlük Reels üretimi ise Gemini, ElevenLabs ve Drive bağlantılarının üçünü de ister.

1. GitHub Actions → Sunum ERP Turkey Sector Research → Run workflow. Bu adım yalnızca Gemini API anahtarını kullanır ve Türkiye'de ilk satış için aday sektörleri karşılaştıran kaynaklı raporu üretir.
2. Çalışma bitince SunumERP-Turkey-Sector-Research artifact'ını indirip raporu incele. İlk hedef sektörü sen belirle.
3. GitHub Actions → Approve Sunum ERP First Target Sector workflow'unu aç; rapordaki seçtiğin sector_id değerini girip çalıştır. Bu onay verilmeden günlük Reels üretimi başlamaz.
4. Günlük Reels workflow'u pazartesi–cumartesi 02.00'de çalışır; iki ayrı video ve destekleyici dosyaları Drive'a yüklemeyi dener. 08.30 teslim hedefidir, GitHub'ın zamanlanmış iş başlatma gecikmeleri nedeniyle kesin teslim garantisi değildir.
5. Uzun eğitim workflow'u pazar 00.30'da çalışır; altı parçalı render sonunda videoyu ve manifesti Drive'a yükler. İlk mevcut Genel eğitim videosu bu workflow üzerinden manuel olarak da başlatılabilir.

Hiçbir sosyal medya hesabına otomatik paylaşım yapılmaz. Son kontrol ve paylaşım sende kalır.

## F. Bulut kullanım sınırı

GitHub Free planında özel depolar için aylık 12 USD değerinde dahil Actions compute kullanımı bulunur. Standart 2-core Linux runner dakikası 0,006 USD'dir; kullanım, hesabındaki diğer özel depo Actions işleriyle ortak kotadan düşer. 12 USD, standart Linux runner'da yaklaşık 2.000 dakika eder. Ek ücret riskini önlemek için Billing → Budgets and alerts bölümünde bütçe sınırına gelince kullanımı durduran seçeneği aç. Dahil kullanımın üzerinde ücret doğabileceği için GitHub Billing bölümünde Stop usage when budget limit is reached davranışı olan bir bütçe sınırı ayarla. Böylece içerik üretiminde beklenmeyen ek GitHub ücreti riski azalır.
