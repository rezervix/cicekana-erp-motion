import React from "react";
import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { AbsoluteFill } from "remotion";
import { AudioManagerCustomers } from "./AudioManagerCustomers";
import { CicekanaMusterilerAd01Props } from "./metadata";
import {
  CustomersComplianceNote,
  smoothCustomersSlide,
} from "./MotionTypography";
import { Scene1Hook } from "./Scene1Hook";
import { Scene2Portfolio } from "./Scene2Portfolio";
import { Scene3CustomerScore } from "./Scene3CustomerScore";
import { Scene4RelatedPeople } from "./Scene4RelatedPeople";
import { Scene5Closing } from "./Scene5Closing";
import { BRAND_CUSTOMERS } from "./theme";
import { TRANSITION_FRAMES_CUSTOMERS } from "./timing";

export const CicekanaMusterilerAd01: React.FC<CicekanaMusterilerAd01Props> = ({
  sceneDurations,
  voiceoverFile,
}) => {
  const d1 = sceneDurations[0] ?? 393;
  const d2 = sceneDurations[1] ?? 289;
  const d3 = sceneDurations[2] ?? 376;
  const d4 = sceneDurations[3] ?? 384;
  const d5 = sceneDurations[4] ?? 436;

  const timing = linearTiming({
    durationInFrames: TRANSITION_FRAMES_CUSTOMERS,
  });

  return (
    <AbsoluteFill style={{ backgroundColor: BRAND_CUSTOMERS.canvas }}>
      <AudioManagerCustomers
        sceneDurations={sceneDurations}
        voiceoverFile={voiceoverFile}
      />

      <TransitionSeries>
        <TransitionSeries.Sequence
          durationInFrames={d1}
          name="Sahne 1 - Müşteri Hafızanız Nerede?"
        >
          <Scene1Hook />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={smoothCustomersSlide({ direction: "right" })}
          timing={timing}
        />

        <TransitionSeries.Sequence
          durationInFrames={d2}
          name="Sahne 2 - B2B Portföy ve Hızlı Liste"
        >
          <Scene2Portfolio />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={smoothCustomersSlide({ direction: "up" })}
          timing={timing}
        />

        <TransitionSeries.Sequence
          durationInFrames={d3}
          name="Sahne 3 - İletişim Bilgileri ve Müşteri Skoru"
        >
          <Scene3CustomerScore />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={smoothCustomersSlide({ direction: "right" })}
          timing={timing}
        />

        <TransitionSeries.Sequence
          durationInFrames={d4}
          name="Sahne 4 - 7 Sekme ve İlişkili Kişiler"
        >
          <Scene4RelatedPeople />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade({ shouldFadeOutExitingScene: true })}
          timing={timing}
        />

        <TransitionSeries.Sequence
          durationInFrames={d5}
          name="Sahne 5 - Marka ve Kapanış"
        >
          <Scene5Closing />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      <CustomersComplianceNote />
    </AbsoluteFill>
  );
};

