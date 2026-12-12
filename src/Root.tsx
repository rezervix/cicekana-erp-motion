import { z } from "zod";
import { Composition } from "remotion";
import { VideoFactory } from "./factory/VideoFactory";
import {
  GENEL_MASTER_PROJECT,
  GENEL_PARTS,
} from "./factory/GenelMasterVideo";
import {
  calculateVideoFactoryMetadata,
  computeFactoryTotalFrames,
} from "./factory/metadata";
import turFirmasiRaw from "./projects/tur-firmasi.json";
import { VideoProjectSchema } from "./schema/videoSchema";
import { MyComposition } from "./Composition";
import { AD01_DURATION, CicekanaAd01 } from "./cicekana/CicekanaAd01";
import { VIDEO } from "./cicekana/content";
import { CicekanaAd01_v3 } from "./cicekana/v3/CicekanaAd01_v3";
import { VIDEO as VIDEO_V3 } from "./cicekana/v3/theme";
import { CicekanaAd02 } from "./cicekana/v4/CicekanaAd02";
import {
  calculateAd02Metadata,
  computeTotalAd02Frames,
  DEFAULT_AD02_PROPS,
} from "./cicekana/v4/metadata";
import { DEFAULT_SCENE_DURATIONS, VIDEO_V4 } from "./cicekana/v4/theme";
import { CicekanaAd02V5 } from "./cicekana/v5/CicekanaAd02V5";
import {
  calculateAd02V5Metadata,
  DEFAULT_AD02_V5_PROPS,
} from "./cicekana/v5/metadata";
import { VIDEO_V5 } from "./cicekana/v5/theme";
import { computeTotalV5Frames, DEFAULT_SCENE_DURATIONS_V5 } from "./cicekana/v5/timing";
import { CicekanaFinansAd01 } from "./cicekana/finance/CicekanaFinansAd01";
import {
  calculateFinanceAdMetadata,
  DEFAULT_FINANCE_AD_PROPS,
} from "./cicekana/finance/metadata";
import { VIDEO_FINANCE } from "./cicekana/finance/theme";
import {
  computeTotalFinanceFrames,
  DEFAULT_SCENE_DURATIONS_FINANCE,
} from "./cicekana/finance/timing";
import { CicekanaMusterilerAd01 } from "./cicekana/customers/CicekanaMusterilerAd01";
import {
  calculateCustomersAdMetadata,
  DEFAULT_CUSTOMERS_AD_PROPS,
} from "./cicekana/customers/metadata";
import { VIDEO_CUSTOMERS } from "./cicekana/customers/theme";
import {
  computeTotalCustomersFrames,
  DEFAULT_SCENE_DURATIONS_CUSTOMERS,
} from "./cicekana/customers/timing";
import { CicekanaInsanKaynaklariAd01 } from "./cicekana/hr/CicekanaInsanKaynaklariAd01";
import {
  calculateHrAdMetadata,
  DEFAULT_HR_AD_PROPS,
} from "./cicekana/hr/metadata";
import { VIDEO_HR } from "./cicekana/hr/theme";
import {
  computeTotalHrFrames,
  DEFAULT_SCENE_DURATIONS_HR,
} from "./cicekana/hr/timing";
import { CicekanaOtelTanitim01 } from "./cicekana/hotel/CicekanaOtelTanitim01";
import {
  calculateHotelAdMetadata,
  DEFAULT_HOTEL_AD_PROPS,
} from "./cicekana/hotel/metadata";
import { VIDEO_HOTEL } from "./cicekana/hotel/theme";
import {
  computeTotalHotelFrames,
  DEFAULT_SCENE_DURATIONS_HOTEL,
} from "./cicekana/hotel/timing";
import { TurFirmasiTanitimV5 } from "./cicekana/tour/TurFirmasiTanitimV5";
import { SunumReelVideo } from "./sunum/ReelsVideo";
import { getReelDurationInFrames, SunumReelSchema } from "./sunum/schema";
import {
  calculateTourAdMetadata,
  DEFAULT_TOUR_AD_PROPS,
} from "./cicekana/tour/metadata";
import { VIDEO_TOUR } from "./cicekana/tour/theme";
import {
  computeTotalTourFrames,
  DEFAULT_SCENE_DURATIONS_TOUR,
} from "./cicekana/tour/timing";

const defaultSunumReelProject = SunumReelSchema.parse({
  id: "sunum-reel-preview",
  format: "organic",
  title: "Sunum ERP Reels Önizleme",
  hook: "Stoklarınızı tahmin ederek mi yönetiyorsunuz?",
  problem: "Stok bilgisi farklı dosyalarda kaldığında, kritik ürünleri ve siparişleri zamanında takip etmek zorlaşır.",
  solution: "Stok, depo ve tedarik süreçlerini tek bir operasyon akışında takip edin.",
  screenshotKey: "inventory",
  moduleLabel: "Stok ve Envanter",
  proofPoints: ["Stok kartları ve depo bakiyeleri", "Lot, seri ve maliyet takibi", "Satın alma ve depo iş akışları"],
  proofDisclaimer: "Görüntü ve örnek kayıtlar demo ortamındandır.",
  cta: "İşletmenizin operasyonunu daha net yönetin.",
  website: "Sunum ERP",
  voiceScenes: [
    "Yalnızca stok bakiyesini bilmek, depo yönetimi için yeterli mi?",
    "Kritik ürünler farklı tablolarda kaldığında, yanlış karar riski artar.",
    "Sunum ERP, stok kartları ve depo bakiyelerini aynı yapı içinde izler.",
    "Lot, seri, maliyet ve satın alma akışlarını birlikte takip edebilirsiniz.",
    "İşletmenizin operasyonunu daha net görmek için Sunum ERP'yi inceleyin."
  ],
  voiceoverFiles: [
    "audio/genel/s01.mp3",
    "audio/genel/s02.mp3",
    "audio/genel/s03.mp3",
    "audio/genel/s04.mp3",
    "audio/genel/s05.mp3"
  ],
  sceneDurations: [180, 210, 300, 210, 180],
  musicFile: "assets/audio/v4/music/bg_tech_full.mp3",
  musicVolume: 0.07,
  accentColor: "#22C55E"
});

export const RemotionRoot: React.FC = () => {
  const defaultFactoryProject = VideoProjectSchema.parse(turFirmasiRaw);
  const defaultFactoryFrames = computeFactoryTotalFrames(defaultFactoryProject);
  const factorySchema = z.object({ project: VideoProjectSchema });
  const genelMasterFrames = computeFactoryTotalFrames(GENEL_MASTER_PROJECT);

  return (
    <>
      <Composition
        id="SunumERPModuleTraining"
        component={VideoFactory}
        durationInFrames={genelMasterFrames}
        fps={GENEL_MASTER_PROJECT.meta.fps}
        width={1920}
        height={1080}
        schema={factorySchema}
        defaultProps={{ project: GENEL_MASTER_PROJECT }}
        calculateMetadata={calculateVideoFactoryMetadata}
      />
      <Composition
        id="SunumERPGenelYouTube"
        component={VideoFactory}
        durationInFrames={genelMasterFrames}
        fps={GENEL_MASTER_PROJECT.meta.fps}
        width={1920}
        height={1080}
        schema={factorySchema}
        defaultProps={{ project: GENEL_MASTER_PROJECT }}
        calculateMetadata={calculateVideoFactoryMetadata}
      />
      {GENEL_PARTS.map(({ id, project }) => (
        <Composition
          key={id}
          id={id}
          component={VideoFactory}
          durationInFrames={computeFactoryTotalFrames(project)}
          fps={project.meta.fps}
          width={1920}
          height={1080}
          schema={factorySchema}
          defaultProps={{ project }}
          calculateMetadata={calculateVideoFactoryMetadata}
        />
      ))}
      <Composition
        id="SunumReel9x16"
        component={SunumReelVideo}
        durationInFrames={getReelDurationInFrames(defaultSunumReelProject.sceneDurations)}
        fps={30}
        width={1080}
        height={1920}
        schema={z.object({ project: SunumReelSchema })}
        defaultProps={{ project: defaultSunumReelProject }}
        calculateMetadata={({ props }) => ({
          durationInFrames: getReelDurationInFrames(props.project.sceneDurations),
          props,
        })}
      />
      <Composition
        id="VideoFactory-16x9"
        component={VideoFactory}
        durationInFrames={defaultFactoryFrames}
        fps={defaultFactoryProject.meta.fps}
        width={1920}
        height={1080}
        schema={factorySchema}
        defaultProps={{ project: defaultFactoryProject }}
        calculateMetadata={calculateVideoFactoryMetadata}
      />
      <Composition
        id="VideoFactory-1x1"
        component={VideoFactory}
        durationInFrames={defaultFactoryFrames}
        fps={defaultFactoryProject.meta.fps}
        width={1080}
        height={1080}
        schema={factorySchema}
        defaultProps={{ project: defaultFactoryProject }}
        calculateMetadata={calculateVideoFactoryMetadata}
      />
      <Composition
        id="VideoFactory-9x16"
        component={VideoFactory}
        durationInFrames={defaultFactoryFrames}
        fps={defaultFactoryProject.meta.fps}
        width={1080}
        height={1920}
        schema={factorySchema}
        defaultProps={{ project: defaultFactoryProject }}
        calculateMetadata={calculateVideoFactoryMetadata}
      />
      <MyComposition />
      <Composition
        id="CicekanaAd01"
        component={CicekanaAd01}
        durationInFrames={AD01_DURATION}
        fps={VIDEO.fps}
        width={VIDEO.width}
        height={VIDEO.height}
      />
      <Composition
        id="CicekanaAd01v3"
        component={CicekanaAd01_v3}
        durationInFrames={VIDEO_V3.totalFrames}
        fps={VIDEO_V3.fps}
        width={VIDEO_V3.width}
        height={VIDEO_V3.height}
      />
      <Composition
        id="CicekanaAd02"
        component={CicekanaAd02}
        durationInFrames={computeTotalAd02Frames(DEFAULT_SCENE_DURATIONS)}
        fps={VIDEO_V4.fps}
        width={VIDEO_V4.width}
        height={VIDEO_V4.height}
        defaultProps={DEFAULT_AD02_PROPS}
        calculateMetadata={calculateAd02Metadata}
      />
      <Composition
        id="CicekanaAd02V5"
        component={CicekanaAd02V5}
        durationInFrames={computeTotalV5Frames(DEFAULT_SCENE_DURATIONS_V5)}
        fps={VIDEO_V5.fps}
        width={VIDEO_V5.width}
        height={VIDEO_V5.height}
        defaultProps={DEFAULT_AD02_V5_PROPS}
        calculateMetadata={calculateAd02V5Metadata}
      />
      <Composition
        id="CicekanaFinansAd01"
        component={CicekanaFinansAd01}
        durationInFrames={computeTotalFinanceFrames(DEFAULT_SCENE_DURATIONS_FINANCE)}
        fps={VIDEO_FINANCE.fps}
        width={VIDEO_FINANCE.width}
        height={VIDEO_FINANCE.height}
        defaultProps={DEFAULT_FINANCE_AD_PROPS}
        calculateMetadata={calculateFinanceAdMetadata}
      />
      <Composition
        id="CicekanaMusterilerAd01"
        component={CicekanaMusterilerAd01}
        durationInFrames={computeTotalCustomersFrames(DEFAULT_SCENE_DURATIONS_CUSTOMERS)}
        fps={VIDEO_CUSTOMERS.fps}
        width={VIDEO_CUSTOMERS.width}
        height={VIDEO_CUSTOMERS.height}
        defaultProps={DEFAULT_CUSTOMERS_AD_PROPS}
        calculateMetadata={calculateCustomersAdMetadata}
      />
      <Composition
        id="CicekanaInsanKaynaklariAd01"
        component={CicekanaInsanKaynaklariAd01}
        durationInFrames={computeTotalHrFrames(DEFAULT_SCENE_DURATIONS_HR)}
        fps={VIDEO_HR.fps}
        width={VIDEO_HR.width}
        height={VIDEO_HR.height}
        defaultProps={DEFAULT_HR_AD_PROPS}
        calculateMetadata={calculateHrAdMetadata}
      />
      <Composition
        id="CicekanaOtelTanitim01"
        component={CicekanaOtelTanitim01}
        durationInFrames={computeTotalHotelFrames(DEFAULT_SCENE_DURATIONS_HOTEL)}
        fps={VIDEO_HOTEL.fps}
        width={VIDEO_HOTEL.width}
        height={VIDEO_HOTEL.height}
        defaultProps={DEFAULT_HOTEL_AD_PROPS}
        calculateMetadata={calculateHotelAdMetadata}
      />
      <Composition
        id="TurFirmasiTanitimV5"
        component={TurFirmasiTanitimV5}
        durationInFrames={computeTotalTourFrames(DEFAULT_SCENE_DURATIONS_TOUR)}
        fps={VIDEO_TOUR.fps}
        width={VIDEO_TOUR.width}
        height={VIDEO_TOUR.height}
        defaultProps={DEFAULT_TOUR_AD_PROPS}
        calculateMetadata={calculateTourAdMetadata}
      />
    </>
  );
};
