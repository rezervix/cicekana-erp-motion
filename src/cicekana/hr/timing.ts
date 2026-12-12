/**
 * Çiçekana ERP İnsan Kaynakları & Personel Talep Merkezi Commercial Timeline (30 FPS)
 * Anchored directly to measured speech/silence intervals of:
 * public/audio/cicekana-erp-v5/insankaynakları.mp3 (50.912653s / 1527.38 frames).
 *
 * VO placed at VO_START_FRAME_HR = 6 (0.20s lead-in):
 * - Scene 1 (0..207):      0.00s -  6.90s | Transition 1->2 at f 195..207 (Pause 1 midpoint f 201)
 * - Scene 2 (195..491):    6.50s - 16.37s | Transition 2->3 at f 479..491 (Pause 2 midpoint f 485)
 * - Scene 3 (479..853):   15.97s - 28.43s | Transition 3->4 at f 841..853 (Pause 3 midpoint f 847)
 * - Scene 4 (841..1225):  28.03s - 40.83s | Transition 4->5 at f 1213..1225 (Pause 4 midpoint f 1219)
 * - Scene 5 (1213..1406): 40.43s - 46.87s | Transition 5->6 at f 1394..1406 (Pause 5 midpoint f 1400)
 * - Scene 6 (1394..1596): 46.47s - 53.20s | VO ends 51.11s (f 1533) + 2.09s closing hold
 */
export const TRANSITION_FRAMES_HR = 12;
export const VO_START_FRAME_HR = 6;

export const DEFAULT_SCENE_DURATIONS_HR = [
  207, // Scene 1: Dikkat Çekici Giriş
  296, // Scene 2: Tek Merkezden Yönetim
  374, // Scene 3: İnsan Kaynakları & Yetenek Havuzu
  384, // Scene 4: Personel Talep Merkezi
  193, // Scene 5: Birleşik Yönetim
  202, // Scene 6: Logo ve CTA (+ ~2.1s kapanış payı)
] as const;

export function computeTotalHrFrames(sceneDurations: readonly number[]): number {
  const sum = sceneDurations.reduce((acc, d) => acc + d, 0);
  const overlap = Math.max(0, sceneDurations.length - 1) * TRANSITION_FRAMES_HR;
  return Math.max(90, sum - overlap);
}

/**
 * Active speech windows in global frames (VO placed at VO_START_FRAME_HR = 6),
 * measured via ffmpeg silencedetect & 50ms RMS thresholding on insankaynakları.mp3.
 */
export const SPEECH_WINDOWS_HR: ReadonlyArray<readonly [number, number]> = [
  [8, 56], // "İş başvuruları bir yerde,"
  [63, 194], // "çalışanların izin, avans ve donanım talepleri bambaşka kanallarda..."
  [208, 317], // "Personel süreçlerini hâlâ dağınık yöntemlerle mi yönetiyorsunuz?"
  [329, 479], // "Çiçekana ERP ile insan kaynakları operasyonlarınızı tek bir merkezde toplayın."
  [491, 639], // "İnsan Kaynakları ve Yetenek Havuzu ile tüm iş başvurularını tek ekranda görüntüleyin."
  [649, 841], // "Mülakattan teklif aşamasına ve işe alıma kadar her adımı Kanban panosunda net bir şekilde takip edin."
  [853, 1072], // "Personel Talep Merkezi ile çalışanlarınızın izin, avans, IT donanım ve ofis taleplerini tek tablodan yönetin."
  [1080, 1215], // "Onay bekleyen işlemleri ve aylık harcama bütçesini anlık olarak kontrol edin."
  [1224, 1394], // "Aday sürecinden personel taleplerine kadar işletmenizde düzenli ve profesyonel bir yapı kurun."
  [1406, 1460], // "Çiçekana ERP'yi keşfedin."
  [1468, 1532], // "Detaylar biyografideki bağlantıda."
];

