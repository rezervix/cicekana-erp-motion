# Sunum ERP — Genel Modülü Eksiksiz Envanteri

> **Kapsam:** Sunum ERP kaynak kodu (`C:\Users\!\Desktop\Sunum ERP`) ve canlı demo ortamı (`https://cicekanaerpdemo.cicekanatechmedia.com/`) üzerinden salt okunur doğrulama ile çıkarılmıştır.  
> **İnceleme Tarihi:** 10 Aralık 2026  
> **Ekran Görüntüsü Dizini:** `C:\Cicekana-ERP-Motion\public\screens\genel\` (60 adet `1920×1080 @2x` PNG + `screenshots-manifest.json`)

---

## 1. Marka Kimliği ve Görsel Tasarım Token'ları (Koddan Tespit Edilen Gerçek Değerler)

Sunum ERP'nin resmi tasarım sistemi `app/globals.css` ("Berrak Cam & Kurumsal Mavi") ve `styles/interface-presets.css` dosyalarından birebir tespit edilmiştir:

| Token / Kullanım | Hex / Değer | Açıklama |
|---|---|---|
| `--bg` (Ana Zemin) | `#FFFFFF` | Saf beyaz kart/tuval zemini — **YouTube eğitim videosunun temel arka planı** |
| `--page` (Sayfa Tuvali) | `#F6F8FB` | Çok açık kurumsal kırık beyaz |
| `--brand` (Ana Marka Mavisi) | `#1267E6` | Kurumsal Mavi — ana buton, aktif sekme, grafik ve vurgu rengi |
| `--blue` (Canlı Mavi) | `#1579F9` | Marka degrade bitiş rengi (`linear-gradient(135deg, #1267E6, #1579F9)`) |
| `--sky` (Gök Mavisi) | `#2A93F3` | İkincil grafik serisi, vurgu ve hafif parıltı rengi |
| `--navy` (Kurumsal Lacivert) | `#07254A` | Ana başlıklar, koyu kontrast rozetler ve Sunum Modu kontrol çubuğu |
| `--text` / `--text-2` / `--text-muted` | `#0B1B33` / `#33445E` / `#5B6B82` | Birincil, ikincil ve yardımcı metin hiyerarşisi |
| `--brand-soft` / `--brand-line` | `#EEF5FF` / `#BBD7FD` | Yumuşak mavi rozet ve kenarlık vurguları |
| `--line` / `--muted-bg` | `#E3E8F0` / `#F1F4F9` | Kart kenarlıkları ve pasif alan zeminleri |
| `--ok` / `--ok-fill` / `--ok-soft` | `#0B7A3E` / `#16A34A` / `#E7F6EC` | Olumlu durumlar (`Müsait`, `Onaylı`, `Tamamlandı`, `Senkron`) |
| `--warn` / `--warn-fill` / `--warn-soft` | `#9A5B00` / `#F5A524` / `#FFF4DC` | Uyarılar (`Bekliyor`, `Onay Bekliyor`, `Belki`, favori yıldızı) |
| `--bad` / `--bad-fill` / `--bad-soft` | `#C42B31` / `#E5484D` / `#FDECEC` | Kritik/hata (`Gecikti`, `Dolu`, `Aşırı Yüklü`, `Gizli Not`, Kritik Yol) |
| Tipografi | `Inter` (UI) + `Plus Jakarta Sans` (Video Display) | Mevcut `C:\Cicekana-ERP-Motion` altyapısında yüklü |
| Logo | `SunumLogo` (3 katmanlı izometrik mavi-beyaz plaka ikonu) + `public/assets/logo/cicekana-erp-logo.png` | `components/sunum-logo.tsx` ve `lib/config/brand.json` (`Sunum ERP`) |

> **Önemli Marka Notu:** Canlı demo ve `lib/config/brand.json` ürünü **Sunum ERP** (`Sunum ERP Yönetim Sistemleri A.Ş.`), video prodüksiyon projesi ise sağlayıcı şirketin **Çiçekana ERP** altyapısı olarak kurgulanmıştır. Video üretiminde canlı arayüzdeki gerçek renk paleti (`#FFFFFF` zemin + `#1267E6` / `#1579F9` / `#2A93F3` / `#07254A`) kullanılacaktır.

---

## 2. Genel Modülü Menü Ağacı ve Yönlendirme Haritası

Kaynak dosya: `app/dashboard/layout.tsx` (`id: "genel"`) ve `components/layout/erp-shell-chrome.tsx`.

```text
Genel (Sol İkon Rayı — IconDashboard)
├── 1. Özet — Gösterge Paneli                        [/dashboard]
│      ├── Üst KPI Şeridi (4 Metrik)
│      ├── Gelir / Gider Analizi & Harcama Dağılımı
│      ├── Rol Bazlı Lojistik Yönetim Özeti (5 Modül Kartı)
│      ├── Rol Bazlı Turizm & Ağırlama Sektörel Panosu (4 Modül Kartı)
│      ├── Operasyon Günlüğü (Son Aktiviteler)
│      └── Rapor İndir Modalı (UTF-8 CSV)
│
├── 2. Takvim                                        [/dashboard/takvim]
│      ├── Ana Sekme: Takvim (5 Görünüm: Gün, Hafta, Ay, Gündem, Kaynak / Kişi)
│      ├── Ana Sekme: Analiz (6 KPI, 4 Grafik Kartı, Excel/PDF)
│      ├── Sol Kenar Çubuğu (Mini Ay, Arama, Bugünkü Programım, Paylaşılan Takvimler, Hatırlatıcılar, Kayıtlı Filtreler, Kategoriler, Detay Filtreler)
│      ├── Modallar: Yeni/Hızlı Etkinlik + Müsaitlik Asistanı, Etkinlik Detayı (RSVP + Gündem/Tutanak + Zaman Kaydı + ERP Kaydı), Toplantı Şablonları, Paylaşım & Delegasyon & Onay, ICS/WebCal Abonelik, Tercihler & Çalışma Saatleri
│      ├── Yönetici Ayarları (7 Alt Sekme — 12 ERP Modülü Otomatik Senkronu, Webhook, Harici Sağlayıcılar)
│      └── Harici Kamusal Sayfa: Dış Katılımcı RSVP Daveti [/takvim/davet/[token]]
│
├── 3. Yapılacaklar (Yapılacaklar & Görev Yönetimi)  [/dashboard/todos]
│      ├── Üst Sekme 1: Genel Bakış (Hub — 6 KPI, 4 Liste, Ekip İş Yükü, Son Aktiviteler)
│      ├── Üst Sekme 2: Görevler (4 Görünüm: Liste, Kanban, Takvim, Gantt + CPM Kritik Yol)
│      │      ├── Doğal Dil AI Görev Çubuğu (AiNaturalTaskBar)
│      │      ├── Gelişmiş Filtreler & Kayıtlı Kişisel Görünümler
│      │      ├── Toplu İşlem Çubuğu (100 göreve kadar)
│      │      └── Görev Detay Yan Çekmecesi (Detaylar & Alt İşler, Zaman Takibi, Yorumlar, Aktivite)
│      ├── Üst Sekme 3: Zaman Çizelgesi (Timesheet — Günlük/Haftalık, Tahmini/Gerçek Sapma, Excel/PDF)
│      ├── Üst Sekme 4: Performans & İş Yükü (KPI Eşikleri, 6 KPI, Personel/Departman Kapasite Dengesi, Excel/PDF)
│      ├── Üst Sekme 5: Otomasyonlar (Kurallar, 8 Hazır Şablon, Çalışma Günlüğü, 3 Adımlı Kural Sihirbazı)
│      └── Sayfa Altı: Bağlı Takvim Etkinlikleri (RecordEventsPanel)
│
├── 4. Notlar (Notlar & Kurumsal Wiki)               [/dashboard/notes]
│      ├── Sol Sütun: 6 Görünüm + Hiyerarşik Klasörler & Wiki (Sürükle-Bırak) + Etiketler
│      ├── Orta Sütun: Vurgulu Tam Metin Arama + 5'li Gelişmiş Filtreler + Sayfalı Not Listesi
│      ├── Sağ Sütun: Eş Zamanlı Varlık, Zengin Metin Editörü (@/#, Tablo, Kontrol Listesi, Ekler) + AI Yardımcısı
│      └── Modallar: Şablondan Oluştur (8 Şablon + {{parametre}}), Şablon Kaydet, Sürüm Geçmişi & Diff, Paylaşım & Gizli Not (403), Nottan/Listeden Göreve Çevir, Sürüm Çakışması (HTTP 409), Çöp Kutusu (30 Gün Saklama)
│
├── 5. Beyaz Tahta (Akıllı Beyaz Tahta & Zihin Haritası) [/dashboard/beyaz-tahta]
│      ├── Hub Sayfası: 4 KPI, 7 Sekme, 8 Kategori, Arama, 24 Kurumsal Şablon Galerisi, Yeni Pano Modalı
│      └── Editör Tuvali [/dashboard/beyaz-tahta/[boardId]]
│             ├── 10 Nesne Tipi + Çerçeve/Slayt + Bölüm + Bağlantı Çizgileri + 20 Şekil Kütüphanesi
│             ├── Sol Araç Paleti (12 araç + Görsel/PDF + Şablonlar + Katmanlar), Alt Zoom & Mini Harita
│             ├── Sağ Denetçi (Özellikler, 17 Modüllü Çift Yönlü ERP Merkezi, @Mention Yorumlar, Bilgi/Geçmiş)
│             ├── Modallar: Komut Paleti (Ctrl+K), Şablon Galerisi, Paylaşım & 5 Rol, Versiyon & Diff Karşılaştırma, Dışa Aktar (PNG/SVG/PDF/JSON) & Kopyala
│             └── Tam Ekran Çerçeve Bazlı Sunum Modu & Odak Modu
│
└── 6. Genel Çalışma Kabuğu & Çapraz Üretkenlik Araçları (Tüm ERP Ekranlarında)
       ├── Hızlı Notlar & Görevler Çekmecesi (Sağ Kenar / Alt+K, Alt+N, Alt+G, Alt+/, ?)
       │      └── 4 Sekme: Özet, + Not, + Görev (Otomatik Sayfa Kayıt Bağlamı), Arama (Klasik + Doğal Dilde Sor AI)
       ├── Üst Çubuk: Bildirim Merkezi (Not & Görev Filtresi + 7 Tercih), Profil, Tarih/Saat
       └── Sol Ray Altı: Sistem & Çalışma Alanı Menüsü (Şube Değiştirme, Dil, 5 Arayüz Preset'i)
```

---

## 3. Alt Modül Bazında Özellik ve Bileşen Envanteri

### 3.1 Gösterge Paneli (Özet) — `/dashboard`

| Bileşen / Bölüm | Kaynak Dosya | Gerçek UI Öğeleri & İşlevleri | Ekran Görüntüsü |
|---|---|---|---|
| Üst Başlık & Yardım | `app/dashboard/page.tsx`, `contextual-help.tsx` | `Gösterge Paneli`, `?` Bağlamsal Yardım (Modül Rehberi), şube alt başlığı, `Rapor` butonu | `01`, `02` |
| Kutusuz KPI Şeridi | `app/dashboard/page.tsx` | `Toplam Müşteri` (`142`, `+12.4%`), `Aktif Projeler` (`28`, `+8.2%`), `Potansiyeller` (`45`, `+15.8%`), `Aylık Gelir` (`₺1.250.000`, `+18.6%`) | `01` |
| Gelir / Gider Analizi | `app/dashboard/page.tsx` | `₺770.000 Net Bilanço`, çift katmanlı spline alan grafiği (`Gelir` `#1267E6`, `Gider` `#2A93F3`), interaktif tooltip, `7G \| 30G \| 90G` görsel dönem seçicisi *(not: 05-eksik listesinde detaylandırıldığı üzere dönem seçicisi statiktir)* | `01` |
| Harcama Dağılımı | `app/dashboard/page.tsx` | `₺480.000`, animasyonlu yarım daire radyal gösterge (`%38 Gider / Ciro Oranı`) ve ilk 4 harcama kategorisi için 20 segmentli LED çubukları | `01` |
| Lojistik Yönetim Özeti | `LogisticsExecutiveSummarySection.tsx` | Yetkiye göre açılan 5 kart: `Depo & WMS`, `Satınalma & Tedarikçi`, `Sevkiyat & Rota (OTIF)`, `Araç & Filo`, `İade & RMA` + `Lojistik Raporları →` | `01`, `02`, `03` |
| Sektörel Yönetim Panosu | `TourismExecutiveSummarySection.tsx` | Yetkiye göre açılan 4 turizm kartı: `Araç Kiralama (Rent-a-Car)`, `Otel Yönetimi (Mini PMS)`, `Tur Operatörlüğü`, `B2B Partner Ağı` + `Sektör Detay Panosu` & `Birleşik Turizm Raporları` | `02`, `03` |
| Son Aktiviteler | `app/dashboard/page.tsx` | Kronolojik `Operasyon Günlüğü` ve `/dashboard/todos` sayfasına yönlendiren `Tümünü Gör →` butonu | `02`, `03` |
| Rapor İndir Modalı | `app/dashboard/page.tsx` | Şubenin tüm KPI, harcama ve aktivite özetini UTF-8 BOM `.csv` olarak indirme | `04` |
| Çalışma Kabuğu Araçları | `erp-shell-chrome.tsx`, `notification-panel.tsx` | Bildirim Merkezi (filtre + 7 tercih), Şube değiştirici (4 şube), çoklu dil, 5 arayüz teması (`Berrak Cam`, `Bento Stüdyo`, `Kurumsal Çerçeve`, `Buzlu Cam Konsol`, `Mekânsal Cam`) | `05`, `06` |

### 3.2 Takvim — `/dashboard/takvim` ve `/takvim/davet/[token]`

| Bileşen / Bölüm | Kaynak Dosya | Gerçek UI Öğeleri & İşlevleri | Ekran Görüntüsü |
|---|---|---|---|
| 5 Takvim Görünümü | `CalendarViews.tsx` | `Gün`, `Hafta`, `Ay`, `Gündem`, `Kaynak / Kişi` (`Kaynaklar` & `Kişi / Ekip`; `Saatlik (Gün)` & `Haftalık (7 Gün)`). Sürükle-bırak taşıma, alt kenardan 15 dk adımlı süre uzatma, boş slotta sürükleyerek hızlı oluşturma | `07`–`12` |
| Sol Kenar Çubuğu | `CalendarSidebar.tsx`, `CalendarMiniMonth.tsx` | ISO hafta numaralı Mini Ay, arama, `Bugünkü Programım` (Google Maps `Harita` linkli), `Paylaşılan & Ekip Takvimleri`, `Hatırlatıcılar` (`+15dk Ertele`/`Kapat`), `Kayıtlı Filtreler`, `Kategoriler` + `Finans, Hatırlatıcı ve Görevleri göster`, 5'li Detay Filtreler (Kişi, Kaynak, 10 ERP Modülü, Öncelik, Durum) | `07` |
| Etkinlik Detayı & Parça 2 | `CalendarEventDetailModal.tsx`, `CalendarEventPart2Sections.tsx` | Gizlilik maskeleme (`Meşgul`), ilişkili ERP kaydı (`Kayda Git` + gömülü Notlar/Görevler), RSVP (`Kabul/Belki/Reddet/Yeni Zaman Öner` + delege yanıtı + dış link kopyala), Gündem/Aksiyonlar (`Tutanak Oluştur`, `Göreve Çevir`), Zaman Kaydı, `+ Görev`/`+ Not`/`Teklif Hazırla`, `Toplantı Notu` (`MeetingNoteModal`), hızlı ±30 dk/+1 gün kaydırma | `13` |
| Yeni / Hızlı Etkinlik Formu | `CalendarEventFormModal.tsx`, `CalendarAvailabilityPanel.tsx` | `Alt+E` hızlı veya tam form; Şablon Uygula, `Başlık *`, zaman dilimi (11 dilim), `Müsait Zaman Bul` asistanı, canlı `Müsait/Dolu` rozetli kaynak rezervasyonu (çakışma bloklayıcı), RRULE tekrar motoru, 21 ERP kayıt türü bağlantısı, en fazla 5 hatırlatıcı, dosya ekleri | `14` |
| Toplantı Şablonları | `CalendarTemplatesModal.tsx` | Ortak/kişisel şablonlar, `{müşteri}`/`{tarih}` değişkenleri, varsayılan kaynak, bağlı not şablonu, gündem şablonu | `15` |
| Paylaşım, Delegasyon & Onay | `CalendarSharingAndApprovalsModal.tsx` | `Paylaşım & Delegasyon` (Kişi/Departman/Rol, 4 yetki: `free_busy`, `view_details`, `edit`, `delegate`, Yönetici Asistanı), `Bekleyen Onaylar (3)` (`Onayla`/`Reddet` + karar notu), `Onay Kuralları` (Admin) | `16`, `17` |
| ICS & WebCal Abonelik | `CalendarIcsModal.tsx` | `.ics` indir (gizlilik maskeli), salt okunur WebCal abonelik bağlantısı (yenile/iptal et), `.ics` içe aktarma (önizleme + UID mükerrer tespiti + onay) | `18` |
| Tercihler & Kategoriler | `CalendarPrefsModal.tsx` | Zaman dilimi, hafta başı, varsayılan görünüm, `Alt+` kısayol harfi, Web Push & günlük özet saati, haftalık çalışma saatleri, 10 kurumsal renkli kişisel/sistem kategorileri | `19` |
| Analiz (Raporlama) | `CalendarAnalyticsView.tsx` | 6 KPI (`317 Etkinlik`, `1166.5 sa`, `49 Mesai Dışı`, `9/27 İptal/Erteleme`, `%78.3 Davet Kabul`, `3 Onay Bekleyen`), Kişi/Ekip yükü, Kaynak doluluğu, Kategori/Modül dağılımı, RSVP & en yoğun gün/saat grafikleri, `Excel (.xlsx)` & `PDF Rapor` | `20`, `21` |
| Yönetici Ayarları | `CalendarAdminSettingsSection.tsx`, `CalendarPart2AdminTabs.tsx` | 7 alt sekme: Kategoriler, Kaynaklar (ERP Filo/Otel kaynak bağlama), Tatil Günleri, Varsayılan Çalışma Saatleri, **12 Modül Otomatik Senkronu** (`Görev` & `Sipariş` geri yazma izinli, diğer 10 modül salt okunur), HMAC-SHA256 Webhook & teslimat günlüğü, Harici Takvim & Video durumu | `22` |
| Dış Katılımcı RSVP | `app/takvim/davet/[token]/page.tsx` | Oturumsuz 256-bit token sayfası: `.ics indir`, not, `+ Yeni zaman öner`, `Kabul Et` / `Belki` / `Reddet` | `23` |

### 3.3 Yapılacaklar & Görev Yönetimi — `/dashboard/todos`

| Bileşen / Bölüm | Kaynak Dosya | Gerçek UI Öğeleri & İşlevleri | Ekran Görüntüsü |
|---|---|---|---|
| Görevler — 4 Görünüm | `TasksWorkspace.tsx`, `TaskListView.tsx`, `TaskKanbanView.tsx`, `TaskCalendarView.tsx`, `TaskGanttView.tsx` | 5 KPI (`121 Toplam`, `96 Açık`, `29 Geciken`, `14 Bekleyen/Bağımlı`, `25 Tamamlanan`), `Liste` (5 gruplama, 5 sıralama, 100 göreve kadar Toplu İşlem), `Kanban` (6 sütun + WIP limitleri + özel sütun ekleme + bağımlılık kilidi), `Takvim` (Ay/Hafta sürükle-bırak), `Gantt` (CPM Kritik Yol, FS/SS/FF/SF okları, `Yalnızca Bağımlı Zincirler`, klavye kaydırma, ihlal modalı) | `24`–`28` |
| Doğal Dil AI & Filtreler | `AiNaturalTaskBar.tsx`, `TasksWorkspace.tsx` | Türkçe doğal dil görev önerisi (`Görev Öner` → onaylı önizleme, gerçek kullanıcı eşleştirme, PII maskeleme, rıza/kota kapısı), `Detaylı` filtreler (Etiket, 19 ERP türü, vade aralığı), `Kayıtlı Görünümler` | `24`, `25` |
| Görev Detay Çekmecesi | `TaskDetailDrawer.tsx`, `TaskTimeTrackerSection.tsx` | 4 sekme: `Detaylar & Alt İşler` (`Başlık *`, 19 ERP kaydı, `Kaynak Not`, `AI Öneri Al`, Durum/Öncelik/Sorumlu, Tarihler, Tahmini Süre, Saatli/Günlük Acil Hatırlatıcı, Bekleme sebebi, Zengin Açıklama, Tekrarlayan Görev, Etiketler, Ekler, Alt Görevler, Çoklu Kontrol Listeleri, 4 tür Bağımlılık), `Zaman Takibi` (tek aktif canlı kronometre + elle giriş + sapma), `Yorumlar` (`@mention`), `Aktivite` | `29`, `30` |
| Genel Bakış (Hub) | `TaskOverviewHubView.tsx` | 6 KPI (`Bana Atanan`, `Geciken`, `Bugün`, `Yaklaşan 7 Gün`, `Okunmamış @Mention`, `Erişilebilir Not`), 4 özet kartı, `Ekip İş Yükü Özeti`, `Son Aktiviteler` | `31` |
| Zaman Çizelgesi | `TaskTimesheetView.tsx` | `Günlük`/`Haftalık` çizelge, ekip seçici, hızlı süre ekleme, `Görev Bazlı Tahmini / Gerçek Süre` sapma kartları, `Excel (.xlsx)` & `PDF (.pdf)` | `32` |
| Performans & İş Yükü | `TaskReportsView.tsx` | Ayarlanabilir `KPI Eşikleri` (DB kayıtlı + günlük Cron uyarısı), kırmızı uyarı bandı, 6 KPI, `Personel İş Yükü ve Kapasite Dengesi (Workload)`, `Departman Bazlı İş Yükü`, `Aylık Süre & Görev Eğilimi`, `Not & Görev Kullanım İstatistikleri`, `Excel` & `PDF` | `33`, `34` |
| Kural Tabanlı Otomasyonlar | `TaskAutomationsView.tsx` | `Kurallar (6)`, `Hazır Şablonlar (8)`, `Çalışma Günlüğü (14)` (idempotency & döngü korumalı), 3 adımlı `+ Yeni Kural Sihirbazı` (11 tetikleyici, 8 operatörlü koşullar, 5 aksiyon, `{degisken}` çipleri, kuru test önizleme) | `35`–`38` |
| Bağlı Takvim Paneli | `app/dashboard/todos/page.tsx`, `RecordEventsPanel.tsx` | Sayfa altında `Bağlı Takvim Etkinlikleri (12)` ve satır içi `+ Etkinlik Planla` | `35` |

### 3.4 Notlar & Kurumsal Wiki + ERP Geneli Hızlı Çekmece — `/dashboard/notes`

| Bileşen / Bölüm | Kaynak Dosya | Gerçek UI Öğeleri & İşlevleri | Ekran Görüntüsü |
|---|---|---|---|
| Sol Klasör & Wiki Ağacı | `FolderTreeSidebar.tsx` | 6 Görünüm (`Tüm Notlar`, `Sabitlenenler`, `Benimle Paylaşılanlar`, `Takip Ettiklerim`, `Arşiv`, `Çöp Kutusu`), sınırsız hiyerarşik `Klasörler & Wiki` (sürükle-bırak taşıma), 12+ renkli `#Etiket` | `39` |
| Orta Arama & Filtreli Liste | `NotesWorkspace.tsx` | 5 alanda (Başlık, İçerik, Etiket, Klasör, Ek Dosya) sarı vurgulu tam metin arama, 5'li `Gelişmiş Filtreler`, sabitlenmiş/diğer ayrımı, sayfalama (`20/sayfa`) | `39`, `40` |
| Sağ Editör & AI Yardımcısı | `RichNoteEditor.tsx`, `NoteAiAssistBar.tsx` | Eş zamanlı varlık (`presence`), XSS-temiz Zengin Metin Editörü (H1–H3, biçimlendirme, listeler, interaktif kontrol listesi, 3×2 tablo, alıntı, kod, bağlantı, görsel/dosya, `@`/`#` açılır listeleri, `Görev Oluştur`, `Listeyi Göreve Çevir`), `AI Yardımcısı` (`Özetle`, `Aksiyon Maddelerini Çıkar`, `30/30` kota, PII maskeleme, gizli not onayı), `Bu Nottan Üretilen Görevler`, `Ek Dosyalar` | `39` |
| Şablonlar | `TemplatePickerModal.tsx` | 8 kurumsal şablon, bağlı ERP kaydından otomatik dolan `{{parametre}}` alanları, `Canlı Önizleme`, mevcut notu `Şablon Olarak Kaydet` | `41` |
| Sürüm Geçmişi & Çakışma | `NoteVersionHistoryModal.tsx`, `NoteConflictModal.tsx` | Tüm sürümler (`v1–v5`), LCS tabanlı yeşil/kırmızı satır farkı (`+7 / -3`), `Geri Dön`; eş zamanlı kayıtta HTTP 409 3 seçenekli çakışma çözümü | `42` |
| Paylaşım & Gizli Not | `NoteShareModal.tsx` | 6 görünürlük kapsamı, `Gizli Not` (403 koruma kilidi), Kişi/Departman/Rol bazlı 4 yetkili ve son geçerlilik tarihli özel paylaşımlar | `43` |
| Nottan Göreve Dönüştürme | `NoteToTaskModal.tsx` | Seçili metinden tekil veya işaretsiz kontrol listesi maddelerinden toplu görev üretimi; kaynak not, bağlı ERP kaydı ve not takipçilerini otomatik devralır | `44` |
| Çöp Kutusu & Saklama | `NotesWorkspace.tsx` | Ayarlanabilir saklama süresi (varsayılan `30 gün`), not bazlı geri sayım, `Geri Yükle`, `Kalıcı Sil`, `Süresi Dolanları Kalıcı Sil` | `45` |
| ERP Geneli Hızlı Çekmece | `NotesTasksQuickDrawer.tsx`, `ShortcutHelpModal.tsx` | Tüm ERP ekranlarında sağ kenar `Not & Görev` kulakçığı ve 5 özelleştirilebilir kısayol (`Alt+K`, `Alt+N`, `Alt+G`, `Alt+/`, `?`); otomatik sayfa ERP kayıt bağlamı (`Bağla`), `Özet`, `+ Not`, `+ Görev`, `Arama` (`Klasik Arama` + 6 yetki denetimli araçla `Doğal Dilde Sor (AI)`) | `46`, `47`, `48` |

### 3.5 Akıllı Beyaz Tahta & Zihin Haritası — `/dashboard/beyaz-tahta` ve `/dashboard/beyaz-tahta/[boardId]`

| Bileşen / Bölüm | Kaynak Dosya | Gerçek UI Öğeleri & İşlevleri | Ekran Görüntüsü |
|---|---|---|---|
| Beyaz Tahta Hub | `app/dashboard/beyaz-tahta/page.tsx` | 4 KPI (`Aktif Panolar`, `Favori Panolar`, `Görsel Nesne`, `Canlı ERP Bağlantısı`), 7 sekme, 8 kategori, arama, favori/çoğalt/sil, `Şablonlardan Oluştur (24)`, `Yeni Pano Oluştur` (proje/müşteri bağlantılı) | `49`, `50`, `51` |
| Sonsuz Tuval & Araçlar | `WhiteboardEditor.tsx`, `CanvasStage.tsx`, `ObjectRenderer.tsx`, `Minimap.tsx` | GPU sonsuz tuval (`%12–%400` zoom, `Space`/Pan, akıllı hizalama kılavuzları, 8 tutamaç + 15° döndürme, 4 bağlantı portu), 10 nesne tipi (`Yapışkan Not`, `Metin`, `20 Şekil/Akış Şeması`, `Zihin Haritası Düğümü`, `Canlı ERP Kartı`, `Tablo`, `Kontrol Listesi`, `Görsel`, `Dosya`, `Serbest Çizim`) + `Çerçeve/Slayt` + `Bölüm`, 90 adımlık Geri Al/Yinele, 480 ms oto-kayıt, canlı SSE iş birliği, 3 köşeli `Mini Harita`, `Ctrl+K` Komut Paleti, `Ctrl+F` Pano İçi Arama | `52`, `56`, `57` |
| Sağ Denetçi & 17 ERP Modülü | `InspectorPanel.tsx`, `lib/whiteboard/erpIntegration.ts` | 4 sekme: `Özellikler` (nesne, zihin haritası dal/otomatik yerleşim/16 ikon, tablo satır-sütun-birleştirme, görsel kırpma, bağlantı oku/stili), **`ERP` (17 ERP varlık türüyle çift yönlü SHA-256 senkron, `ERP'den Çek`/`ERP'ye Gönder`, 7 tür yeni ERP kaydı üretme + finans/teklif onay koruması, `Proje Görevlerini Panoya Aktar`)**, `Yorum` (`@mention` bildirimli zincir), `Bilgi` (revizyon + son 25 geçmiş kaydı) | `53`, `54`, `56` |
| Katmanlar & Odak & Sunum | `LayersPanel.tsx`, `BoardModals.tsx` | Sınırsız `Katmanlar (L)` (gizle/kilitle/sırala/nesne taşı), `Odak Modu`, tüm panelleri gizleyen çerçeve bazlı tam ekran **`Sunum Modu`** (`1/2` slayt çubuğu, ok tuşları, pano geçişi) | `54`, `58` |
| Versiyon, Paylaşım & Dışa Aktar | `BoardModals.tsx` | Adlandırılmış snapshot + `İki Versiyonu Karşılaştır` renkli diff (`+6 Eklenen Nesne`) + otomatik yedekli `Geri Yükle`; 6 erişim kapsamı & 5 rol (`Görüntüleyici`…`Pano Yöneticisi`); 2x `PNG`, `SVG`, A4 `PDF`, `JSON Yedek/İçe Aktar`, `Yazdırma`, `Başka Panoya Kopyala` | `55`, `59`, `60` |

---

## 4. Genel Modülü İçi ve Diğer ERP Modülleriyle Bağlantı Matrisi

| Kaynak | Hedef | Gerçekleştirilen İş Akışı |
|---|---|---|
| **Gösterge Paneli** | Lojistik, Turizm, Yapılacaklar | Rol bazlı 9 sektörel özet kartından ilgili modüle ve `Son Aktiviteler → Tümünü Gör` ile Yapılacaklar'a tek tık geçiş |
| **Takvim** | Notlar & Yapılacaklar | Toplantı detayında `Tutanak Oluştur` / `Toplantı Notu` → Notlar; gündem maddesinde `Göreve Çevir` & `+ Görev Oluştur` → Yapılacaklar; `Zaman Kaydı Oluştur` → Timesheet |
| **Takvim (Otomatik Senkron)** | 12 ERP Modülü | Görev, Sipariş, Finans/Fatura/Çek/Kredi, Satın Alma (PO), Sevkiyat, Araç Belge/Bakım, İade (RMA), İzin, Rent-a-Car, Otel, Tur kayıtlarının tarihlerini tek takvimde toplama (`RecordEventsPanel` 8 modülde gömülü) |
| **Notlar** | Yapılacaklar & 19 ERP Modülü | `Görev Oluştur` / `Listeyi Göreve Çevir` / `AI Aksiyon Çıkar` → bağlı ERP kaydı ve takipçilerle birlikte çift yönlü bağlı görev üretme; `RecordContextPanel` 11 ERP modülünde gömülü |
| **Yapılacaklar** | 19 ERP Modülü & Otomasyon | Filo hasar, fatura vade, RMA onay, otel check-out, PO gecikme, arıza iş emri olaylarından otomatik görev/not/bildirim üretme |
| **Beyaz Tahta** | 17 ERP Varlık Türü | Canlı `erp_card` çift yönlü senkronu, yapışkan not / kontrol listesini ERP görevine dönüştürme, proje görevlerini panoya aktarma; `RecordBoardsPanel` Müşteriler ve Projeler ekranlarına gömülü |
| **Hızlı Çekmece (`Alt+K`)** | Tüm `/dashboard/*` Ekranları | Açık ERP ekranının aktif kaydını otomatik algılayıp bağlayarak ekran değiştirmeden not/görev oluşturma ve birleşik arama |
