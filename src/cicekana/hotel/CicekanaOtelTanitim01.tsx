import React from "react";
import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { AbsoluteFill } from "remotion";
import { AudioManagerHotel } from "./AudioManagerHotel";
import { smoothHotelSlide } from "./HotelUi";
import { CicekanaOtelTanitim01Props } from "./metadata";
import { Scene01Opening } from "./scenes/Scene01Opening";
import { Scene02UnifiedPlatform } from "./scenes/Scene02UnifiedPlatform";
import { Scene03DashboardAndFloorPlan } from "./scenes/Scene03DashboardAndFloorPlan";
import { Scene04ReservationsAndCheckIn } from "./scenes/Scene04ReservationsAndCheckIn";
import { Scene05RoomTypesAndAllotment } from "./scenes/Scene05RoomTypesAndAllotment";
import { Scene06KbsPreparation } from "./scenes/Scene06KbsPreparation";
import { Scene07SplitFolioAndMinibar } from "./scenes/Scene07SplitFolioAndMinibar";
import { Scene08HousekeepingAndMaintenance } from "./scenes/Scene08HousekeepingAndMaintenance";
import { Scene09B2BPartnerNetwork } from "./scenes/Scene09B2BPartnerNetwork";
import { Scene10ReportsAndErpSuite } from "./scenes/Scene10ReportsAndErpSuite";
import { Scene11Closing } from "./scenes/Scene11Closing";
import { BRAND_HOTEL } from "./theme";
import {
  DEFAULT_SCENE_DURATIONS_HOTEL,
  TRANSITION_FRAMES_HOTEL,
} from "./timing";

export const CicekanaOtelTanitim01: React.FC<CicekanaOtelTanitim01Props> = ({
  sceneDurations,
  voiceoverFile,
}) => {
  const d = sceneDurations.length === 11 ? sceneDurations : DEFAULT_SCENE_DURATIONS_HOTEL;
  const timing = linearTiming({ durationInFrames: TRANSITION_FRAMES_HOTEL });

  return (
    <AbsoluteFill style={{ backgroundColor: BRAND_HOTEL.white }}>
      <AudioManagerHotel
        sceneDurations={d}
        voiceoverFile={voiceoverFile}
      />

      <TransitionSeries>
        <TransitionSeries.Sequence
          durationInFrames={d[0]}
          name="Sahne 1 - Güçlü Açılış"
        >
          <Scene01Opening />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade({ shouldFadeOutExitingScene: true })}
          timing={timing}
        />

        <TransitionSeries.Sequence
          durationInFrames={d[1]}
          name="Sahne 2 - Dağınık Süreçlerden Tek Platform'a"
        >
          <Scene02UnifiedPlatform />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={smoothHotelSlide({ direction: "right" })}
          timing={timing}
        />

        <TransitionSeries.Sequence
          durationInFrames={d[2]}
          name="Sahne 3 - Otel Yönetim Paneli ve Kat Planı"
        >
          <Scene03DashboardAndFloorPlan />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={smoothHotelSlide({ direction: "right" })}
          timing={timing}
        />

        <TransitionSeries.Sequence
          durationInFrames={d[3]}
          name="Sahne 4 - Rezervasyon ve Check-In / Check-Out"
        >
          <Scene04ReservationsAndCheckIn />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={smoothHotelSlide({ direction: "up" })}
          timing={timing}
        />

        <TransitionSeries.Sequence
          durationInFrames={d[4]}
          name="Sahne 5 - Oda Tipleri, Tarifeler ve Acenta Kontenjanı"
        >
          <Scene05RoomTypesAndAllotment />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={smoothHotelSlide({ direction: "right" })}
          timing={timing}
        />

        <TransitionSeries.Sequence
          durationInFrames={d[5]}
          name="Sahne 6 - KBS Hazırlık"
        >
          <Scene06KbsPreparation />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={smoothHotelSlide({ direction: "right" })}
          timing={timing}
        />

        <TransitionSeries.Sequence
          durationInFrames={d[6]}
          name="Sahne 7 - Split Folio ve Minibar"
        >
          <Scene07SplitFolioAndMinibar />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={smoothHotelSlide({ direction: "up" })}
          timing={timing}
        />

        <TransitionSeries.Sequence
          durationInFrames={d[7]}
          name="Sahne 8 - Housekeeping ve Teknik Servis"
        >
          <Scene08HousekeepingAndMaintenance />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={smoothHotelSlide({ direction: "right" })}
          timing={timing}
        />

        <TransitionSeries.Sequence
          durationInFrames={d[8]}
          name="Sahne 9 - B2B Partner Ağı"
        >
          <Scene09B2BPartnerNetwork />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={smoothHotelSlide({ direction: "right" })}
          timing={timing}
        />

        <TransitionSeries.Sequence
          durationInFrames={d[9]}
          name="Sahne 10 - Yönetim Raporları ve Kurumsal ERP"
        >
          <Scene10ReportsAndErpSuite />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade({ shouldFadeOutExitingScene: true })}
          timing={timing}
        />

        <TransitionSeries.Sequence
          durationInFrames={d[10]}
          name="Sahne 11 - Marka Kapanışı ve CTA"
        >
          <Scene11Closing />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
