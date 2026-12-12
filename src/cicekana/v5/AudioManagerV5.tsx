import React from "react";
import { Audio } from "@remotion/media";
import { interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { AUDIO_V5 } from "./theme";
import { SPEECH_WINDOWS_V5, TRANSITION_FRAMES_V5, VO_START_FRAME_V5 } from "./timing";

interface AudioManagerV5Props {
  sceneDurations: readonly number[];
  voiceoverFile: string;
}

const CLAMP = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/**
 * Computes smooth sidechain-style music ducking curve:
 * - Low clean bed (0.09) whenever the narrator is actively speaking
 * - Smooth swell (0.145) during mid-sentence pauses
 * - Confident swell (0.25) during the closing tail after speech ends, then clean fade to 0
 */
function computeMusicDuckVolume(frame: number, durationInFrames: number): number {
  const fadeIn = interpolate(frame, [0, 18], [0.05, 1], CLAMP);
  const fadeOut = interpolate(frame, [durationInFrames - 42, durationInFrames], [1, 0], CLAMP);

  // Smooth 10-frame ramp around every active speech window
  const ramp = 10;
  let speechActivity = 0;
  for (const [start, end] of SPEECH_WINDOWS_V5) {
    const enter = interpolate(frame, [start - ramp, start], [0, 1], CLAMP);
    const exit = interpolate(frame, [end, end + ramp], [1, 0], CLAMP);
    speechActivity = Math.max(speechActivity, enter * exit);
  }

  const endSpeechFrame = SPEECH_WINDOWS_V5[SPEECH_WINDOWS_V5.length - 1]?.[1] ?? 1328;
  const tailSwell = interpolate(frame, [endSpeechFrame, endSpeechFrame + 22], [0, 1], CLAMP);

  const bedLevel = interpolate(speechActivity, [0, 1], [0.145, 0.088], CLAMP);
  const finalLevel = interpolate(tailSwell, [0, 1], [bedLevel, 0.25], CLAMP);

  return finalLevel * fadeIn * fadeOut;
}

const MusicBedTrack: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const vol = computeMusicDuckVolume(frame, durationInFrames);

  return (
    <Audio
      name="Arka Plan Müziği (Ducking)"
      src={staticFile(AUDIO_V5.music)}
      durationInFrames={durationInFrames}
      volume={vol}
    />
  );
};

export const AudioManagerV5: React.FC<AudioManagerV5Props> = ({
  sceneDurations,
  voiceoverFile,
}) => {
  const { durationInFrames } = useVideoConfig();

  const sceneStarts: number[] = [];
  let cursor = 0;
  for (let i = 0; i < sceneDurations.length; i++) {
    sceneStarts.push(cursor);
    cursor +=
      sceneDurations[i] -
      (i < sceneDurations.length - 1 ? TRANSITION_FRAMES_V5 : 0);
  }

  const s1MatchCut = 115; // Scene 1 match-cut into TÜKENDİ (0 STOK)
  const s4aStart = sceneStarts[3] ?? 794;
  const s4bStart = sceneStarts[4] ?? 901;
  const s5Start = sceneStarts[5] ?? 1070;

  return (
    <>
      {/* Layer 1: Full-length Turkish Voiceover (untouched, unclipped, boosted cleanly for clarity) */}
      <Sequence from={VO_START_FRAME_V5} durationInFrames={durationInFrames - VO_START_FRAME_V5} name="Türkçe Dış Ses">
        <Audio src={staticFile(voiceoverFile)} volume={1.25} />
      </Sequence>

      {/* Layer 2: Corporate Tech Soundtrack with Dynamic Speech Ducking */}
      <MusicBedTrack />

      {/* Layer 3: Restrained, Purposeful Sound Effects placed cleanly in breathing pockets */}
      <Audio from={2} src={staticFile(AUDIO_V5.sfx.whoosh)} volume={0.28} />

      {/* Scene 1 Match Cut alert into TÜKENDİ (0 STOK) */}
      <Audio from={s1MatchCut} src={staticFile(AUDIO_V5.sfx.switch)} volume={0.32} />

      {/* Subtle transition whooshes timed strictly to pause boundaries */}
      {sceneStarts.slice(1).map((start, idx) => (
        <Audio
          key={`tr-sfx-${idx}`}
          from={Math.max(1, start)}
          src={staticFile(idx % 2 === 0 ? AUDIO_V5.sfx.whoosh : AUDIO_V5.sfx.whip)}
          volume={0.22}
        />
      ))}

      {/* Scene 4A WMS Step progression subtle UI ticks */}
      <Audio from={s4aStart + 22} src={staticFile(AUDIO_V5.sfx.switch)} volume={0.2} />
      <Audio from={s4aStart + 76} src={staticFile(AUDIO_V5.sfx.switch)} volume={0.2} />

      {/* Scene 4B Smart ROP recommendation focus confirmation */}
      <Audio from={s4bStart + 124} src={staticFile(AUDIO_V5.sfx.click)} volume={0.3} />

      {/* Scene 5 Closing Logo settle & clean resolve chime */}
      <Audio from={s5Start + 6} src={staticFile(AUDIO_V5.sfx.shutter)} volume={0.24} />
      <Audio from={s5Start + 126} src={staticFile(AUDIO_V5.sfx.ding)} volume={0.32} />
    </>
  );
};

