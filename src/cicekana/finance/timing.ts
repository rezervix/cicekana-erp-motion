/**
 * Finance Commercial Timeline & Audio Sync Map (30 FPS)
 * Grounded strictly on measured silence/speech intervals of:
 * public/audio/cicekana-erp-v5/finans.mp3 (45.9494s / 1378.48 frames).
 *
 * VO starts at global frame 6 (0.20s lead-in):
 * - Scene 1 (0..210):     0.00s -  7.00s | Transition 1->2 at f 198..210 (Pause 2 midpoint f 204)
 * - Scene 2 (198..556):   6.60s - 18.53s | Transition 2->3 at f 544..556 (Pause 4 midpoint f 550)
 * - Scene 3 (544..867):  18.13s - 28.90s | Transition 3->4 at f 855..867 (Pause 6 midpoint f 861)
 * - Scene 4 (855..1224): 28.50s - 40.80s | Transition 4->5 at f 1212..1224 (Pause 8 midpoint f 1218)
 * - Scene 5 (1212..1440):40.40s - 48.00s | VO ends 46.15s (f 1385) + 1.85s clean static CTA hold
 */
export const TRANSITION_FRAMES_FINANCE = 12;
export const VO_START_FRAME_FINANCE = 6;

export const DEFAULT_SCENE_DURATIONS_FINANCE = [
  210, // Scene 1: Finansal Yüzleşme (Ciro vs Kasadaki Gerçek Net Durum)
  358, // Scene 2: Tek Bakışta Finansal Görünüm (5 KPI Kartı + Filtre & Aksiyon)
  323, // Scene 3: Nakit Akışı & Kategori Bazlı Harcama Dağılımı
  369, // Scene 4: ERP İçinde Finansal Yönetim (Sol Menü + Tam Ekran Bütünlük)
  228, // Scene 5: Marka, Ana Slogan & Canlı Demo Çağrısı (2s sabit kapanış)
] as const;

export function computeTotalFinanceFrames(sceneDurations: readonly number[]): number {
  const sum = sceneDurations.reduce((acc, d) => acc + d, 0);
  const overlap = Math.max(0, sceneDurations.length - 1) * TRANSITION_FRAMES_FINANCE;
  return Math.max(90, sum - overlap);
}

/**
 * Active speech windows in global frames (VO placed at VO_START_FRAME_FINANCE = 6),
 * measured directly via ffmpeg silencedetect (-42dB) on finans.mp3.
 */
export const SPEECH_WINDOWS_FINANCE: ReadonlyArray<readonly [number, number]> = [
  [6, 83], // "İşletmenizin cirosunu biliyor olabilirsiniz."
  [101, 194], // "Peki ya şu an kasadaki gerçek net durumunuzu?"
  [213, 284], // "Farklı tablolar arasında zaman kaybetmeyin."
  [303, 542], // "Çiçekana ERP ile toplam gelir ve giderinizi, borç yükümlülüklerinizi ve beklenen tahsilatlarınızı tek bakışta görün."
  [558, 645], // "Aylık nakit akışı trendlerinizi anlık takip edin."
  [662, 854], // "Kiradan pazarlamaya tüm harcama dağılımınızı analiz ederek en sık gider kalemlerinizi kontrol altına alın."
  [869, 1093], // "Şube bilançonuzu, gelir-gider akışınızı ve kasa yönetiminizi tüm şirket operasyonunuzla aynı merkezde birleştirin."
  [1108, 1210], // "Finansal kararlarınızı gecikmeden, net verilerle alın."
  [1227, 1279], // "Çiçekana ERP ile tanışın."
  [1292, 1379], // "İşletmenize özel canlı demoyu hemen talep edin."
];

