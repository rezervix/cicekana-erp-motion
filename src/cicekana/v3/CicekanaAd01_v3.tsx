import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { AudioManager } from "./AudioManager";
import { Scene1Hook } from "./scenes/Scene1Hook";
import { Scene2Omnichannel } from "./scenes/Scene2Omnichannel";
import { Scene3StockSync } from "./scenes/Scene3StockSync";
import { Scene4Warehouse } from "./scenes/Scene4Warehouse";
import { Scene5Closing } from "./scenes/Scene5Closing";
import { BottomDisclaimer, StoryboardProgress, TechBackground } from "./TechBackground";
import { DURATIONS } from "./theme";

export const CicekanaAd01_v3: React.FC = () => {
  const f1 = 0;
  const f2 = DURATIONS.scene1; // 90
  const f3 = f2 + DURATIONS.scene2; // 180
  const f4 = f3 + DURATIONS.scene3; // 330
  const f5 = f4 + DURATIONS.scene4; // 450

  return (
    <AbsoluteFill style={{ background: "#F8FAFC" }}>
      {/* 3 Audio Layers: Music, Turkish Voiceover, Sound Effects */}
      <AudioManager />

      {/* Visual Tech Background & Grids */}
      <TechBackground />

      {/* Storyboard Progress Indicator */}
      <StoryboardProgress />

      {/* 5 Video Scenes */}
      <Sequence from={f1} durationInFrames={DURATIONS.scene1} name="Sahne 1 - Stok Problemi Hook">
        <Scene1Hook />
      </Sequence>

      <Sequence from={f2} durationInFrames={DURATIONS.scene2} name="Sahne 2 - Omnichannel Sipariş">
        <Scene2Omnichannel />
      </Sequence>

      <Sequence from={f3} durationInFrames={DURATIONS.scene3} name="Sahne 3 - Otomatik Stok Senkronizasyonu">
        <Scene3StockSync />
      </Sequence>

      <Sequence from={f4} durationInFrames={DURATIONS.scene4} name="Sahne 4 - WMS Depo Akışı">
        <Scene4Warehouse />
      </Sequence>

      <Sequence from={f5} durationInFrames={DURATIONS.scene5} name="Sahne 5 - Akıllı Satın Alma ve Biyografi CTA">
        <Scene5Closing />
      </Sequence>

      {/* Compliance Disclaimer */}
      <BottomDisclaimer />
    </AbsoluteFill>
  );
};

