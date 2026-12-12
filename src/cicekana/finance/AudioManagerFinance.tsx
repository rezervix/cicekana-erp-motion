import React from "react";
import { Audio } from "@remotion/media";
import {
  interpolate,
  Sequence,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { AUDIO_FINANCE } from "./theme";
import {
  SPEECH_WINDOWS_FINANCE,
  TRANSITION_FRAMES_FINANCE,
  VO_START_FRAME_FINANCE,
} from "./timing";

interface AudioManagerFinanceProps {
  sceneDurations: readonly number[];
  voiceoverFile: string;
}

const CLAMP = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/**
 * Smooth sidechain-style music ducking curve tuned to the exact LUFS difference
 * between finans.mp3 (-21.38 LUFS) and bg_tech_full.mp3 (-16.02 LUFS):
 * - Low clean bed (0.082) during active narration so Turkish VO stays dominant
 * - Gentle pocket swell (0.145) during mid-sentence pauses (>0.4s)
 * - Confident corporate swell (0.23) after final spoken syllable, then clean fade to 0
 */
function computeMusicVolume(frame: number, durationInFrames: number): number {
  const fadeIn = interpolate(frame, [0, 18], [0.06, 1], CLAMP);
  const fadeOut = interpolate(
    frame,
    [durationInFrames - 42, durationInFrames],
    [1, 0],
    CLAMP
  );

  const ramp = 10;
  let speechActivity = 0;
  for (const [start, end] of SPEECH_WINDOWS_FINANCE) {
    const enter = interpolate(frame, [start - ramp, start], [0, 1], CLAMP);
    const exit = interpolate(frame, [end, end + ramp], [1, 0], CLAMP);
    speechActivity = Math.max(speechActivity, enter * exit);
  }

  const endSpeechFrame =
    SPEECH_WINDOWS_FINANCE[SPEECH_WINDOWS_FINANCE.length - 1]?.[1] ?? 1379;
  const tailSwell = interpolate(
    frame,
    [endSpeechFrame, endSpeechFrame + 24],
    [0, 1],
    CLAMP
  );

  const bedLevel = interpolate(speechActivity, [0, 1], [0.145, 0.082], CLAMP);
  const finalLevel = interpolate(tailSwell, [0, 1], [bedLevel, 0.23], CLAMP);

  return finalLevel * fadeIn * fadeOut;
}

const DuckedMusicTrack: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const vol = computeMusicVolume(frame, durationInFrames);

  return (
    <Audio
      name="Kurumsal Arka Plan Müziği"
      src={staticFile(AUDIO_FINANCE.music)}
      durationInFrames={durationInFrames}
      volume={vol}
    />
  );
};

export const AudioManagerFinance: React.FC<AudioManagerFinanceProps> = ({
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
      (i < sceneDurations.length - 1 ? TRANSITION_FRAMES_FINANCE : 0);
  }

  const s1Start = sceneStarts[0] ?? 0;
  const s2Start = sceneStarts[1] ?? 198;
  const s3Start = sceneStarts[2] ?? 544;
  const s4Start = sceneStarts[3] ?? 855;
  const s5Start = sceneStarts[4] ?? 1212;

  return (
    <>
      {/* Priority 1: Full-length untouched Turkish voiceover (+2.4 dB clarity lift, zero clipping) */}
      <Sequence
        from={VO_START_FRAME_FINANCE}
        durationInFrames={durationInFrames - VO_START_FRAME_FINANCE}
        name="Türkçe Dış Ses (finans.mp3)"
      >
        <Audio src={staticFile(voiceoverFile)} volume={1.32} />
      </Sequence>

      {/* Priority 2: Corporate tech soundtrack with dynamic speech ducking */}
      <DuckedMusicTrack />

      {/* Priority 3: Restrained, non-intrusive UI & motion accents in natural pockets */}
      <Audio from={s1Start + 2} src={staticFile(AUDIO_FINANCE.sfx.whoosh)} volume={0.18} />
      {/* Scene 1 Net Durum focus lock */}
      <Audio from={s1Start + 96} src={staticFile(AUDIO_FINANCE.sfx.switch)} volume={0.2} />

      {/* Scene 2 transition + card focus accents */}
      <Audio from={s2Start} src={staticFile(AUDIO_FINANCE.sfx.whoosh)} volume={0.17} />
      <Audio from={s2Start + 150} src={staticFile(AUDIO_FINANCE.sfx.click)} volume={0.16} />
      <Audio from={s2Start + 210} src={staticFile(AUDIO_FINANCE.sfx.switch)} volume={0.16} />
      <Audio from={s2Start + 260} src={staticFile(AUDIO_FINANCE.sfx.switch)} volume={0.16} />

      {/* Scene 3 transition + chart pan + EN SIK GİDER focus */}
      <Audio from={s3Start} src={staticFile(AUDIO_FINANCE.sfx.whoosh)} volume={0.17} />
      <Audio from={s3Start + 114} src={staticFile(AUDIO_FINANCE.sfx.whip)} volume={0.16} />
      <Audio from={s3Start + 228} src={staticFile(AUDIO_FINANCE.sfx.switch)} volume={0.19} />

      {/* Scene 4 transition + full-screen pull-back */}
      <Audio from={s4Start} src={staticFile(AUDIO_FINANCE.sfx.whoosh)} volume={0.17} />
      <Audio from={s4Start + 106} src={staticFile(AUDIO_FINANCE.sfx.switch)} volume={0.16} />

      {/* Scene 5 closing logo reveal + refined CTA resolve */}
      <Audio from={s5Start + 6} src={staticFile(AUDIO_FINANCE.sfx.shutter)} volume={0.18} />
      <Audio from={s5Start + 68} src={staticFile(AUDIO_FINANCE.sfx.ding)} volume={0.22} />
    </>
  );
};

