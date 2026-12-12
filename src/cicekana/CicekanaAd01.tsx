import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame } from "remotion";
import { DURATIONS } from "./content";
import { Background, Disclaimer, ProgressBar } from "./ui";
import { Scene1Problem } from "./scenes/Scene1Problem";
import { Scene2Channels } from "./scenes/Scene2Channels";
import { Scene3Stock } from "./scenes/Scene3Stock";
import { Scene4Warehouse } from "./scenes/Scene4Warehouse";
import { Scene5Closing, SCENE5_PANEL_IN } from "./scenes/Scene5Closing";

const ORDER = [
  { C: Scene1Problem, d: DURATIONS.scene1 },
  { C: Scene2Channels, d: DURATIONS.scene2 },
  { C: Scene3Stock, d: DURATIONS.scene3 },
  { C: Scene4Warehouse, d: DURATIONS.scene4 },
  { C: Scene5Closing, d: DURATIONS.scene5 },
];

export const AD01_DURATION = ORDER.reduce((a, s) => a + s.d, 0);

export const CicekanaAd01: React.FC = () => {
  const frame = useCurrentFrame();
  let start = 0;
  let idx = 0;
  const starts = ORDER.map((s, i) => {
    const st = start;
    if (frame >= st) idx = i;
    start += s.d;
    return st;
  });
  const closing = frame >= starts[4] + SCENE5_PANEL_IN;

  return (
    <AbsoluteFill>
      <Background />
      {ORDER.map(({ C, d }, i) => (
        <Sequence key={i} from={starts[i]} durationInFrames={d} name={`Sahne ${i + 1}`}>
          <C />
        </Sequence>
      ))}
      {!closing && (
        <>
          <ProgressBar index={idx} total={5} local={frame - starts[idx]} duration={ORDER[idx].d} />
          <Disclaimer />
        </>
      )}
    </AbsoluteFill>
  );
};

