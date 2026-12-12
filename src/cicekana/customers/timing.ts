/**
 * Çiçekana ERP Müşteriler Commercial Timeline & Audio Sync Map (30 FPS)
 * Anchored directly to measured speech/silence intervals of:
 * public/audio/cicekana-erp-v5/müşteriler.mp3 (58.592625s / 1757.78 frames).
 *
 * VO placed at VO_START_FRAME_CUSTOMERS = 6 (0.20s lead-in):
 * - Scene 1 (0..393):     0.00s - 13.10s | Transition 1->2 at f 381..393 (Pause 3 midpoint f 387)
 * - Scene 2 (381..670):  12.70s - 22.33s | Transition 2->3 at f 658..670 (Pause 5 midpoint f 664)
 * - Scene 3 (658..1034): 21.93s - 34.47s | Transition 3->4 at f 1022..1034 (Pause 7 midpoint f 1028)
 * - Scene 4 (1022..1406):34.07s - 46.87s | Transition 4->5 at f 1394..1406 (Pause 9 midpoint f 1400)
 * - Scene 5 (1394..1830):46.47s - 61.00s | VO ends 58.80s (f 1764) + 2.20s clean final CTA hold
 */
export const TRANSITION_FRAMES_CUSTOMERS = 12;
export const VO_START_FRAME_CUSTOMERS = 6;

export const DEFAULT_SCENE_DURATIONS_CUSTOMERS = [
  393, // Scene 1: Müşteri Hafızanız Nerede? (Kinetic hook + header + 4 KPI cards)
  289, // Scene 2: B2B Portföy ve Hızlı Liste Yönetimi (Actions + search + list + Sıcak tags)
  376, // Scene 3: İletişim Bilgileri ve Müşteri Skoru (Contact card + Müşteri Skoru + %98 zoom)
  384, // Scene 4: 360° Müşteri Hafızası ve İlişkili Kişiler (7 tabs + İlişkili Kişiler grid)
  436, // Scene 5: Marka ve Kapanış (ERP convergence + official logo + bio CTA hold)
] as const;

export function computeTotalCustomersFrames(
  sceneDurations: readonly number[]
): number {
  const sum = sceneDurations.reduce((acc, d) => acc + d, 0);
  const overlap =
    Math.max(0, sceneDurations.length - 1) * TRANSITION_FRAMES_CUSTOMERS;
  return Math.max(90, sum - overlap);
}

/**
 * Active speech windows in global frames (VO placed at VO_START_FRAME_CUSTOMERS = 6),
 * measured directly via ffmpeg silencedetect (-42dB) on müşteriler.mp3.
 */
export const SPEECH_WINDOWS_CUSTOMERS: ReadonlyArray<readonly [number, number]> =
  [
    [6, 143], // "Müşterilerinizin bilgileri ve geçmişi hâlâ farklı tablolarda mı dağılıyor?"
    [157, 275], // "Yoksa tüm portföyünüz tek bir merkezde kontrolünüz altında mı?"
    [287, 381], // "Çiçekana ERP ile dağınık kayıtlara son verin."
    [392, 466], // "Mevcut verilerinizi kolayca içe aktarın;"
    [477, 659], // "aktif portföyünüzü, kurumsal firmaları ve öncelikli sıcak müşterilerinizi tek ekranda yönetin."
    [668, 820], // "Her müşterinizin telefon, e-posta ve adres bilgilerine anında ulaşın."
    [831, 1024], // "Sıcaklık skalası, alım ihtimali ve kurumsal segment bilgileriyle satış önceliklerinizi netleştirin."
    [1033, 1223], // "Notlar, sohbetler, satış ve sipariş geçmişi, belgeler ve görevler tek kartta birleşsin."
    [1232, 1395], // "Kurumsal firmalardaki tüm ilişkili kişileri doğrudan iletişim numaralarıyla bir arada tutun."
    [1404, 1595], // "Müşteri yönetiminizi satıştan sevkiyata tüm ERP operasyonunuzla aynı çatı altında buluşturun."
    [1605, 1659], // "Çiçekana ERP ile tanışın;"
    [1670, 1759], // "işletmenize özel canlı demoyu hemen talep edin."
  ];

