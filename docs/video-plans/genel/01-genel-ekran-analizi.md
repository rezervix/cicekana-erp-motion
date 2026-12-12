# Sunum ERP — Genel Modülü Ayrıntılı Teknik ve İşlevsel Ekran Analizi

Bu belge, Sunum ERP'nin **Genel** modülü altındaki her ekranın hangi iş problemini çözdüğünü, kullanıcının nasıl ulaştığını, alanların ve zorunlu bilgilerin ne işe yaradığını, butonların hangi sonuçları doğurduğunu ve ekranlar arası uçtan uca iş akışlarını kaynak kod ve canlı demo doğrulamasıyla belgeler.

---

## 1. Gösterge Paneli (Özet) ve Genel Çalışma Kabuğu

**Menü Yolu:** Sol ikon rayı → `Genel` → Üst sekme `Özet` (`/dashboard`)  
**İlgili Ekranlar:** `01`–`06`

### 1.1 Çözdüğü İhtiyaç ve Operasyonel Fayda
Yöneticiler ve şube sorumluları güne başladıklarında CRM, finans, proje, lojistik ve turizm modüllerini tek tek dolaşmadan şubenin anlık sağlığını tek ekranda görmek ister. Gösterge Paneli, hem finansal nabzı hem de kullanıcının yetkili olduğu sektörel operasyonları (Lojistik & Turizm) tek bir kontrol merkezinde toplar.

### 1.2 Ekran Alanları, Etkileşimler ve Sonuçları
1. **Üst Başlık ve Bağlamsal Yardım (`?`):** Aktif şube adını (`Merkez Şube (İstanbul Levent)`) gösterir. `?` ikonuna tıklandığında ilgili sayfanın kısa kullanım rehberi ve `Rehberi Başlat` aksiyonu açılır.
2. **Kutusuz Üst KPI Şeridi (4 Temel Metrik):** `Toplam Müşteri`, `Aktif Projeler`, `Potansiyeller` ve `Aylık Gelir` rakamları animasyonlu sayaç ve dönem değişim rozetleriyle sunulur. Şube değiştirildiğinde (`/api/stats?branchId=...`) bu veriler şube bazlı güncellenir.
3. **Gelir / Gider Analizi Kartı:** `Net Bilanço` (`Aylık Gelir - Aylık Gider`, canlı demoda `₺770.000`) başlığı altında çift katmanlı eğri alan grafiği yer alır. Fare grafiğin üzerinde gezdirildiğinde her dönem için Gelir, Gider ve Net Fark tutarını gösteren cam tooltip açılır. *(Not: Sağ üstteki `7G | 30G | 90G` kapsülü mevcut sürümde görsel gösterge niteliğindedir; 05 numaralı doğrulama raporunda belirtilmiştir.)*
4. **Harcama Dağılımı Kartı:** Toplam aylık gideri (`₺480.000`), yarım daire radyal göstergede `Gider / Ciro Oranı`nı (`%38`) ve en yüksek 4 gider kalemini 20 segmentli LED barlarla görselleştirir.
5. **Rol Bazlı Lojistik Yönetim Özeti:** Kullanıcının izinli olduğu lojistik alt modüllerini dinamik getirir (`Depo & WMS`, `Satınalma & Tedarikçi`, `Sevkiyat & Rota`, `Araç & Filo`, `İade & RMA`). Her kart tıklanabilir bir köprüdür; örneğin `5 geciken` PO veya `4 bakım/arıza` uyarısı gören yönetici karta tıklayarak doğrudan ilgili operasyon ekranına iner.
6. **Rol Bazlı Sektörel Yönetim Panosu (Turizm & Ağırlama):** `Araç Kiralama (Rent-a-Car)`, `Otel Yönetimi (Mini PMS)`, `Tur Operatörlüğü` ve `B2B Partner Ağı` anlık doluluk/gelir/alacak özetlerini sunar ve tek tıkla detay/rapor ekranlarına açılır.
7. **Son Aktiviteler (Operasyon Günlüğü):** Şubedeki son hareketleri tür rozeti ve zaman damgasıyla listeler. `Tümünü Gör →` butonu doğrudan `/dashboard/todos` ekranına yönlendirir.
8. **Rapor İndir Modalı (`Rapor` butonu):** Zorunlu alan gerektirmez; `İndir` tıklandığında aktif şubenin tüm KPI, gider kalemleri ve son aktivitelerini Excel'de Türkçe karakter bozulmadan açılan UTF-8 BOM `sube_rapor_<kod>.csv` dosyası olarak bilgisayara indirir.
9. **Genel Çalışma Kabuğu (`05`, `06`):**
   - **Bildirim Merkezi (Sağ Üst Zil):** Okunmamış bildirimleri gösterir; `Tümü / Not & Görev / Diğer` filtresi, `Tümünü oku` ve dişli ikonundan 7 kalemli bildirim tercihi ayarı sunar.
   - **Sistem & Çalışma Alanı Menüsü (Sol Alt Dişli):** `Şube` seçimiyle tüm ERP verisi anında seçilen şubeye izole olur; `Dil` seçimi çok dilli arayüzü değiştirir; `Görünüm ve Arayüz` ise 5 kurumsal yerleşim preset'ine (`Berrak Cam`, `Bento Stüdyo`, `Kurumsal Çerçeve`, `Buzlu Cam Konsol`, `Mekânsal Cam`) erişim verir.

### 1.3 Ön Koşul
Özet kartlarının dolu gelmesi için ilgili modüllerde (`Müşteriler`, `Finans`, `Lojistik`, `Turizm`) kayıt bulunması ve kullanıcının rol yetkisine sahip olması gerekir.

---

## 2. Takvim Modülü

**Menü Yolu:** `Genel` → `Takvim` (`/dashboard/takvim`) ve harici `/takvim/davet/[token]`  
**İlgili Ekranlar:** `07`–`23`

### 2.1 Çözdüğü İhtiyaç ve Operasyonel Fayda
Ekiplerin toplantıları kişisel takvimlerde, araç/oda rezervasyonları Excel'de, fatura/sevkiyat/belge vadeleri ise farklı ERP ekranlarında dağınık kaldığında çifte rezervasyonlar, unutulan ödemeler ve verimsiz toplantı çakışmaları yaşanır. Sunum ERP Takvim modülü, kişisel/ekip planlamasını, fiziksel kaynak rezervasyonunu ve **12 ERP modülünün tüm kritik tarihlerini** tek çakışma korumalı zaman motorunda birleştirir.

### 2.2 Ana Ekran, 5 Görünüm ve Sol Kenar Çubuğu (`07`–`12`)
- **Sol Kenar Çubuğu:**
  - *Mini Ay:* ISO hafta numaralarıyla hızlı tarih geçişi; etkinlikli günler nokta, tatiller sarı zeminle işaretlidir.
  - *Arama:* Başlık, konum veya müşteri adına göre canlı süzme.
  - *Bugünkü Programım:* Saha ve müşteri ziyaretleri için tek tıkla Google Maps açan `Harita` bağlantılı günlük özet.
  - *Paylaşılan & Ekip Takvimleri:* Asistan/delege veya paylaşılmış ekip takvimlerini tek onay kutusuyla kendi takviminizin üzerine bindirip kaldırma.
  - *Hatırlatıcılar:* Yaklaşan toplantılar için `+15dk Ertele` veya `Kapat` aksiyonu.
  - *Kayıtlı Filtreler & Kategoriler:* Sık kullanılan filtre kombinasyonlarını isimlendirip kaydetme; `Finans, Hatırlatıcı ve Görevleri göster` kutusuyla tahsilat/ödeme ve içerik takvimi kayıtlarını birleştirme.
  - *Kişi, Kaynak ve Detay Filtreleri:* Personel, oda/araç/ekipman, 10 ERP modülü, öncelik ve durum filtresi.
- **5 Görünüm:**
  1. **Gün (`08`):** 30 dakikalık slotlarla yoğun günlük takip; çalışma saatleri dışı gölgeli, kırmızı "Şu An" çizgisi canlı.
  2. **Hafta (`07`):** 7 günlük çalışma planı; etkinlikler sürükle-bırak ile taşınabilir, alt kenardan 15 dk adımlarla uzatılabilir, boş alanda sürüklenerek doğrudan hızlı etkinlik açılabilir.
  3. **Ay (`09`):** 6 haftalık kuşbakışı görünüm, çok günlü şeritler, resmi tatil ve personel izin rozetleri (`+N daha` gün detayına yakınlaştırır).
  4. **Gündem (`10`):** 30 günlük kronolojik liste; finansal tutarlar (`₺`), video linki ve ilişkili ERP kayıtları tek satırda okunur.
  5. **Kaynak / Kişi (`11`, `12`):** `Kaynaklar` modunda toplantı odası, filo aracı ve ekipmanların saatlik/haftalık doluluğunu; `Kişi / Ekip` modunda tüm ekibin yan yana programını ve izinlerini gösterir. Çakışan hücre kırmızı `Çakışma` uyarısı verir.

### 2.3 Etkinlik Oluşturma, Çakışma Koruması ve Müsaitlik Asistanı (`14`)
- **Açılış:** `+ Etkinlik` (`Alt+E` kısayolu) veya takvim üzerinde boş zamana tıklama/sürükleme.
- **Zorunlu Alanlar:** `Başlık *` ve `Başlangıç Tarihi` (otomatik dolar).
- **İş Akışı Sırası:**
  1. İstenirse `Şablon Uygula` seçilir (başlık, süre, kategori, kaynak ve gündem otomatik dolar).
  2. Tarih/saat veya `Tüm gün etkinliği` ve zaman dilimi (11 seçenek) ayarlanır.
  3. `Müsait Zaman Bul` ile katılımcıların ve kaynakların 08:00–20:00 doluluk çubukları ve en uygun ortak saat önerileri görüntülenir *(canlı demo notu: `05` numaralı belgede detaylandırılmıştır)*.
  4. `Kaynak Rezervasyonu` altında her oda/araç/ekipmanın yanında canlı yeşil `Müsait` veya kırmızı `Dolu` rozeti görünür. **Çakışan kaynak seçilirse sistem kırmızı bloklayıcı uyarı verir ve `Etkinliği Oluştur` butonunu kilitler.** Kişi çakışması veya mesai dışı durumlarda ise sarı uyarı vererek kullanıcıya karar hakkı bırakır.
  5. Gerekiyorsa `Tekrar Kuralı` (Günlük/Haftalık/Aylık/Yıllık, belirli günler veya ayın N. haftası), `Konum` (`Haritada aç`), `Video Toplantı Bağlantısı`, `Öncelik/Durum/Görünürlük/Meşguliyet`, iç/dış `Katılımcılar` (`Zorunlu`/`İsteğe bağlı`), **21 ERP kayıt türünden** biri, en fazla 5 çok kanallı `Hatırlatıcı` ve dosya ekleri tanımlanır.
  6. **Sonuç:** Kayıt takvime düşer; onay kuralı tanımlı bir salon veya yönetici takvimi seçildiyse `Onay Bekliyor` durumuna geçerek onaylayıcıya bildirim gider.

### 2.4 Etkinlik Detayı, Toplantıdan İş Üretme ve Dış RSVP (`13`, `23`)
- **Etkinlik Detayı (`13`):** Özel (`private`) etkinlikler yetkisiz kullanıcılara yalnızca `"Meşgul"` bloğu olarak maskelenir. Yetkili görünümde:
  - **RSVP:** `Kabul`, `Belki`, `Reddet`, `Yeni Zaman Öner` (asistan/delege iseniz yönetici adına yanıtlayabilirsiniz). Dış katılımcı için tek tıkla 256-bit token'lı davet linki kopyalanır.
  - **Dış Katılımcı RSVP Sayfası (`23`):** Müşteri veya tedarikçi ERP hesabı olmadan linki açar; `.ics indir` ile kendi takvimine ekler, not yazarak `Kabul Et / Belki / Reddet` veya `+ Yeni zaman öner` ile yanıt verir. Yanıt anında ERP takvimine ve bildirimlere işlenir.
  - **Gündem, Tutanak ve Aksiyonlar:** Gündem maddesi eklenip süre/sorumlu atanır; tek tıkla **`Göreve Çevir`** (Yapılacaklar'a bağlı Todo üretir) veya **`Tutanak Oluştur`** (Notlar modülünde toplantı tutanağı oluşturur) çalıştırılır.
  - **Zaman Kaydı ve Kısayollar:** Toplantı süresi tek tıkla **`Zaman Kaydı Oluştur`** ile Timesheet'e aktarılır; alt şeritte `+ Görev Oluştur`, `+ Not Oluştur`, `Teklif Hazırla` ve AI destekli `Toplantı Notu` yer alır.

### 2.5 Şablonlar, Paylaşım/Onay, ICS, Tercihler, Analiz ve Yönetici Senkronu (`15`–`22`)
- **Toplantı Şablonları (`15`):** `Şablon Adı *` ve `Varsayılan Başlık *` zorunludur; `{müşteri}` ve `{tarih}` yer tutucuları ile standart müşteri/sprint/yönetim toplantılarını tek tıkla başlatır.
- **Paylaşım, Delegasyon & Onay (`16`, `17`):** 4 yetki seviyesi (`Meşgul/Müsait`, `Detay Gör`, `Düzenle`, `Delege`) ile Yönetici–Asistan delegasyonu kurulur. `Bekleyen Onaylar` sekmesinde yöneticiler kaynak/takvim taleplerini karar notuyla `Onayla`/`Reddet` yapar; `Onay Kuralları` sekmesinde yeni kurallar tanımlanır.
- **ICS / WebCal (`18`):** Tarih aralıklı `.ics` dışa aktarma, UID çakışma önizlemeli `.ics` içe aktarma ve özel etkinlikleri otomatik `"Meşgul"` maskeleyen salt okunur WebCal abonelik bağlantısı sunar.
- **Tercihler (`19`):** Kişisel zaman dilimi, hafta başı, varsayılan görünüm, özelleştirilebilir `Alt+E` kısayolu, Web Push/günlük özet saati ve kişisel mesai saatleri tanımlanır.
- **Analiz (`20`, `21`):** 6 yönetici KPI'ı, kişi/ekip toplantı saati yükü, oda/araç doluluk oranı, kategori/modül dağılımı, RSVP oranları ve en yoğun gün/saat grafiklerini sunar; `Excel (.xlsx)` ve `PDF Rapor` indirilir.
- **Yönetici Ayarları — 12 Modül Otomatik Senkronu (`22`):** Görev, Sipariş, Fatura/Finans, Satın Alma, Sevkiyat, Araç Belge/Bakım, İade (RMA), İzin, Rent-a-Car, Otel ve Tur kayıtlarının tarihleri tek tuşla takvime yansıtılır. Güvenlik için yalnızca `Görev` ve `Sipariş` için kontrollü `Geri Yazma İzni` açılabilir (takvimden sürüklenince onay sorar); diğer 10 modül daima `Salt Okunur` korunur. Ayrıca HMAC-SHA256 imzalı `Webhook & Olaylar` ve `Harici Takvim & Video` entegrasyon durumu yönetilir.

---

## 3. Yapılacaklar & Görev Yönetimi

**Menü Yolu:** `Genel` → `Yapılacaklar` (`/dashboard/todos`)  
**İlgili Ekranlar:** `24`–`38`

### 3.1 Çözdüğü İhtiyaç ve Operasyonel Fayda
İşletmelerde günlük işler WhatsApp mesajlarında, e-postalarda ve farklı departman tablolarında kaybolduğunda hangi işin geciktiği, hangi görevin diğerini kilitlediği ve hangi personelin kapasitesinin aştığı görülmez. Yapılacaklar modülü basit bir yapılacaklar listesinin çok ötesinde; **4 farklı görsel görünüm, CPM kritik yollu Gantt, canlı zaman takibi, ekip kapasite raporu ve kural tabanlı ERP otomasyon motoru** sunar.

### 3.2 Çalışma Alanı Sekmeleri ve 4 Görev Görünümü (`24`–`28`, `31`)
1. **Genel Bakış (Hub — `31`):** Kullanıcının sabah ilk bakacağı kişisel ve yönetici özeti. 6 KPI (`Bana Atanan`, `Geciken`, `Bugün`, `Yaklaşan 7 Gün`, `Okunmamış @Mention`, `Erişilebilir Not`), 4 odak listesi, yöneticiler için `Ekip İş Yükü Özeti` ve `Son Aktiviteler` tek ekrandadır.
2. **Görevler — Liste (`24`, `25`):**
   - Üst 5 KPI kartından `Geciken` ve `Bekleyen / Bağımlı` kartları tıklanabilir hızlı filtredir.
   - `AiNaturalTaskBar` (Doğal Dil Görev Çubuğu): Örn. `"Burak'a yarın müşteri teklifi hazırlat, acil"` yazıldığında sistem gerçek kullanıcı listesinden sorumluyu, önceliği ve vadeyi ayrıştırır; **asla otomatik kaydetmez**, düzenlenebilir onay kartı açar.
   - `Detaylı` filtre satırı etiket, **19 ERP kayıt türü** ve vade aralığıyla süzme yapar; `Görünüm Kaydet` ile kişisel filtre+sıralama kombinasyonu (`Acil ve Geciken İşler` vb.) tek tıkla tekrar çağrılmak üzere kaydedilir.
   - 5 gruplama (`Durum`, `Sorumlu`, `Öncelik`, `Bağlı Kayıt`, `Yok`), 5 sıralama ve **100 göreve kadar Toplu İşlem Çubuğu** (Durum, Öncelik, Sorumlu, Etiket, Arşivle, Sil) içerir.
3. **Görevler — Kanban (`26`):** 6 aşamalı sürükle-bırak pano (`Yapılacak`, `Planlandı`, `Devam Ediyor`, `Beklemede`, `İncelemede`, `Tamamlandı`). `Devam Ediyor` (limit 6) ve `İncelemede` (limit 4) sütunlarında WIP aşımı kırmızı sayaçla (`36/6`) uyarır. Kartlarda bağlı ERP kaydı çipi, alt görev ilerleme çubuğu ve gecikme/bağımlılık rozeti görünür. Öncül bağımlılığı bitmemiş bir kart ileri taşınırsa sistem bloklayıp yöneticiye onay penceresi çıkarır. Yetkili kullanıcılar `+ Yeni Durum Sütunu` ekleyebilir.
4. **Görevler — Takvim (`27`):** Görevleri ay/hafta ızgarasında vade gününe göre gösterir; sürükle-bırak ile vade güncellenir, gün hücresindeki `+` ile hızlı görev eklenir.
5. **Görevler — Gantt & Kritik Yol (`28`):** `Gün / Hafta / Ay` ölçeği, `Kritik Yol` kırmızı vurgusu (CPM ileri/geri geçiş hesaplaması), `Yalnızca Bağımlı Zincirler` filtresi ve 4 tür bağımlılık oku (`FS`, `SS`, `FF`, `SF`) sunar. Çubuklar sürüklenerek veya kenardan uzatılarak yeniden tarihlenir; bağımlılık tarih kısıtı ihlal edilirse `Bağımlılık Kısıtı İhlali` uyarı penceresi açılır.

### 3.3 Görev Detay Çekmecesi ve Zaman Takibi (`29`, `30`)
- **Zorunlu Alan:** Yalnızca `Görev başlığı *`. (Ayrıca `Başlangıç Tarihi > Bitiş Tarihi` ve döngüsel bağımlılık sunucu tarafında engellenir.)
- **`Detaylar & Alt İşler` (`29`):** 19 ERP kayıt türünden birine bağlama (`Araç: 34 SNR 808` vb.), varsa `Kaynak Not` bağlantısı, ekip iş yükünü gözeterek sorumlu/öncelik/süre öneren **`AI Öneri Al`**, durum/öncelik/sorumlu/tarihler/tahmini süre, `Saatli Hatırlatıcı`, acil görevlerde `Günlük acil hatırlatma`, dış onay için `Görev beklemede` sebebi, `@`/`#` destekli Zengin Açıklama, `Tekrarlayan Görev` (Günlük/Haftalık/Aylık/Yıllık/Özel + tekil/seri kapsamı), etiketler, ek dosyalar, **Alt Görevler** (yüzde ilerlemeli, üst kaydı miras alır), **Çoklu Kontrol Listeleri** ve **Öncül/Ardıl Görev Bağımlılıkları**.
- **`Zaman Takibi` (`30`):** Tek aktif zamanlayıcı korumalı canlı kronometre (`Başlat / Duraklat / Devam Et / Durdur & Kaydet` — başka görevde sayaç açıksa `Öncekini Durdurup Başlat` sunar), `Gerçekleşen / Tahmini` sapma çubuğu, `+ Elle Süre Gir` (faturalanabilir işaretli) ve düzenlenebilir zaman kayıt geçmişi.
- **`Yorumlar` & `Aktivite`:** `@kullanıcı` bildirimli yorum akışı ve görevin tüm durum/atama/bağımlılık denetim kaydı.

### 3.4 Zaman Çizelgesi, Performans & İş Yükü ve Otomasyon Motoru (`32`–`38`)
- **Zaman Çizelgesi (`32`):** Günlük/Haftalık efor dökümü, ekip üyesi seçimi, hızlı süre girişi, sağda `Görev Bazlı Tahmini / Gerçek Süre` bütçe sapma kartları ve tek tık `Excel (.xlsx)` / `PDF (.pdf)` dışa aktarımı.
- **Performans & İş Yükü (`33`, `34`):** Yöneticiler `KPI Eşikleri` panelinden minimum tamamlanma, zamanında tamamlama, maksimum geciken, haftalık kapasite (`40 sa`) ve aşırı yük eşiğini (`%90`) belirler. Eşik aşıldığında kırmızı uyarı bandı çıkar ve günlük Cron bildirimi üretilir. `Personel İş Yükü ve Kapasite Dengesi` tablosu kimin `Aşırı Yüklü` (`%206`, `%180`), kimin `Dengeli` veya `Düşük Yük / Boşta` olduğunu anında göstererek iş dağılımını optimize eder.
- **Kural Tabanlı Otomasyonlar (`35`–`38`):**
  - `Kurallar (6)`: Araç iade hasarı, vadesi 3 günü aşan fatura, onaylanan RMA, filo arıza iş emri, geciken PO ve görev tamamlama olaylarında otomatik görev, kayıt notu ve bildirim üretir.
  - `Hazır Şablonlar (8)`: Tek tıkla hazır kural kurulumu.
  - `Çalışma Günlüğü (14)`: `Başarılı`, `Kuru Test`, `Çift Kayıt Engellendi` (idempotency), `Döngü Koruması` kayıtları ve doğrudan `Üretilen Görevi Aç →` linki.
  - `+ Yeni Kural Sihirbazı (3 Adım)`: `1. Tetikleyici` (`Kural Adı *` + 11 tetikleyici) → `2. Koşullar` (8 operatör) → `3. Aksiyonlar & Test` (5 aksiyon + `{degisken}` çipleri + veritabanına yazmayan `Kuru Test Çalıştır (Önizle)`).

---

## 4. Notlar & Kurumsal Wiki ve ERP Geneli Hızlı Çekmece

**Menü Yolu:** `Genel` → `Notlar` (`/dashboard/notes`) ve tüm ekranlarda sağ kenar `Not & Görev` (`Alt+K`)  
**İlgili Ekranlar:** `39`–`48`

### 4.1 Çözdüğü İhtiyaç ve Operasyonel Fayda
Prosedürler, müşteri görüşme özetleri ve toplantı kararları çalışanların bilgisayarlarında veya sohbet geçmişlerinde dağıldığında kurumsal hafıza kaybolur. Notlar & Kurumsal Wiki, tüm bilgi birikimini **hiyerşik klasörler, 19 ERP modülü kaydı bağlantısı, satır bazlı sürüm geçmişi, 403 korumalı gizli not kilidi ve tek tıkla göreve dönüştürme** ile yaşayan bir şirket hafızasına dönüştürür.

### 4.2 3 Sütunlu Çalışma Alanı ve Zengin Editör (`39`, `40`)
1. **Sol Sütun (`FolderTreeSidebar`):** 6 hızlı görünüm (`Tüm Notlar`, `Sabitlenenler`, `Benimle Paylaşılanlar`, `Takip Ettiklerim`, `Arşiv`, `Çöp Kutusu`), sınırsız alt klasörlü `Klasörler & Wiki` ağacı (hem notlar hem klasörler sürükle-bırak ile taşınabilir) ve kullanım sayaçlı `#Etiket` listesi.
2. **Orta Sütun (Arama & Liste):** 5 alanda (`Başlık`, `İçerik`, `Etiket`, `Klasör`, `Ek Dosya`) arama yaparak eşleşen kelimeyi sarı vurgular ve `Eşleşme` rozetini gösterir. `Gelişmiş Filtreler` (`40`) ile kayıt türü, yazar, 6 görünürlük kapsamı ve tarih aralığı süzülür. Sabitlenmiş notlar daima en üstte kalır.
3. **Sağ Sütun (`RichNoteEditor` + `NoteAiAssistBar`):**
   - **Eş Zamanlı Varlık:** Aynı notu başka biri görüntülüyor/düzenliyorsa üstte canlı uyarı çıkar; eş zamanlı kayıtta çakışma oluşursa `NoteConflictModal` (HTTP 409) `Sunucu Sürümünü Yükle`, `İkisini Birleştir` veya `Kendi Sürümümle Kaydet` seçeneklerini sunar.
   - **Zengin Metin Araçları:** H1–H3, Kalın/İtalik/Altı Çizili/Üstü Çizili, Madde/Numaralı/İnteraktif Kontrol Listesi, 3×2 Tablo, Alıntı, Kod Bloğu, güvenli Bağlantı, Görsel/Dosya yükleme ve satır içi `@` (kişi/ekip) ile `#` (etiket) açılır listeleri *(not: `/` slash menüsü yoktur)*.
   - **AI Yardımcısı (`NoteAiAssistBar`):** Yönetici ve API/demo ayarı aktifse `Özetle` ve `Aksiyon Maddelerini Çıkar` sunar (`30/30` günlük kota). Gönderim öncesi e-posta, IBAN, kart, telefon ve TCKN maskelenir; gizli notlarda açık onay ister; çıktıyı asla otomatik yazmaz.
   - **Alt Bağlantılar:** `Bu Nottan Üretilen Görevler` çift yönlü bağlantıları, `Ek Dosyalar` ve isteğe bağlı `Sürüm değişiklik özeti` ile `Değişiklikleri Kaydet` (`v1 → v2 → ...`).

### 4.3 Şablonlar, Sürüm Farkı, Gizli Paylaşım, Göreve Dönüşüm ve Çöp Kutusu (`41`–`45`)
- **Şablondan Oluştur (`41`):** 8 kurumsal şablon arasından seçim yapılır; `Bağlı Kayıt` seçildiğinde `{{musteri_adi}}`, `{{plaka}}`, `{{kayit_no}}`, `{{tarih}}` parametreleri otomatik dolar ve `Canlı Önizleme` ile tek tıkla standart not üretilir. Mevcut herhangi bir not da `Şablon Olarak Kaydet` ile ortak/kişisel şablona dönüştürülebilir.
- **Sürüm Geçmişi ve Fark (`42`):** İki sürüm (`v4 → v5`) seçilerek yeşil `+` eklenen ve kırmızı `-` kaldırılan satırlar satır numarasıyla incelenir; `Geri Dön` ile eski sürüm yeni versiyon olarak güvenle geri alınır.
- **Paylaşım ve Gizlilik (`43`):** 6 görünürlük kapsamına ek olarak **`Gizli Not`** işaretlendiğinde, kullanıcının klasör veya bağlı müşteri izni olsa dahi açık paylaşımı yoksa sunucu HTTP 403 ile erişimi engeller. Kişi/Departman/Rol bazlı 4 yetkili ve bitiş tarihli özel paylaşımlar tanımlanabilir.
- **Nottan / Listeden Göreve Çevir (`44`):** Seçili metin (`Görev Oluştur`) veya işaretsiz tüm kontrol listesi maddeleri (`Listeyi Göreve Çevir`) tek hamlede Yapılacaklar görevine dönüşür. **Kaynak not, bağlı ERP kaydı (`Ziraat Bankası A.Ş.`) ve not takipçileri yeni göreve otomatik aktarılır.**
- **Çöp Kutusu (`45`):** Yöneticinin belirlediği saklama süresi (`30 gün`) boyunca silinen notlar geri sayımla tutulur, tek tıkla geri yüklenebilir veya süresi dolanlar kalıcı temizlenir.

### 4.4 ERP Geneli Hızlı Erişim Çekmecesi (`NotesTasksQuickDrawer` — `46`, `47`, `48`)
- **Erişim:** Sunum ERP'nin herhangi bir ekranındayken sağ kenardaki **`Not & Görev`** sekmesine tıklanarak veya **`Alt+K`** kısayoluyla açılır (`Alt+N` hızlı not, `Alt+G` hızlı görev, `Alt+/` birleşik arama, `?` kısayol yardımı).
- **Otomatik Sayfa Bağlamı:** Kullanıcı örneğin Müşteriler, Siparişler veya Filo ekranındayken çekmece aktif kaydı otomatik tanır ve üstte `Bağla` onay kutusuyla sunar; böylece mevcut ekrandan ayrılmadan o kayda bağlı not veya görev açılır.
- **4 Sekme:** `Özet` (bana atanan görevler tek tık tamamlama + son notlar + `@Bahsetmeler`), `+ Not`, `+ Görev` ve `Arama` (**Klasik Arama** ile Notlar ve Görevler aynı listede + **Doğal Dilde Sor (AI)** ile ham SQL çalıştırmadan 6 yetki denetimli salt-okunur sorgu aracı).
- **Çapraz Modül Gömülü Paneli (`RecordContextPanel`):** Müşteriler, Siparişler, Finans, Filo, Sevkiyat, Satın Alma, Omnichannel/RMA, Üretim İş Emirleri, Araç Kiralama, Otel ve Tur olmak üzere **11 ERP modülünün** içinde doğrudan `Notlar`, `Görevler` ve `Etkinlik` sekmelerini sunar.

---

## 5. Akıllı Beyaz Tahta & Zihin Haritası

**Menü Yolu:** `Genel` → `Beyaz Tahta` (`/dashboard/beyaz-tahta` ve `/dashboard/beyaz-tahta/[boardId]`)  
**İlgili Ekranlar:** `49`–`60`

### 5.1 Çözdüğü İhtiyaç ve Operasyonel Fayda
Strateji planlaması, satış hunisi tasarımı, beyin fırtınası ve proje mimarisi genellikle harici araçlarda (Miro, Figma, PowerPoint) çizilip unutulur; gerçek görevler ve bütçelerle bağlantısı kopar. Akıllı Beyaz Tahta & Zihin Haritası, sonsuz bir görsel tuvali **17 Sunum ERP varlık türüyle çift yönlü canlı senkronizasyona** bağlayarak görsel planı doğrudan yaşayan kurumsal operasyona dönüştürür.

### 5.2 Hub Sayfası, 24 Şablon ve Pano Oluşturma (`49`, `50`, `51`)
- **Hub (`49`):** `Aktif Panolar`, `Favori Panolar`, `Görsel Nesne` ve `Canlı ERP Bağlantısı` KPI şeridi; 7 sekme (`Tümü`, `Son Kullanılanlar`, `Favoriler`, `Kişisel`, `Paylaşılanlar`, `Departman`, `Projeler`), 8 kategori filtresi ve pano kartları (`{n} ERP Kaydı` rozeti, favori, çoğalt, sil).
- **24 Kurumsal Şablon Galerisi (`50`):** 9 kategoride (Beyin Fırtınası, Zihin Haritası, Planlama, Strateji & KPI, Süreç & Akış Şeması, Organizasyon, Toplantı, Satış, Risk) 24 hazır şablon (`SWOT`, `Balık Kılçığı`, `Müşteri Yolculuğu`, `Süreç Haritası`, `KPI Haritası` vb.). Editör içinden mevcut panoyu özel şablon olarak kaydetmek de mümkündür.
- **Yeni Pano Modalı (`51`):** Zorunlu alan `Pano Adı *`; opsiyonel `Açıklama`, 8 `Kategori`, 6 `Görünürlük`, `Bağlı Proje`, `Bağlı Müşteri` ve `Başlangıç Şablonu` seçilerek `Panoyu Oluştur ve Aç` ile tuval açılır.

### 5.3 Sonsuz Tuval, 10 Nesne Tipi, Zihin Haritası ve Akış Şeması (`52`, `56`, `57`)
- **Tuval Motoru (`52`):** `%12–%400` imleç odaklı zoom, `Space`/`H` ile kaydırma, ızgara/nesne hizalama kılavuzları (kenar, merkez, eşit aralık), çoklu seçim yüzer araç çubuğu (renk, 6 hizalama, dağıtma, ızgara düzenle, boyut eşitle, grupla/tek karta daralt), 90 adımlık Geri Al/Yinele, 480 ms otomatik kayıt, gerçek zamanlı SSE ortak çalışma ve 3 köşeye taşınabilir `Mini Harita`.
- **Sol Palet ve 10 Nesne Tipi:** `Seçim (V)`, `Kaydır (H)`, `Yapışkan Not (S)` (hover'da tek tık `+ Görev`), `Metin (T)`, **20 Şekilli Akış Şeması Kütüphanesi (`57` — 10 Temel Şekil, 4 Ok/Çizgi, 6 Flowchart)**, `Bağlantı Çizgisi (C)` (4 port, düz/dirsek/eğri, çift yönlü ok, etiket), `Zihin Haritası (M)`, `Serbest Çizim (D)`, `Tablo` (satır/sütun/hücre birleştirme), `Kontrol Listesi` (`→ ERP Görev` toplu dönüştürme), `Çerçeve / Slayt (F)`, `Bölüm (Section)`, `Görsel Yükle` (kırpma destekli) ve `PDF / Doküman Ekle`.
- **Zihin Haritası (`56`):** Merkez düğümden sağa/sola eğri dallar açılır; sağ paneldeki `Zihin Haritası Kontrolleri` ile `+ Sağ Alt Dal`, `+ Sol Alt Dal`, `Yatay/Dikey Otomatik` yerleşim, dal sıralama/taşıma (reparenting), dal daraltma/genişletme ve 16 ikon seçimi yapılır.

### 5.4 Evrensel 17 Modüllü ERP Bağlantı Merkezi (`53`)
Sağ paneldeki **`ERP`** sekmesi 3 güçlü alt mod sunar:
1. **`Kayıt Bağla`:** Yetki ve şube izolasyonu içinde 17 ERP varlık türünde (Proje, Müşteri, Yapılacaklar, Dahili Görev, Not, Takvim Etkinliği, Sipariş/WMS, Teklif, Hesaplama, Finans/Bütçe, Gelir-Gider, Stok, Ürün, Departman, Personel, Destek Talebi, Dosya) arama yapıp tuvale canlı `erp_card` olarak bağlar.
2. **`Yeni Oluştur`:** Seçili yapışkan not veya düğümün bilgilerini otomatik devralarak 7 ERP kaydı türünden birini doğrudan tuvalden oluşturur. **Güvenlik kuralı:** Teklifler daima `Taslak` (`draft`) açılır; Finans/Gelir-Gider kayıtlarında `Kurumsal Onay Kuralı` çalışır.
3. **`Proje Aktar`:** Bir ERP projesinin görevlerini tek tıkla 3×2 ızgara halinde canlı ERP kartları olarak tuvale getirir.
- **Çift Yönlü Senkron:** `ERP'den Çek` ve `ERP'ye Gönder` (SHA-256 döngü korumalı) ile tuvaldeki kart güncellendiğinde ERP kaydı, ERP kaydı güncellendiğinde tuvaldeki kart otomatik eşitlenir. Yetkisiz/silinmiş kayıtlarda güvenli maskeleme uygulanır.

### 5.5 İş Birliği, Katmanlar, Versiyon Farkı, Sunum Modu, Paylaşım ve Dışa Aktarma (`54`, `55`, `58`, `59`, `60`)
- **Katmanlar (`L`) & Yorumlar (`54`):** Çok katmanlı projelerde nesneler katmanlara ayrılıp gizlenebilir/kilitlenebilir; `Yorum` sekmesinde tüm pano veya seçili nesneye `@kullanici_adi` etiketli (bildirim üreten) yanıtlı tartışmalar açılır ve `Çözüldü` işaretlenir.
- **Versiyon Geçmişi & Karşılaştırma (`55`):** İstenen anda snapshot kaydedilir; `İki Versiyonu Karşılaştır` ile `+Eklenen / ~Değişen / -Silinen` nesne, çerçeve ve bağlantı farkı anında görülür. `Geri Yükle` önce mevcut durumu otomatik yedekler, ardından seçilen sürümü geri yükler.
- **Sunum Modu (`58`):** `Sunum` butonuna basıldığında tüm editör araç çubukları kaybolur; tuvaldeki `SLAYT 1, 2, ...` çerçeveleri arasında ok tuşlarıyla akıcı kamera geçişi yapılarak ayrı sunum dosyası hazırlamadan canlı ERP verileriyle sunum yapılır.
- **Paylaşım (`59`) & Dışa Aktarma (`60`):** 6 erişim kapsamı ve 5 rol ile yetkilendirme; `Tüm Pano / Mevcut Görünüm / Belirli Çerçeve` bazında 2x `PNG`, vektör `SVG`, A4 `PDF`, `JSON Yedek/İçe Aktar`, `Yazdırma` ve başka panoya nesne/çerçeve kopyalama.

---

## 6. Uçtan Uca Gerçek İş Akışı Senaryosu (5 Alt Modülün Birlikte Çalışması)

Videonun "Kullanım Senaryoları" bölümünde doğrudan gerçek demo verileriyle (`Ziraat Bankası A.Ş. — 2027 Dijital Kampanya`) gösterilecek bütünleşik iş akışı:

1. **Sabah Kontrolü (`Gösterge Paneli`):** Yönetici `Özet` ekranında Merkez Şube cirosunu (`₺1.250.000`), `%38` gider oranını ve lojistik/turizm özetlerini kontrol eder; gerekirse tek tıkla CSV rapor alır.
2. **Toplantı Planlama ve Müşteri Onayı (`Takvim`):** Ziraat Bankası kampanya başlangıç toplantısı için `Toplantı Odası A` müsaitliği kontrol edilerek etkinlik açılır; dış katılımcıya giriş gerektirmeyen RSVP bağlantısı (`/takvim/davet/...`) gönderilir.
3. **Toplantı Kararlarını Dokümante Etme (`Notlar`):** Etkinlik detayından `Tutanak Oluştur` / `Toplantı Notu` ile toplantı özeti `Müşteri Görüşmeleri / Kurumsal Hesaplar` klasörüne `Ziraat Bankası A.Ş.` kaydı bağlı olarak kaydedilir (`v1 → v5` sürüm kontrollü, PDF brifing ekli).
4. **Kararları İşe ve Takibe Dönüştürme (`Notlar → Yapılacaklar`):** Nottaki kontrol listesi `Listeyi Göreve Çevir` ile tek tıkla bağlı müşteri ve takipçilerle birlikte Yapılacaklar görevine dönüşür. Ekip `Kanban` ve `Gantt (Kritik Yol)` üzerinden süreci yürütür, canlı kronometreyle süre kaydeder; yönetici `Performans & İş Yükü` tablosunda aşırı yükü dengeler ve tekrar eden operasyonel olayları `Otomasyonlar` kurallarına bağlar.
5. **Görsel Strateji ve Yönetim Sunumu (`Beyaz Tahta`):** Tüm proje kapsamı, Ziraat Bankası müşteri kartı, ilgili görevler, bütçe ve yayın kontrol listesi `Akıllı Beyaz Tahta` üzerinde canlı çift yönlü ERP kartlarıyla toplanır; toplantı anında tek tıkla `Sunum Modu`na geçilerek yönetim kuruluna sunulur. Herhangi bir ekrandayken akla gelen yeni not veya görev ise `Alt+K` Hızlı Çekmecesiyle saniyeler içinde kaydedilir.
