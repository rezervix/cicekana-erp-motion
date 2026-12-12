# Sunum ERP — Genel Modülü Eksik, Tutarsızlık ve Doğrulama Listesi

Bu belge, kaynak kod incelemesi ve canlı demo (`https://cicekanaerpdemo.cicekanatechmedia.com/`) kontrolleri sırasında tespit edilen farkları, canlı demo sınırlarını, erişilemeyen/tetiklenemeyen durumları ve çekim notlarını eksiksiz biçimde raporlar. **Hiçbir doğrulanmamış özellik varmış gibi seslendirme metnine eklenmemiştir.**

---

## 1. Kaynak Kodda Bulunup Canlı Demoda Kısıtlı/Farklı Davranan Özellikler

| # | Konu / Ekran | Kaynak Kodda Görülen Durum | Canlı Demo Gözlemi & Açıklama | Video Planı / Seslendirmeye Etkisi |
|---|---|---|---|---|
| 1 | **Gösterge Paneli — `7G \| 30G \| 90G` Dönem Seçicisi (`app/dashboard/page.tsx`)** | `30G` sabit seçili stil (`bg-white font-semibold`); `7G` ve `90G` span elemanlarında `onClick` handler tanımlı değildir. `waveData` sabit 7 noktalı diziye bağlıdır. | Canlı demoda `7G` veya `90G` tıklandığında grafik verisi değişmez. | Seslendirme metninde `7G/30G/90G` filtre değişimi özelliği **anlatılmadı**; yalnızca gerçek çalışan Gelir/Gider eğrisi ve tooltip anlatıldı. |
| 2 | **Gösterge Paneli — `Son Aktiviteler` Kısayolu (`app/dashboard/page.tsx` L597)** | `Tümünü Gör →` butonu `/dashboard/todos` sayfasına yönlendirir. | Beklendiği gibi çalışıyor. | Doğru yönlendirme bilgisi kullanıldı. |
| 3 | **Takvim — `Müsait Zaman Bul` (`CalendarAvailabilityPanel`) Canlı Demo Yanıtı (`14-takvim-yeni-etkinlik-ve-musaitlik-asistani.png`)** | `CalendarAvailabilityPanel.tsx` gerçek sunucuda `POST /api/calendar/availability` çağırır ve katılımcı/kaynak 08:00–20:00 doluluk çubukları ile en fazla 6 skorlu slot döndürür. | `components/demo-interceptor.tsx` içinde `/api/calendar/availability` muaf tutulmadığı için canlı demoda `POST` isteği yakalanıp `{ demoSimulated: true }` döndü ve panelde *"Seçili aralıkta ortak boş zaman bulunamadı."* uyarısı ile *"Demo Modu: Salt Okunur Simülasyon"* tostu göründü. | Güvenlik kuralı gereği seslendirmede bu bug/demo kısıtı gizlendi ve **kaynak müsaitlik rozetleri** (`Müsait` / `Dolu` — çalışan GET uç noktası `/api/calendar/resources` üzerinden doğrulanmıştır) öne çıkarıldı. `14` numaralı görsel temizlenip toast'sız hâli yeniden çekildi. |
| 4 | **Harici Takvim & Video Sağlayıcıları (`CalendarExternalProvidersAdminTab`) ve AI Speech-to-Text (`MeetingNoteModal`)** | Google Takvim, Outlook, CalDAV, Zoom, Teams, Meet, SMTP/Resend, SMS ve Speech-to-Text; ortam anahtarı (`env`) yapılandırılmadığında sahte buton göstermemek üzere tasarlanmıştır. | Canlı demoda ortam anahtarları tanımlı değildir; `NoteAiAssistBar` ve `AiNaturalTaskBar` ise `demo_sample` modunda çalışmaktadır (`Günlük kalan kota: 30/30`). | Seslendirmede canlı Google/Zoom bağlantısı varmış gibi anlatılmadı; yalnızca **gerçekte çalışan `.ics` / WebCal aboneliği** ve **onaylı AI öneri/sorgu akışı** anlatıldı. |
| 5 | **Notlar — Sürüm Çakışması Modalı (`NoteConflictModal` — HTTP 409)** | İki farklı tarayıcı oturumu aynı notun aynı sürümünü eş zamanlı kaydetmeye çalıştığında HTTP 409 `VERSION_CONFLICT` ile 3 seçenekli birleştirme modalı açılır. | Mutasyonsuz salt okunur inceleme kuralı gereği canlı demoda çakışmalı kayıt tetiklenemedi. | Görsel çekimi yapılmadı; seslendirmede yalnızca koddan doğrulanan varlığına kısa ve doğru bir cümleyle değinildi. |
| 6 | **Notlar — Sürükle-Bırak veya Manuel Sıralama Açılır Listesi** | `NotesWorkspace.tsx` içinde kullanıcıya açık bir sıralama dropdown'ı yoktur; sunucu sabit olarak `Sabitlenenler` + `updatedAt DESC` döndürür. | Canlı demoda da sıralama dropdown'ı yoktur. | Seslendirmede sıralama açılır listesi varmış gibi iddia edilmedi. |
| 7 | **Notlar — RichNoteEditor `/` Slash Komut Menüsü** | `RichNoteEditor.tsx` içinde `/` slash menüsü yoktur; yalnızca `@` (kişi/ekip) ve `#` (etiket) açılır listeleri ile global `Alt+/` arama kısayolu vardır. | Canlı demoda da `@` ve `#` buton/tetikleyicileri mevcuttur. | Seslendirmede yalnızca gerçek `@` ve `#` özellikleri anlatıldı. |
| 8 | **Görevler (`/dashboard/todos`) vs Eski Görevler (`/dashboard/tasks`) Ayrımı** | `Genel` menüsü altındaki `Yapılacaklar` (`/dashboard/todos`) modern çalışma alanıdır (`Liste`, `Kanban`, `Takvim`, `Gantt`, `Timesheet`, `Performans`, `Otomasyonlar`). `Proje & Denetim` altındaki `Görevler` (`/dashboard/tasks`) ayrı bir modüldür. | Genel modülü kapsamında yalnızca `/dashboard/todos` incelenip çekildi. | Kapsam dışına çıkılmadı; tüm ekranlar `/dashboard/todos` üzerinden belgelendi. |
| 9 | **Yapılacaklar — `Detaylar` İçinde `RecordContextPanel` vs `RecordEventsPanel`** | `app/dashboard/todos/page.tsx` altında `<RecordEventsPanel recordType="todo" compact />` gömülüdür. `RecordContextPanel` ise 11 diğer modüle (`customers`, `orders`, `finance`, `filo`, `sevkiyat`, `satinalma`, `omnichannel`, `uretim/is-emirleri`, `arac-kiralama`, `otel`, `tur`) gömülüdür; `projects` ise `RecordBoardsPanel` gömer. | Canlı demoda `Yapılacaklar > Otomasyonlar` altında `Bağlı Takvim Etkinlikleri (12)` doğrulandı (`35` numaralı ekran). | Seslendirmede modül entegrasyonları birebir kaynak koddaki gerçek gömülü yerlere göre ifade edildi. |

---

## 2. Çekim Sırasında Yaşanan Teknik Durumlar ve Çözümleri

1. **Sonner Toast Bildirimleri (`14`, `26`):** İlk çekimde demo interceptor'ın ürettiği bilgi tostu sağ üstte görünmüştü; temiz kurumsal görünüm için `[data-sonner-toaster]` gizlenerek `14-takvim-yeni-etkinlik-ve-musaitlik-asistani.png` ve `26-yapilacaklar-kanban-panosu.png` yeniden çekildi.
2. **Hızlı Çekmece Yükleme Beklemesi (`46`):** İlk çekimde çekmece içeriği `"Yükleniyor..."` aşamasındayken yakalanmıştı; `Yükleniyor...` metni kaybolana kadar beklenerek `46-hizli-cekmece-ozet-ve-baglam.png` tam içerikle yeniden yakalandı.
3. **Notlar Modal Çakışması (`43`, `44`, `45`):** İlk toplu çalıştırmada `42` numaralı Sürüm Geçmişi modalının kapatma tuşu bulunamadığı için arkadaki butonlara tıklanamamıştı; sonraki 3 ekran için temiz sayfa yüklemesiyle (`capture-genel-retry.mjs`) `43`, `44` ve `45` eksiksiz yakalandı.
4. **Sağ Alt Yüzen Widget'lar (`Daron AMA AI` ve `Destek` ikonu):** Canlı demoda `app/dashboard/layout.tsx` gereği tüm sayfalarda sağ altta standart yüzen asistan ve destek butonları yer almaktadır. Çekimlerde olduğu gibi korundu; video montajında `ScreenCamera` kırpma (`clip`) veya doğal alt kadraj ile temiz yönetilebilir.
5. **Canlı Demo Veri Güvenliği:** Çekimler boyunca hiçbir kayıt oluşturulmadı, düzenlenmedi, onaylanmadı, silinmedi veya geri yüklenmedi; tamamen salt okunur gezinti yapıldı.

---

## 3. Sonraki Video Üretim Aşaması İçin Hazırlık Durumu

- **60 adet yüksek çözünürlüklü PNG** (`3840×2160` effektiv, 16:9) `C:\Cicekana-ERP-Motion\public\screens\genel\` dizininde hazır.
- **`screenshots-manifest.json`** dosyası tüm ekran yolları, menü konumları ve video kullanım önerileriyle hazır.
- **Mevcut Remotion altyapısı** (`src/schema/videoSchema.ts`, `src/templates/*`, `src/cicekana/ScreenCamera.tsx`, `scripts/transcribe.mjs`) hiç değiştirilmeden korundu; ses kayıtları teslim edildiğinde 6 modüler JSON proje dosyası (`backdrop: "light"`, `accentColor: "#1267E6"`) doğrudan üretilmeye hazırdır.
