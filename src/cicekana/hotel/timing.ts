/**
 * Çiçekana ERP — Otel İşletmelerine Özel Tanıtım Videosu (30 FPS)
 * Grounded strictly on the exact measured duration and sentence pauses of:
 * public/audio/cicekana-erp-v5/otellericin.mp3 (198.530563s = 5956 frames at 30 FPS).
 *
 * Cut midpoints (all positioned inside natural inter-sentence silence pauses):
 * - Cut 1 (S1 -> S2):  16.47s (frame  494) | Silence 16.24s..16.65s
 * - Cut 2 (S2 -> S3):  32.33s (frame  970) | Silence 32.11s..32.56s
 * - Cut 3 (S3 -> S4):  50.03s (frame 1501) | Silence 49.86s..50.24s
 * - Cut 4 (S4 -> S5):  66.93s (frame 2008) | Silence 66.74s..67.15s
 * - Cut 5 (S5 -> S6):  85.03s (frame 2551) | Silence 84.83s..85.23s
 * - Cut 6 (S6 -> S7): 100.47s (frame 3014) | Silence 100.25s..100.67s
 * - Cut 7 (S7 -> S8): 120.53s (frame 3616) | Silence 120.33s..120.75s
 * - Cut 8 (S8 -> S9): 139.37s (frame 4181) | Silence 139.15s..139.57s
 * - Cut 9 (S9 -> S10):155.50s (frame 4665) | Silence 155.29s..155.70s
 * - Cut 10(S10-> S11):181.80s (frame 5454) | Silence 181.63s..181.97s
 * - End of MP3:       198.53s (frame 5956)
 */
export const TRANSITION_FRAMES_HOTEL = 12;

export const DEFAULT_SCENE_DURATIONS_HOTEL = [
  500, // Sahne 1: Güçlü Açılış (0.00s - 16.47s)
  488, // Sahne 2: Dağınık Süreçlerden Tek Platform'a (16.47s - 32.33s)
  543, // Sahne 3: Otel Yönetim Paneli ve Kat Planı (32.33s - 50.03s)
  519, // Sahne 4: Rezervasyon ve Check-In / Check-Out (50.03s - 66.93s)
  555, // Sahne 5: Oda Tipleri, Tarifeler ve Acenta Kontenjanı (66.93s - 85.03s)
  475, // Sahne 6: KBS Hazırlık (85.03s - 100.47s)
  614, // Sahne 7: Split Folio ve Minibar (100.47s - 120.53s)
  577, // Sahne 8: Housekeeping ve Teknik Servis (120.53s - 139.37s)
  496, // Sahne 9: B2B Partner Ağı (139.37s - 155.50s)
  801, // Sahne 10: Yönetim Raporları ve Kurumsal ERP (155.50s - 181.80s)
  508, // Sahne 11: Marka Kapanışı ve CTA (181.80s - 198.53s)
] as const;

export function computeTotalHotelFrames(sceneDurations: readonly number[]): number {
  const sum = sceneDurations.reduce((acc, d) => acc + d, 0);
  const overlap = Math.max(0, sceneDurations.length - 1) * TRANSITION_FRAMES_HOTEL;
  return Math.max(300, sum - overlap);
}

/**
 * Active speech windows in global frames (VO starts at frame 0, untouched).
 * Measured via ffmpeg silencedetect (-35dB) on otellericin.mp3.
 */
export const SPEECH_WINDOWS_HOTEL: ReadonlyArray<readonly [number, number]> = [
  [0, 105], // "Bir oteli yönetmek, yalnızca odaları doldurmak değildir."
  [117, 401], // "Rezervasyonlar, giriş ve çıkış işlemleri..."
  [414, 487], // "Bütün bu işler birbiriyle bağlantılıdır."
  [500, 692], // "Farklı programlara ve tablolara dağıldıklarındaysa..."
  [706, 963], // "Çiçekana ERP, otelinizin ön büro ve günlük operasyonlarını..."
  [977, 1247], // "Otel yönetim panelinde doluluk, oda durumları..."
  [1260, 1496], // "Kat planında odaları durumlarına göre görüntüler..."
  [1507, 1726], // "Rezervasyon takviminde oda ve tarih bazlı planlamanızı görür..."
  [1739, 2002], // "Kayıtların kanal bilgilerini görüntüler, check-in ve check-out..."
  [2015, 2310], // "Oda tiplerinizi ve sezon tarifelerinizi..."
  [2322, 2545], // "Acenta kontenjanlarında kullanılan ve kalan oda gece miktarını..."
  [2557, 2773], // "KBS hazırlık ekranı, check-in kayıtlarındaki eksik kimlik..."
  [2784, 3008], // "Bildirim öncesi kullanabileceğiniz XML, CSV ve JSON..."
  [3020, 3308], // "Konaklama sürecinde bölünmüş folyo yapısıyla..."
  [3320, 3448], // "Minibar tüketimlerini stok bağlantılı olarak..."
  [3458, 3610], // "Böylece ana hesap, kişisel ekstralar ve şirket hesabı..."
  [3623, 3764], // "Oda boşaldığında housekeeping görevini oluşturup..."
  [3773, 3960], // "Kat görevlileri mobil ekrandan görevlerini takip eder..."
  [3970, 4175], // "Teknik arızaları oda kaydı üzerinden bildirerek..."
  [4187, 4472], // "B2B partner ağı ile onaylı iş ortaklarınızın..."
  [4481, 4659], // "Partner işlemlerine ilişkin komisyon ve cari kayıtlarını..."
  [4671, 4945], // "Yönetim tarafında doluluk, ADR, RevPAR ve kanal bazlı gelir raporlarını..."
  [4951, 5044], // "Kurumsal finans ile gelir, gider ve nakit akışını,"
  [5054, 5152], // "müşteriler modülüyle şirket ve acenta ilişkilerinizi,"
  [5161, 5313], // "personel talep merkeziyle izin, avans ve departman taleplerini takip edersiniz."
  [5321, 5449], // "Şube ve rol bazlı yetkilendirmeyle kullanıcı erişimlerini yönetirsiniz."
  [5459, 5602], // "Çiçekana ERP, otel operasyonlarını yalnızca ön bürodan ibaret görmez."
  [5610, 5743], // "Günlük işleyişi ve işletme yönetimini ortak bir altyapıda bir araya getirir."
  [5754, 5948], // "Otelinize özel canlı demo talep etmek ve Çiçekana ERP'yi yakından incelemek için bizimle iletişime geçin."
];
