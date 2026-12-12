/**
 * V5 Timeline & Audio Synchronization Map (30 FPS)
 * Anchored directly to measured speech & pause intervals of:
 * public/audio/cicekana-erp-v5/voiceover.wav.mp3 (44.199s total).
 *
 * VO starts at frame 6 (0.20s):
 * - Scene 1:  0.00s -  8.07s (Pause 1 midpoint: 8.07s = frame 242)
 * - Scene 2:  7.87s - 17.93s (Pause 2 midpoint: 17.73s = frame 532)
 * - Scene 3: 17.53s - 26.87s (Pause 3 midpoint: 26.67s = frame 800)
 * - Scene 4A: 26.47s - 30.43s (Pause 4 midpoint: 30.23s = frame 907)
 * - Scene 4B: 30.03s - 36.07s (Pause 5 midpoint: 35.87s = frame 1076)
 * - Scene 5: 35.67s - 46.00s (VO ends 44.20s + 0.20s = 44.40s, clean tail resolve)
 */
export const TRANSITION_FRAMES_V5 = 12;

export const VO_START_FRAME_V5 = 6;

export const DEFAULT_SCENE_DURATIONS_V5 = [
  248, // Scene 1: Hook (Blind spot -> 0 STOK match cut)
  302, // Scene 2: Inventory (4 Depo, FIFO, SKT)
  280, // Scene 3: Orders & Stock Balance (Omnichannel -> Stok Kartları)
  119, // Scene 4A: WMS 5-Step Workflow
  181, // Scene 4B: Smart ROP Procurement
  310, // Scene 5: Brand Hero + Demo CTA + Resolve
] as const;

export function computeTotalV5Frames(sceneDurations: readonly number[]): number {
  const sum = sceneDurations.reduce((acc, d) => acc + d, 0);
  const overlap = Math.max(0, sceneDurations.length - 1) * TRANSITION_FRAMES_V5;
  return Math.max(90, sum - overlap);
}

/**
 * Global frame intervals where the voiceover is actively speaking (VO started at f=6).
 * Measured from ffmpeg silencedetect on voiceover.wav.mp3.
 */
export const SPEECH_WINDOWS_V5: ReadonlyArray<readonly [number, number]> = [
  [6, 119], // "Siparişler akarken deponuzdaki gerçek stoğu biliyor musunuz?"
  [129, 236], // "Yoksa bittiğini, müşteriniz sipariş verdiğinde mi öğreniyorsunuz?"
  [249, 284], // "Tahmin devri bitti."
  [295, 527], // "Çiçekana ERP ile tüm depolarınızdaki stokları..."
  [538, 650], // "Pazaryerleri ve e-ticaret siparişleriniz tek ekranda birleşsin."
  [659, 796], // "Satış gerçekleştiği anda, stoğunuz tüm kanallarda otomatik güncellensin."
  [804, 903], // "Mal kabulden sevkiyata, deponuzu adım adım yönetin."
  [911, 962], // "Kritik stokları ise dert etmeyin."
  [970, 1072], // "Akıllı satın alma motoru ihtiyacınızı önceden hesaplasın."
  [1081, 1190], // "Operasyonunuzu tek merkezden yönetin, kontrolü elinize alın."
  [1198, 1268], // "Çiçekana ERP ile hemen tanışın."
  [1277, 1328], // "Daha fazlasını hak edenler için."
];

