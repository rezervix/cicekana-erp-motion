import React from "react";
import { Audio, Sequence, staticFile } from "remotion";
import { AUDIO, DURATIONS } from "./theme";

export const AudioManager: React.FC = () => {

  // Scene start frames
  const f1 = 0;
  const f2 = DURATIONS.scene1; // 90
  const f3 = f2 + DURATIONS.scene2; // 180
  const f4 = f3 + DURATIONS.scene3; // 330
  const f5 = f4 + DURATIONS.scene4; // 450

  // Voiceover active windows for music ducking
  const voWindows = [
    { start: f1 + 5, end: f1 + 75 },
    { start: f2 + 5, end: f2 + 70 },
    { start: f3 + 5, end: f3 + 105 },
    { start: f4 + 5, end: f4 + 90 },
    { start: f5 + 5, end: f5 + 75 },
  ];

  // Background music volume envelope
  // Normal level: 0.32, Ducked level: 0.14
  const musicVolume = (currentFrame: number) => {
    // Fade in at start
    if (currentFrame < 15) return (currentFrame / 15) * 0.25;
    // Fade out at end
    if (currentFrame > 510) return Math.max(0, ((540 - currentFrame) / 30) * 0.3);

    const ducked = voWindows.some(
      (w) => currentFrame >= w.start && currentFrame <= w.end
    );
    return ducked ? 0.14 : 0.32;
  };

  return (
    <>
      {/* ================= LAYER 1: BACKGROUND MUSIC ================= */}
      <Audio
        src={staticFile(AUDIO.music)}
        volume={musicVolume}
      />

      {/* ================= LAYER 2: TURKISH VOICEOVER ================= */}
      {/* Scene 1 VO */}
      <Sequence from={f1 + 4} durationInFrames={75}>
        <Audio src={staticFile(AUDIO.vo.scene1)} volume={1.0} />
      </Sequence>

      {/* Scene 2 VO */}
      <Sequence from={f2 + 4} durationInFrames={70}>
        <Audio src={staticFile(AUDIO.vo.scene2)} volume={1.0} />
      </Sequence>

      {/* Scene 3 VO */}
      <Sequence from={f3 + 4} durationInFrames={110}>
        <Audio src={staticFile(AUDIO.vo.scene3)} volume={1.0} />
      </Sequence>

      {/* Scene 4 VO */}
      <Sequence from={f4 + 4} durationInFrames={95}>
        <Audio src={staticFile(AUDIO.vo.scene4)} volume={1.0} />
      </Sequence>

      {/* Scene 5 VO */}
      <Sequence from={f5 + 4} durationInFrames={75}>
        <Audio src={staticFile(AUDIO.vo.scene5)} volume={1.0} />
      </Sequence>

      {/* ================= LAYER 3: SOUND EFFECTS (SFX) ================= */}
      {/* Whoosh Transitions */}
      <Sequence from={0} durationInFrames={35}>
        <Audio src={staticFile(AUDIO.sfx.whoosh)} volume={0.65} />
      </Sequence>
      <Sequence from={f2 - 4} durationInFrames={35}>
        <Audio src={staticFile(AUDIO.sfx.whoosh)} volume={0.65} />
      </Sequence>
      <Sequence from={f3 - 4} durationInFrames={35}>
        <Audio src={staticFile(AUDIO.sfx.whoosh)} volume={0.65} />
      </Sequence>
      <Sequence from={f4 - 4} durationInFrames={35}>
        <Audio src={staticFile(AUDIO.sfx.whoosh)} volume={0.65} />
      </Sequence>
      <Sequence from={f5 - 4} durationInFrames={35}>
        <Audio src={staticFile(AUDIO.sfx.whoosh)} volume={0.65} />
      </Sequence>

      {/* Kinetic Typography Pops */}
      <Sequence from={f1 + 6} durationInFrames={20}>
        <Audio src={staticFile(AUDIO.sfx.pop)} volume={0.7} />
      </Sequence>
      <Sequence from={f2 + 6} durationInFrames={20}>
        <Audio src={staticFile(AUDIO.sfx.pop)} volume={0.7} />
      </Sequence>
      <Sequence from={f3 + 6} durationInFrames={20}>
        <Audio src={staticFile(AUDIO.sfx.pop)} volume={0.7} />
      </Sequence>
      <Sequence from={f4 + 6} durationInFrames={20}>
        <Audio src={staticFile(AUDIO.sfx.pop)} volume={0.7} />
      </Sequence>
      <Sequence from={f5 + 6} durationInFrames={20}>
        <Audio src={staticFile(AUDIO.sfx.pop)} volume={0.7} />
      </Sequence>

      {/* Notification / Critical Pings */}
      <Sequence from={f1 + 38} durationInFrames={30}>
        <Audio src={staticFile(AUDIO.sfx.ping)} volume={0.6} />
      </Sequence>
      <Sequence from={f3 + 55} durationInFrames={30}>
        <Audio src={staticFile(AUDIO.sfx.ping)} volume={0.6} />
      </Sequence>
      <Sequence from={f4 + 40} durationInFrames={30}>
        <Audio src={staticFile(AUDIO.sfx.ping)} volume={0.55} />
      </Sequence>

      {/* UI Clicks */}
      <Sequence from={f2 + 50} durationInFrames={15}>
        <Audio src={staticFile(AUDIO.sfx.click)} volume={0.6} />
      </Sequence>
      <Sequence from={f5 + 30} durationInFrames={15}>
        <Audio src={staticFile(AUDIO.sfx.click)} volume={0.65} />
      </Sequence>

      {/* Final Logo Chime */}
      <Sequence from={f5 + 38} durationInFrames={50}>
        <Audio src={staticFile(AUDIO.sfx.chime)} volume={0.8} />
      </Sequence>
    </>
  );
};
