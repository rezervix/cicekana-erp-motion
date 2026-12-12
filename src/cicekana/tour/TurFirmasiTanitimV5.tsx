import React from "react";
import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { AbsoluteFill } from "remotion";
import { AudioManagerTour } from "./AudioManagerTour";
import { TurFirmasiTanitimV5Props } from "./metadata";
import { Scene01Opening } from "./scenes/Scene01Opening";
import { Scene02SectorDashboard } from "./scenes/Scene02SectorDashboard";
import { Scene03TourPlanning } from "./scenes/Scene03TourPlanning";
import { Scene04MobileField } from "./scenes/Scene04MobileField";
import { Scene05B2BPartnerNetwork } from "./scenes/Scene05B2BPartnerNetwork";
import { Scene06FleetPlanning } from "./scenes/Scene06FleetPlanning";
import { Scene07VehicleCheckInOut } from "./scenes/Scene07VehicleCheckInOut";
import { Scene08FleetCostsAndKabis } from "./scenes/Scene08FleetCostsAndKabis";
import { Scene09CorporateCrm } from "./scenes/Scene09CorporateCrm";
import { Scene10HrAndTeam } from "./scenes/Scene10HrAndTeam";
import { Scene11FinanceAndManagement } from "./scenes/Scene11FinanceAndManagement";
import { Scene12AccommodationAllotment } from "./scenes/Scene12AccommodationAllotment";
import { Scene13Closing } from "./scenes/Scene13Closing";
import { BRAND_TOUR } from "./theme";
import {
  DEFAULT_SCENE_DURATIONS_TOUR,
  TRANSITION_FRAMES_TOUR,
} from "./timing";
import { smoothTourSlide } from "./TourUi";

export const TurFirmasiTanitimV5: React.FC<TurFirmasiTanitimV5Props> = ({
  sceneDurations,
  voiceoverFile,
}) => {
  const d =
    sceneDurations.length === 13
      ? sceneDurations
      : DEFAULT_SCENE_DURATIONS_TOUR;
  const timing = linearTiming({ durationInFrames: TRANSITION_FRAMES_TOUR });

  return (
    <AbsoluteFill style={{ backgroundColor: BRAND_TOUR.white }}>
      <AudioManagerTour sceneDurations={d} voiceoverFile={voiceoverFile} />

      <TransitionSeries>
        <TransitionSeries.Sequence
          durationInFrames={d[0]}
          name="Sahne 01 - Giriş ve Operasyonel Bütünlük"
        >
          <Scene01Opening />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade({ shouldFadeOutExitingScene: true })}
          timing={timing}
        />

        <TransitionSeries.Sequence
          durationInFrames={d[1]}
          name="Sahne 02 - Turizm ve Ağırlama Sektörel Yönetim Panosu"
        >
          <Scene02SectorDashboard />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={smoothTourSlide({ direction: "right" })}
          timing={timing}
        />

        <TransitionSeries.Sequence
          durationInFrames={d[2]}
          name="Sahne 03 - Tur Planlama, Kontenjan ve Kaynak Ataması"
        >
          <Scene03TourPlanning />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={smoothTourSlide({ direction: "right" })}
          timing={timing}
        />

        <TransitionSeries.Sequence
          durationInFrames={d[3]}
          name="Sahne 04 - Rehber ve Şoför Mobil Saha Ekranı"
        >
          <Scene04MobileField />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={smoothTourSlide({ direction: "up" })}
          timing={timing}
        />

        <TransitionSeries.Sequence
          durationInFrames={d[4]}
          name="Sahne 05 - B2B İş Ortağı Ağı ve Ortak Kaynak Havuzu"
        >
          <Scene05B2BPartnerNetwork />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={smoothTourSlide({ direction: "right" })}
          timing={timing}
        />

        <TransitionSeries.Sequence
          durationInFrames={d[5]}
          name="Sahne 06 - Filo Planlama, Müsaitlik Gantt ve Sözleşmeler"
        >
          <Scene06FleetPlanning />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={smoothTourSlide({ direction: "right" })}
          timing={timing}
        />

        <TransitionSeries.Sequence
          durationInFrames={d[6]}
          name="Sahne 07 - Araç Teslim ve İade Ekspertiz Kontrolleri"
        >
          <Scene07VehicleCheckInOut />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={smoothTourSlide({ direction: "up" })}
          timing={timing}
        />

        <TransitionSeries.Sequence
          durationInFrames={d[7]}
          name="Sahne 08 - Filo Maliyetleri, HGS/Ceza, KABİS ve Araç Kârlılığı"
        >
          <Scene08FleetCostsAndKabis />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={smoothTourSlide({ direction: "right" })}
          timing={timing}
        />

        <TransitionSeries.Sequence
          durationInFrames={d[8]}
          name="Sahne 09 - Müşteri Yönetimi ve Kurumsal CRM"
        >
          <Scene09CorporateCrm />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={smoothTourSlide({ direction: "right" })}
          timing={timing}
        />

        <TransitionSeries.Sequence
          durationInFrames={d[9]}
          name="Sahne 10 - Ekip, İK, Personel Talepleri ve Yetkilendirme"
        >
          <Scene10HrAndTeam />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={smoothTourSlide({ direction: "up" })}
          timing={timing}
        />

        <TransitionSeries.Sequence
          durationInFrames={d[10]}
          name="Sahne 11 - Kurumsal Finans, Gösterge Paneli ve Şirket Takvimi"
        >
          <Scene11FinanceAndManagement />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={smoothTourSlide({ direction: "right" })}
          timing={timing}
        />

        <TransitionSeries.Sequence
          durationInFrames={d[11]}
          name="Sahne 12 - Konaklama ve Acente Oda Allotmanı"
        >
          <Scene12AccommodationAllotment />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade({ shouldFadeOutExitingScene: true })}
          timing={timing}
        />

        <TransitionSeries.Sequence
          durationInFrames={d[12]}
          name="Sahne 13 - Kapanış ve Bütünleşik Turizm ERP Özeti"
        >
          <Scene13Closing />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
