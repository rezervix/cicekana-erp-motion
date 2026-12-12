# İlk Kurulum — Sunum ERP Uzun Eğitim Otomasyonu

Bu kurulum, sonraki pazar günleri otomatik hazırlanacak uzun modül eğitim videoları içindir. **Microsoft 365, Copilot Cowork veya tarayıcı eklentisi gerekmez.** Ekranları GitHub Actions üzerindeki Playwright tarayıcısı açar.

## 1. Gemini API anahtarı

1. Google AI Studio'yu aç: https://aistudio.google.com/app/apikey
2. Gemini Developer API için bir API key oluştur.
3. GitHub'da şu sayfaya git: https://github.com/rezervix/cicekana-erp-motion/settings/secrets/actions
4. New repository secret seç.
5. Name: GEMINI_API_KEY; Secret: Google AI Studio'dan aldığın anahtar. Kaydet.

GEMINI_MODEL alanı isteğe bağlıdır; varsayılan gemini-3.8-flash kullanılır. Google AI Pro aboneliği Developer API anahtarının yerine geçmez; API erişimi ve kullanımı Google AI Studio/Developer API tarafında ayrıca yönetilir. Kullanım başlamadan önce hesabındaki ücret ve kota ayarlarını kontrol et.

## 2. ElevenLabs API anahtarı

1. ElevenLabs hesabına gir ve API Keys sayfasını aç.
2. Yeni API anahtarı oluştur. Text-to-Speech, voice listesi ve subscription/usage bilgilerini okuyabilmesi için gerekli izinleri ver.
3. Aynı GitHub Secrets sayfasında New repository secret seç.
4. Name: ELEVENLABS_API_KEY; Secret: ElevenLabs anahtarı. Kaydet.

**Yetki uyarısı (12 Aralık 2026 testi):** Mevcut anahtar `user_read` ve `voices_read` izinlerine sahip değil. ElevenLabs API Keys ekranından mevcut anahtarı düzenle veya yeni anahtar oluştur; şu API izinlerini aç: **user_read**, **voices_read**, **text_to_speech**. Ardından yeni tam anahtarı GitHub Secrets içindeki mevcut `ELEVENLABS_API_KEY` değerinin yerine kaydet. Anahtar değerini sohbetten paylaşma.

Kullanılacak ses adı Mustafa Silici - Energetic Commercial. Sistem tam isimle arama yapar. Aynı ada sahip tek bir ses bulamazsa yanlış ses üretmemek için durur. Böyle bir durumda ElevenLabs hesabından Voice ID'yi alıp `ELEVENLABS_VOICE_ID` adlı isteğe bağlı secret olarak ekle.

Ses profili: eleven_v4, stability 0.50, similarity 0.75. Her çalışmada mevcut karakter kotası kontrol edilir; kota yetmiyorsa seslendirme başlamaz.

## 3. Şimdilik başka anahtar ekleme

Uzun eğitim üretimi için gerekli olanlar yalnızca:

- GEMINI_API_KEY
- ELEVENLABS_API_KEY

Google Drive OAuth kimlikleri şimdilik gerekli değil. Üretilen MP4, senaryo, altyazı, kaynak raporu, ekran görüntüleri ve ses dosyaları GitHub Actions artifact'ında 30 gün saklanır. İleride Drive'a otomatik kopyalama da istenirse şu isteğe bağlı secrets eklenebilir: GOOGLE_DRIVE_CLIENT_ID, GOOGLE_DRIVE_CLIENT_SECRET, GOOGLE_DRIVE_REFRESH_TOKEN. GOOGLE_DRIVE_ROOT_FOLDER_ID ayrıca isteğe bağlıdır.

## 4. Otomatik sağlık kontrolü ve e-posta bildirimi

- Sağlık kontrolü: https://github.com/rezervix/cicekana-erp-motion/actions/workflows/sunum-erp-healthcheck.yml
- Bu workflow Gemini anahtarını ve model erişimini gerçek bir kısa API isteğiyle, ElevenLabs anahtarını/karakter kotasını/seçili sesi gerçek API istekleriyle, ayrıca canlı demo adresini test eder. Anahtar değerleri loglara yazılmaz.
- Sağlık kontrolü her pazar 00.00 Türkiye saatinde çalışır. Bir kontrol başarısızsa workflow başarısız olarak işaretlenir.
- 12 Aralık 2026 kontrolünde `https://sunumerp.vercel.app` adresi HTTP 404 döndürdü. Vercel'deki gerçek Production Domain farklıysa, GitHub Secrets içine `SUNUM_ERP_BASE_URL` adlı secret ekleyerek tam adresi (https:// ile) kaydet. Sağlık kontrolü ve modül keşif workflow'u bu adresi kullanır.
- GitHub e-posta bildirimi için https://github.com/settings/notifications sayfasında System > Actions seçeneği `On GitHub, Email` olmalı ve `Only notify for failed workflows` kapalı olmalı. Bu ayar 12 Aralık 2026 tarihinde kaydedildi.
- Bildirimlerin gönderileceği doğrulanmış birincil hesap e-postası: `rezervixiletisim@gmail.com`. `cicekanareklam@gmail.com` bu GitHub hesabına ekli değil.
- GitHub, manuel başlattığın iş akışlarının tamamlanma durumunu e-posta ile gönderebilir; zamanlanmış iş akışları ise onları ilk oluşturan ya da cron ayarını son değiştiren kullanıcıya bildirim gönderir.

## 5. Çalıştırma

- İlk Genel bölüm: https://github.com/rezervix/cicekana-erp-motion/actions/workflows/sunum-erp-weekly-training.yml — Run workflow ile manuel başlatılır. Bu render için Gemini, ElevenLabs veya Drive API anahtarı gerekmez; ses dosyaları ve ekranlar önceden hazırlanmıştır. Artifact 7 gün saklanır.
- Sonraki modüller: https://github.com/rezervix/cicekana-erp-motion/actions/workflows/sunum-erp-module-training.yml — her pazar 00.30 Türkiye saatiyle otomatik çalışır. İlk bekleyen bölüm 20 Aralık 2026 tarihli Satış / Operasyon'dur. İstersen Run workflow ile module_id alanına bir bölüm kimliği girerek elle de başlatabilirsin.

## 6. Üretim güvenliği

- Browser demo oturumunu otomatik başlatır; kullanıcı parolasını sohbetten istemez.
- İlk oturumdan sonra tarayıcı yalnızca GET/HEAD/OPTIONS API isteklerine izin verir.
- Kayıt/silme/güncelleme, sipariş gönderme, stok hareketi ve ayar kaydetme yapılmaz.
- Modal ve form ekranları görüntülenir; form gönderilmez.
- Yetki gerektiren sayfalar açılmazsa capture-report.md dosyasında nedenleriyle işaretlenir.
- Tam ekran/ses/senaryo kapsamı doğrulanmadan Remotion render başlamaz.
- Sosyal medyada otomatik paylaşım yapılmaz.

API anahtarlarını sohbet üzerinden paylaşma. Yalnızca GitHub Secrets alanına doğrudan ekle.
