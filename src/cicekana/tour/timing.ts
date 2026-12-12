/**
 * Çiçekana ERP — Tur Firmaları Tanıtım Videosu V5 (30 FPS)
 * Grounded strictly on the measured duration and sentence pauses of:
 * public/audio/cicekana-erp-v5/turfirması.mp3 (385.645688s = 11570 frames at 30 FPS).
 *
 * Cut midpoints (all positioned inside natural inter-sentence silence pauses):
 * - Cut 01 (S01 -> S02):  38.48s (frame  1155) | Silence 38.22s..38.75s
 * - Cut 02 (S02 -> S03):  62.90s (frame  1887) | Silence 62.65s..63.14s
 * - Cut 03 (S03 -> S04): 122.08s (frame  3662) | Silence 121.88s..122.28s
 * - Cut 04 (S04 -> S05): 161.50s (frame  4845) | Silence 161.39s..161.60s
 * - Cut 05 (S05 -> S06): 213.29s (frame  6399) | Silence 213.12s..213.46s
 * - Cut 06 (S06 -> S07): 232.51s (frame  6975) | Silence 232.39s..232.63s
 * - Cut 07 (S07 -> S08): 240.49s (frame  7215) | Silence 240.34s..240.64s
 * - Cut 08 (S08 -> S09): 269.72s (frame  8092) | Silence 269.53s..269.92s
 * - Cut 09 (S09 -> S10): 287.30s (frame  8619) | Silence 287.14s..287.45s
 * - Cut 10 (S10 -> S11): 323.41s (frame  9702) | Silence 323.30s..323.52s
 * - Cut 11 (S11 -> S12): 349.65s (frame 10490) | Silence 349.45s..349.85s
 * - Cut 12 (S12 -> S13): 359.13s (frame 10774) | Silence 359.02s..359.23s
 * - End of MP3:          385.65s (frame 11570)
 */
export const TRANSITION_FRAMES_TOUR = 12;

export const DEFAULT_SCENE_DURATIONS_TOUR = [
  1161, // Sahne 01: Giriş ve Operasyonel Bütünlük (0.00s - 38.48s)
  744,  // Sahne 02: Turizm ve Ağırlama Sektörel Yönetim Panosu (38.48s - 62.90s)
  1787, // Sahne 03: Tur Planlama, Kontenjan ve Kaynak Ataması (62.90s - 122.08s)
  1195, // Sahne 04: Rehber ve Şoför Mobil Saha Ekranı (122.08s - 161.50s)
  1566, // Sahne 05: B2B Partner Ağı ve Ortak Kaynak Havuzu (161.50s - 213.29s)
  588,  // Sahne 06: Filo Planlama, Müsaitlik Gantt ve Sözleşmeler (213.29s - 232.51s)
  252,  // Sahne 07: Araç Teslim ve İade Ekspertiz Kontrolleri (232.51s - 240.49s)
  889,  // Sahne 08: Filo Maliyetleri, HGS/Ceza, KABİS ve Araç Kârlılığı (240.49s - 269.72s)
  539,  // Sahne 09: Kurumsal CRM ve Müşteri İlişkileri (269.72s - 287.30s)
  1095, // Sahne 10: İK, Personel Talepleri, Ekip İş Yükü ve Yetkilendirme (287.30s - 323.41s)
  800,  // Sahne 11: Kurumsal Finans, Genel Gösterge Paneli ve Şirket Takvimi (323.41s - 349.65s)
  296,  // Sahne 12: Konaklamalı Turlar İçin Acente Oda Allotmanı (349.65s - 359.13s)
  802,  // Sahne 13: Kapanış ve Bütünleşik Turizm ERP Özeti (359.13s - 385.65s)
] as const;

export function computeTotalTourFrames(sceneDurations: readonly number[]): number {
  const sum = sceneDurations.reduce((acc, d) => acc + d, 0);
  const overlap = Math.max(0, sceneDurations.length - 1) * TRANSITION_FRAMES_TOUR;
  return Math.max(300, sum - overlap);
}
