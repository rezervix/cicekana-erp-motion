import React from "react";
import { Audio } from "@remotion/media";
import { interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { AUDIO_V4, TRANSITION_FRAMES } from "./theme";

interface AudioManagerV4Props {
  sceneDurations: readonly number[];
  voiceoverFiles: readonly string[];
  hasVoiceover: boolean;
}

const CLAMP = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

export const AudioManagerV4: React.FC<AudioManagerV4Props> = ({
  sceneDurations,
  voiceoverFiles,
  hasVoiceover,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  // Compute global start frame of each scene accounting for TransitionSeries overlaps
  const sceneStarts: number[] = [];
  let cursor = 0;
  for (let i = 0; i < sceneDurations.length; i++) {
    sceneStarts.push(cursor);
    cursor += sceneDurations[i] - (i < sceneDurations.length - 1 ? TRANSITION_FRAMES : 0);
  }

  // Smooth musical envelope: gentle entrance, steady clarity, soft voiceover ducking, clean tail fade
  const targetBed = hasVoiceover ? 0.14 : 0.3;
  const musicVol =
    interpolate(frame, [0, 24], [0.04, targetBed], CLAMP) *
    interpolate(frame, [durationInFrames - 48, durationInFrames], [1, 0], CLAMP);

  return (
    <>
      {/* Layer 1: Full-length Seamless 256kbps Corporate Tech Soundtrack */}
      <Audio
        name="Müzik Katmanı"
        src={staticFile(AUDIO_V4.music)}
        durationInFrames={durationInFrames}
        volume={musicVol}
      />

      {/* Layer 2: Optional Human / ElevenLabs Turkish Voiceover per scene */}
      {hasVoiceover &&
        voiceoverFiles.map((voSrc, idx) => {
          const start = sceneStarts[idx] ?? 0;
          const dur = sceneDurations[idx] ?? 120;
          return (
            <Sequence
              key={voSrc}
              from={start + 6}
              durationInFrames={Math.max(30, dur - 10)}
              name={`Dış Ses Sahne ${idx + 1}`}
            >
              <Audio src={staticFile(voSrc)} volume={1} />
            </Sequence>
          );
        })}

      {/* Layer 3: Agency Sound Effects Layer */}
      <Audio from={4} src={staticFile(AUDIO_V4.sfx.whoosh)} volume={0.44} />

      {sceneStarts.slice(1).map((start, idx) => (
        <React.Fragment key={`sfx-t-${idx}`}>
          <Audio
            from={Math.max(1, start - 6)}
            src={staticFile(idx % 2 === 0 ? AUDIO_V4.sfx.whip : AUDIO_V4.sfx.whoosh)}
            volume={0.38}
          />
          <Audio from={start + 14} src={staticFile(AUDIO_V4.sfx.switch)} volume={0.28} />
        </React.Fragment>
      ))}

      {/* Scene 1 Critical Alert Hit */}
      <Audio from={38} src={staticFile(AUDIO_V4.sfx.click)} volume={0.45} />

      {/* Scene 3 Live Sync Chime */}
      <Audio from={(sceneStarts[2] ?? 300) + 42} src={staticFile(AUDIO_V4.sfx.ding)} volume={0.42} />

      {/* Scene 5 Action Trigger */}
      <Audio from={(sceneStarts[4] ?? 690) + 34} src={staticFile(AUDIO_V4.sfx.click)} volume={0.5} />
      <Audio from={(sceneStarts[4] ?? 690) + 64} src={staticFile(AUDIO_V4.sfx.ding)} volume={0.36} />

      {/* Scene 6 Logo Reveal Shutter + Resolve */}
      <Audio from={(sceneStarts[5] ?? 840) + 12} src={staticFile(AUDIO_V4.sfx.shutter)} volume={0.36} />
      <Audio from={(sceneStarts[5] ?? 840) + 28} src={staticFile(AUDIO_V4.sfx.ding)} volume={0.46} />
    </>
  );
};
