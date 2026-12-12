import React from "react";
import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { AbsoluteFill } from "remotion";
import { AudioManagerFinance } from "./AudioManagerFinance";
import { CicekanaFinansAd01Props } from "./metadata";
import { FinanceComplianceNote, smoothFinanceSlide } from "./MotionTypography";
import { Scene1Confrontation } from "./scenes/Scene1Confrontation";
import { Scene2Overview } from "./scenes/Scene2Overview";
import { Scene3CashAndExpenses } from "./scenes/Scene3CashAndExpenses";
import { Scene4ErpContext } from "./scenes/Scene4ErpContext";
import { Scene5Closing } from "./scenes/Scene5Closing";
import { TRANSITION_FRAMES_FINANCE } from "./timing";

export const CicekanaFinansAd01: React.FC<CicekanaFinansAd01Props> = ({
  sceneDurations,
  voiceoverFile,
}) => {
  const d1 = sceneDurations[0] ?? 210;
  const d2 = sceneDurations[1] ?? 358;
  const d3 = sceneDurations[2] ?? 323;
  const d4 = sceneDurations[3] ?? 369;
  const d5 = sceneDurations[4] ?? 228;

  const timing = linearTiming({ durationInFrames: TRANSITION_FRAMES_FINANCE });

  return (
    <AbsoluteFill style={{ backgroundColor: "#040B14" }}>
      <AudioManagerFinance
        sceneDurations={sceneDurations}
        voiceoverFile={voiceoverFile}
      />

      <TransitionSeries>
        <TransitionSeries.Sequence
          durationInFrames={d1}
          name="Sahne 1 - Finansal Yüzleşme"
        >
          <Scene1Confrontation />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={smoothFinanceSlide({ direction: "right" })}
          timing={timing}
        />

        <TransitionSeries.Sequence
          durationInFrames={d2}
          name="Sahne 2 - Tek Bakışta Finansal Görünüm"
        >
          <Scene2Overview />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={smoothFinanceSlide({ direction: "up" })}
          timing={timing}
        />

        <TransitionSeries.Sequence
          durationInFrames={d3}
          name="Sahne 3 - Nakit Akışı ve Harcama Dağılımı"
        >
          <Scene3CashAndExpenses />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={smoothFinanceSlide({ direction: "right" })}
          timing={timing}
        />

        <TransitionSeries.Sequence
          durationInFrames={d4}
          name="Sahne 4 - ERP İçinde Finansal Yönetim"
        >
          <Scene4ErpContext />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade({ shouldFadeOutExitingScene: true })}
          timing={timing}
        />

        <TransitionSeries.Sequence
          durationInFrames={d5}
          name="Sahne 5 - Marka ve Canlı Demo Çağrısı"
        >
          <Scene5Closing />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      <FinanceComplianceNote />
    </AbsoluteFill>
  );
};
