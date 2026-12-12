import { z } from "zod";

export const TransitionTypeSchema = z.enum(["blurSlide", "crossZoom", "zoomBlur"]);
export const SfxTypeSchema = z.enum(["whoosh", "click", "chime", "ping", "pop", "none"]);
export const BackdropVariantSchema = z.enum(["navy", "dark", "light"]);

const BaseSceneSchema = z.object({
  id: z.string(),
  durationFrames: z.number().int().min(30),
  transition: TransitionTypeSchema.default("blurSlide"),
  sfx: SfxTypeSchema.default("whoosh"),
  voiceoverFile: z.string().optional(),
});

export const HookProblemSceneSchema = BaseSceneSchema.extend({
  type: z.literal("HookProblemScene"),
  badge: z.string(),
  headline: z.string(),
  highlightWord: z.string().optional(),
  subheadline: z.string(),
  painPoints: z.array(z.string()).min(1).max(4),
});

export const BrowserStepSchema = z.object({
  screenshot: z.string(),
  label: z.string(),
  detail: z.string().optional(),
  focus: z
    .object({
      x: z.number().min(0).max(1).default(0.5),
      y: z.number().min(0).max(1).default(0.5),
      scale: z.number().min(1).max(2.6).default(1),
    })
    .optional(),
  cursor: z
    .object({
      fromX: z.number().min(0).max(1),
      fromY: z.number().min(0).max(1),
      toX: z.number().min(0).max(1),
      toY: z.number().min(0).max(1),
      label: z.string().optional(),
    })
    .optional(),
  tilt: z.number().min(-10).max(10).optional(),
  scrollToBottom: z.boolean().optional(),
  weight: z.number().positive().default(1),
});

export const BrowserShowcaseSceneSchema = BaseSceneSchema.extend({
  type: z.literal("BrowserShowcaseScene"),
  badge: z.string(),
  title: z.string(),
  subtitle: z.string(),
  screenshot: z.string(),
  url: z.string().default("cicekanaerpdemo.cicekanatechmedia.com"),
  highlights: z.array(z.string()).max(4).default([]),
  steps: z.array(BrowserStepSchema).optional(),
});

export const FeatureSpotlightSceneSchema = BaseSceneSchema.extend({
  type: z.literal("FeatureSpotlightScene"),
  badge: z.string(),
  title: z.string(),
  description: z.string(),
  features: z
    .array(
      z.object({
        icon: z.string().default("Sparkles"),
        title: z.string(),
        detail: z.string(),
      })
    )
    .min(1)
    .max(6),
});

export const CursorActionSceneSchema = BaseSceneSchema.extend({
  type: z.literal("CursorActionScene"),
  badge: z.string(),
  title: z.string(),
  screenshot: z.string(),
  url: z.string().default("cicekanaerpdemo.cicekanatechmedia.com"),
  cursorFrom: z.object({ x: z.number(), y: z.number() }).default({ x: 240, y: 520 }),
  cursorTo: z.object({ x: z.number(), y: z.number() }).default({ x: 760, y: 310 }),
  cursorLabel: z.string().optional(),
  actionResultText: z.string().optional(),
});

export const MetricsCounterSceneSchema = BaseSceneSchema.extend({
  type: z.literal("MetricsCounterScene"),
  badge: z.string(),
  title: z.string(),
  subtitle: z.string().optional(),
  metrics: z
    .array(
      z.object({
        value: z.number(),
        prefix: z.string().optional(),
        suffix: z.string().optional(),
        decimals: z.number().int().min(0).max(2).default(0),
        label: z.string(),
      })
    )
    .min(1)
    .max(4),
});

export const MobileDesktopSplitSceneSchema = BaseSceneSchema.extend({
  type: z.literal("MobileDesktopSplitScene"),
  badge: z.string(),
  title: z.string(),
  subtitle: z.string(),
  desktopScreenshot: z.string(),
  mobileScreenshot: z.string(),
  url: z.string().default("cicekanaerpdemo.cicekanatechmedia.com"),
});

export const KineticTextSceneSchema = BaseSceneSchema.extend({
  type: z.literal("KineticTextScene"),
  words: z.array(z.string()).min(1).max(8),
  accentWords: z.array(z.string()).default([]),
  subtitle: z.string().optional(),
});

export const BrandOutroSceneSchema = BaseSceneSchema.extend({
  type: z.literal("BrandOutroScene"),
  headline: z.string(),
  subheadline: z.string(),
  ctaText: z.string(),
  websiteUrl: z.string(),
  contactInfo: z.string().optional(),
});

export const SceneSchema = z.discriminatedUnion("type", [
  HookProblemSceneSchema,
  BrowserShowcaseSceneSchema,
  FeatureSpotlightSceneSchema,
  CursorActionSceneSchema,
  MetricsCounterSceneSchema,
  MobileDesktopSplitSceneSchema,
  KineticTextSceneSchema,
  BrandOutroSceneSchema,
]);

export const VideoProjectSchema = z.object({
  meta: z.object({
    title: z.string(),
    fps: z.number().int().min(24).max(60).default(30),
    voiceoverFile: z.string().default(""),
    musicFile: z.string().default("assets/audio/v4/music/bg_tech_full.mp3"),
    musicVolume: z.number().min(0).max(1).default(0.05),
    backdrop: BackdropVariantSchema.default("navy"),
    accentColor: z.string().default("#06B6D4"),
    transitionDurationFrames: z.number().int().min(6).max(45).default(18),
    logoFile: z.string().default("assets/logo/cicekana-erp-logo.png"),
  }),
  scenes: z.array(SceneSchema).min(1),
});

export type VideoProject = z.infer<typeof VideoProjectSchema>;
export type SceneConfig = z.infer<typeof SceneSchema>;
export type TransitionType = z.infer<typeof TransitionTypeSchema>;
export type SfxType = z.infer<typeof SfxTypeSchema>;
