import { z } from "zod";

export const SUNUM_REELS_SCREENSHOTS = {
  inventory: "assets/screenshots/Stok Kartları & Envanter Yönetimi.png",
  warehouse: "assets/screenshots/Depo Yönetim Sistemi (WMS).png",
  procurement: "assets/screenshots/Akıllı Satın Alma & Tedarik Yönetimi.png",
  omnichannel: "assets/screenshots/Omnichannel Sipariş, Lojistik & E-Dönüşüm.png",
  finance: "assets/screenshots/Finans.png",
  customers: "assets/screenshots/müşterilergenel.png",
  hr: "assets/screenshots/İnsan Kaynakları.png",
} as const;

export const SunumReelSchema = z.object({
  id: z.string().regex(/^[a-zA-Z0-9_-]{3,80}$/),
  format: z.enum(["organic", "paid"]),
  title: z.string().min(3).max(90),
  hook: z.string().min(8).max(100),
  problem: z.string().min(12).max(220),
  solution: z.string().min(12).max(220),
  screenshotKey: z.enum(["inventory", "warehouse", "procurement", "omnichannel", "finance", "customers", "hr"]),
  moduleLabel: z.string().min(2).max(60),
  proofPoints: z.array(z.string().min(3).max(100)).min(1).max(3),
  proofDisclaimer: z.string().max(130).default(""),
  cta: z.string().min(4).max(90),
  website: z.string().max(80).default("Sunum ERP"),
  voiceoverFiles: z.array(z.string().min(1)).length(5),
  voiceScenes: z.array(z.string().min(1).max(240)).length(5),
  sceneDurations: z.array(z.number().int().min(60).max(900)).length(5),
  musicFile: z.string().default("assets/audio/v4/music/bg_tech_full.mp3"),
  musicVolume: z.number().min(0).max(0.25).default(0.075),
  accentColor: z.string().regex(/^#[0-9A-Fa-f]{6}$/).default("#22C55E"),
});

export type SunumReelProps = z.infer<typeof SunumReelSchema>;

export const REEL_FPS = 30;
export const REEL_WIDTH = 1080;
export const REEL_HEIGHT = 1920;
export const REEL_TRANSITION_FRAMES = 12;

export function getReelSceneStarts(durations: readonly number[]): number[] {
  const starts: number[] = [];
  let cursor = 0;
  for (let i = 0; i < durations.length; i++) {
    starts.push(cursor);
    cursor += durations[i] - (i < durations.length - 1 ? REEL_TRANSITION_FRAMES : 0);
  }
  return starts;
}

export function getReelDurationInFrames(durations: readonly number[]): number {
  return Math.max(150, durations.reduce((sum, value) => sum + value, 0) - (durations.length - 1) * REEL_TRANSITION_FRAMES);
}
