import React from "react";
import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { AudioManagerV4 } from "./AudioManagerV4";
import { cinematicSlide } from "./CicekanaTransitions";
import { BottomComplianceNote } from "./KineticUI";
import { CicekanaAd02Props } from "./metadata";
import { Scene1Hook } from "./scenes/Scene1Hook";
import { Scene2Omnichannel } from "./scenes/Scene2Omnichannel";
import { Scene3StockSync } from "./scenes/Scene3StockSync";
import { Scene4Warehouse } from "./scenes/Scene4Warehouse";
import { Scene5Procurement } from "./scenes/Scene5Procurement";
import { Scene6Closing } from "./scenes/Scene6Closing";
import { TRANSITION_FRAMES } from "./theme";

export const CicekanaAd02: React.FC<CicekanaAd02Props> = ({
  sceneDurations,
  voiceoverFiles,
  hasVoiceover,
}) => {
  const frame = useCurrentFrame();

  const d1 = sceneDurations[0] ?? 135;
  const d2 = sceneDurations[1] ?? 195;
  const d3 = sceneDurations[2] ?? 225;
  const d4 = sceneDurations[3] ?? 195;
  const d5 = sceneDurations[4] ?? 165;
  const d6 = sceneDurations[5] ?? 120;

  // Compute global start of dark Scene 1 end & dark Scene 6 closing for disclaimer contrast
  const scene2Start = d1 - TRANSITION_FRAMES;
  const closingStart =
    d1 + d2 + d3 + d4 + d5 - 5 * TRANSITION_FRAMES;
  const isDarkFrame = frame < scene2Start - 5 || frame >= closingStart - 5;

  const timing = linearTiming({ durationInFrames: TRANSITION_FRAMES });

  return (
    <AbsoluteFill>
      <AudioManagerV4
        sceneDurations={sceneDurations}
        voiceoverFiles={voiceoverFiles}
        hasVoiceover={hasVoiceover}
      />

      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={d1} name="Sahne 1 - Stok Problemi Kanca">
          <Scene1Hook />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={cinematicSlide({ direction: "right", blurPx: 8 })}
          timing={timing}
        />

        <TransitionSeries.Sequence durationInFrames={d2} name="Sahne 2 - Omnichannel Komuta">
          <Scene2Omnichannel />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={cinematicSlide({ direction: "left", blurPx: 7 })}
          timing={timing}
        />

        <TransitionSeries.Sequence durationInFrames={d3} name="Sahne 3 - Canlı Stok Senkronu">
          <Scene3StockSync />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={cinematicSlide({ direction: "up", blurPx: 7 })}
          timing={timing}
        />

        <TransitionSeries.Sequence durationInFrames={d4} name="Sahne 4 - WMS Depo Akışı">
          <Scene4Warehouse />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={cinematicSlide({ direction: "right", blurPx: 7 })}
          timing={timing}
        />

        <TransitionSeries.Sequence durationInFrames={d5} name="Sahne 5 - Akıllı Satın Alma">
          <Scene5Procurement />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade({ shouldFadeOutExitingScene: true })}
          timing={timing}
        />

        <TransitionSeries.Sequence durationInFrames={d6} name="Sahne 6 - Çiçekana ERP Zirve">
          <Scene6Closing />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      {/* Single unified compliance disclaimer adapting contrast cleanly per stage */}
      <BottomComplianceNote lightText={isDarkFrame} />
    </AbsoluteFill>
  );
};
