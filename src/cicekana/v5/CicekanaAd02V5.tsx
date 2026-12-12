import React from "react";
import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { AbsoluteFill } from "remotion";
import { AudioManagerV5 } from "./AudioManagerV5";
import { CicekanaAd02V5Props } from "./metadata";
import { BottomDisclaimerV5, smoothPush } from "./MotionUI";
import { Scene1Hook } from "./scenes/Scene1Hook";
import { Scene2Inventory } from "./scenes/Scene2Inventory";
import { Scene3Orders } from "./scenes/Scene3Orders";
import { Scene4Rop } from "./scenes/Scene4Rop";
import { Scene4Wms } from "./scenes/Scene4Wms";
import { Scene5Closing } from "./scenes/Scene5Closing";
import { TRANSITION_FRAMES_V5 } from "./timing";

export const CicekanaAd02V5: React.FC<CicekanaAd02V5Props> = ({
  sceneDurations,
  voiceoverFile,
}) => {
  const d1 = sceneDurations[0] ?? 248;
  const d2 = sceneDurations[1] ?? 302;
  const d3 = sceneDurations[2] ?? 280;
  const d4a = sceneDurations[3] ?? 119;
  const d4b = sceneDurations[4] ?? 181;
  const d5 = sceneDurations[5] ?? 310;

  const timing = linearTiming({ durationInFrames: TRANSITION_FRAMES_V5 });

  return (
    <AbsoluteFill style={{ backgroundColor: "#060A09" }}>
      <AudioManagerV5 sceneDurations={sceneDurations} voiceoverFile={voiceoverFile} />

      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={d1} name="Sahne 1 - Kör Nokta ve 0 Stok">
          <Scene1Hook />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={smoothPush({ direction: "right" })}
          timing={timing}
        />

        <TransitionSeries.Sequence durationInFrames={d2} name="Sahne 2 - Envanter ve 4 Depo">
          <Scene2Inventory />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={smoothPush({ direction: "right" })}
          timing={timing}
        />

        <TransitionSeries.Sequence durationInFrames={d3} name="Sahne 3 - Omnichannel Sipariş">
          <Scene3Orders />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={smoothPush({ direction: "up" })}
          timing={timing}
        />

        <TransitionSeries.Sequence durationInFrames={d4a} name="Sahne 4A - WMS 5 Adım">
          <Scene4Wms />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={smoothPush({ direction: "right" })}
          timing={timing}
        />

        <TransitionSeries.Sequence durationInFrames={d4b} name="Sahne 4B - Akıllı Satın Alma ROP">
          <Scene4Rop />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade({ shouldFadeOutExitingScene: true })}
          timing={timing}
        />

        <TransitionSeries.Sequence durationInFrames={d5} name="Sahne 5 - Marka ve Canlı Demo">
          <Scene5Closing />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      <BottomDisclaimerV5 />
    </AbsoluteFill>
  );
};

