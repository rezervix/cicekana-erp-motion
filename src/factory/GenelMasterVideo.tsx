import genel01Raw from "../projects/genel/genel-01-giris-ve-ozet.json";
import genel02Raw from "../projects/genel/genel-02-takvim.json";
import genel03Raw from "../projects/genel/genel-03-yapilacaklar.json";
import genel04Raw from "../projects/genel/genel-04-notlar.json";
import genel05Raw from "../projects/genel/genel-05-beyaz-tahta.json";
import genel06Raw from "../projects/genel/genel-06-senaryo-ve-kapanis.json";
import { VideoProject, VideoProjectSchema } from "../schema/videoSchema";

export const GENEL_PARTS: Array<{ id: string; project: VideoProject }> = [
  { id: "SunumERPGenel-01", project: VideoProjectSchema.parse(genel01Raw) },
  { id: "SunumERPGenel-02", project: VideoProjectSchema.parse(genel02Raw) },
  { id: "SunumERPGenel-03", project: VideoProjectSchema.parse(genel03Raw) },
  { id: "SunumERPGenel-04", project: VideoProjectSchema.parse(genel04Raw) },
  { id: "SunumERPGenel-05", project: VideoProjectSchema.parse(genel05Raw) },
  { id: "SunumERPGenel-06", project: VideoProjectSchema.parse(genel06Raw) },
];

/**
 * 6 modüler Genel bölümü JSON dosyasını tek bir kesintisiz ana YouTube projesinde birleştirir.
 * Böylece arka plan müziği, beyaz stüdyo zemini ve bölüm geçişleri tek VideoFactory akışında kesintisiz sürer.
 */
export const GENEL_MASTER_PROJECT: VideoProject = VideoProjectSchema.parse({
  meta: {
    ...GENEL_PARTS[0].project.meta,
    title: "Sunum ERP — Genel Modülü Tam YouTube Eğitim Rehberi",
    voiceoverFile: "",
    backdrop: "light",
    accentColor: "#1267E6",
    musicFile: "assets/audio/v4/music/bg_tech_full.mp3",
    musicVolume: 0.055,
    transitionDurationFrames: 15,
    logoFile: "assets/logo/cicekana-erp-logo.png",
  },
  scenes: GENEL_PARTS.flatMap((part) => part.project.scenes),
});
