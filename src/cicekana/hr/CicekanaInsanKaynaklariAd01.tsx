import React from "react";
import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { AbsoluteFill } from "remotion";
import { AudioManagerHr } from "./AudioManagerHr";
import { CicekanaInsanKaynaklariAd01Props } from "./metadata";
import { HrComplianceNote, smoothHrSlide } from "./MotionTypography";
import { Scene1AttentionHook } from "./scenes/Scene1AttentionHook";
import { Scene2CentralHub } from "./scenes/Scene2CentralHub";
import { Scene3HrTalentPool } from "./scenes/Scene3HrTalentPool";
import { Scene4RequestCenter } from "./scenes/Scene4RequestCenter";
import { Scene5UnifiedSystem } from "./scenes/Scene5UnifiedSystem";
import { Scene6ClosingCta } from "./scenes/Scene6ClosingCta";
import { BRAND_HR } from "./theme";
import { TRANSITION_FRAMES_HR } from "./timing";

export const CicekanaInsanKaynaklariAd01: React.FC<
  CicekanaInsanKaynaklariAd01Props
> = ({ sceneDurations, voiceoverFile }) => {
  const d1 = sceneDurations[0] ?? 207;
  const d2 = sceneDurations[1] ?? 296;
  const d3 = sceneDurations[2] ?? 374;
  const d4 = sceneDurations[3] ?? 384;
  const d5 = sceneDurations[4] ?? 193;
  const d6 = sceneDurations[5] ?? 202;

  const timing = linearTiming({ durationInFrames: TRANSITION_FRAMES_HR });

  return (
    <AbsoluteFill style={{ backgroundColor: BRAND_HR.canvas }}>
      <AudioManagerHr
        sceneDurations={sceneDurations}
        voiceoverFile={voiceoverFile}
      />

      <TransitionSeries>
        <TransitionSeries.Sequence
          durationInFrames={d1}
          name="Sahne 1 - Dikkat Çekici Giriş"
        >
          <Scene1AttentionHook />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={smoothHrSlide({ direction: "right" })}
          timing={timing}
        />

        <TransitionSeries.Sequence
          durationInFrames={d2}
          name="Sahne 2 - Tek Merkezden Yönetim"
        >
          <Scene2CentralHub />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={smoothHrSlide({ direction: "up" })}
          timing={timing}
        />

        <TransitionSeries.Sequence
          durationInFrames={d3}
          name="Sahne 3 - İnsan Kaynakları & Yetenek Havuzu"
        >
          <Scene3HrTalentPool />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={smoothHrSlide({ direction: "right" })}
          timing={timing}
        />

        <TransitionSeries.Sequence
          durationInFrames={d4}
          name="Sahne 4 - Personel Talep Merkezi"
        >
          <Scene4RequestCenter />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={smoothHrSlide({ direction: "up" })}
          timing={timing}
        />

        <TransitionSeries.Sequence
          durationInFrames={d5}
          name="Sahne 5 - Birleşik Yönetim"
        >
          <Scene5UnifiedSystem />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade({ shouldFadeOutExitingScene: true })}
          timing={timing}
        />

        <TransitionSeries.Sequence
          durationInFrames={d6}
          name="Sahne 6 - Logo ve CTA"
        >
          <Scene6ClosingCta />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      <HrComplianceNote />
    </AbsoluteFill>
  );
};

