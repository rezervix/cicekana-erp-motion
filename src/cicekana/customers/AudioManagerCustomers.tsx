import React from "react";
import { Audio } from "@remotion/media";
import {
  interpolate,
  Sequence,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { AUDIO_CUSTOMERS } from "./theme";
import {
  SPEECH_WINDOWS_CUSTOMERS,
  TRANSITION_FRAMES_CUSTOMERS,
  VO_START_FRAME_CUSTOMERS,
} from "./timing";

interface AudioManagerCustomersProps {
  sceneDurations: readonly number[];
  voiceoverFile: string;
}

const CLAMP = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/**
 * Dynamic sidechain-style music ducking tuned to:
 * - müşteriler.mp3 (-21.45 dB RMS) boosted cleanly by +2.3 dB (1.30x)
 * - bg_tech_full.mp3 (-18.18 dB RMS) kept softly underneath at 0.072 during speech,
 *   rising gently to 0.135 during mid-sentence breaths, and swelling to 0.23
 *   for the final corporate resolution before fading smoothly to 0.
 */
function computeMusicVolume(frame: number, durationInFrames: number): number {
  const fadeIn = interpolate(frame, [0, 18], [0.06, 1], CLAMP);
  const fadeOut = interpolate(
    frame,
    [durationInFrames - 45, durationInFrames],
    [1, 0],
    CLAMP
  );

  const ramp = 10;
  let speechActivity = 0;
  for (const [start, end] of SPEECH_WINDOWS_CUSTOMERS) {
    const enter = interpolate(frame, [start - ramp, start], [0, 1], CLAMP);
    const exit = interpolate(frame, [end, end + ramp], [1, 0], CLAMP);
    speechActivity = Math.max(speechActivity, enter * exit);
  }

  const endSpeechFrame =
    SPEECH_WINDOWS_CUSTOMERS[SPEECH_WINDOWS_CUSTOMERS.length - 1]?.[1] ?? 1759;
  const tailSwell = interpolate(
    frame,
    [endSpeechFrame, endSpeechFrame + 24],
    [0, 1],
    CLAMP
  );

  const bedLevel = interpolate(speechActivity, [0, 1], [0.135, 0.072], CLAMP);
  const finalLevel = interpolate(tailSwell, [0, 1], [bedLevel, 0.23], CLAMP);

  return finalLevel * fadeIn * fadeOut;
}

const DuckedMusicTrack: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const vol = computeMusicVolume(frame, durationInFrames);

  return (
    <Audio
      name="Kurumsal Teknoloji Müziği"
      src={staticFile(AUDIO_CUSTOMERS.music)}
      durationInFrames={durationInFrames}
      volume={vol}
    />
  );
};

export const AudioManagerCustomers: React.FC<AudioManagerCustomersProps> = ({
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
      (i < sceneDurations.length - 1 ? TRANSITION_FRAMES_CUSTOMERS : 0);
  }

  const s1Start = sceneStarts[0] ?? 0;
  const s2Start = sceneStarts[1] ?? 381;
  const s3Start = sceneStarts[2] ?? 658;
  const s4Start = sceneStarts[3] ?? 1022;
  const s5Start = sceneStarts[4] ?? 1394;

  return (
    <>
      {/* Priority 1: Full-length untouched Turkish voiceover (zero clipping, zero trim) */}
      <Sequence
        from={VO_START_FRAME_CUSTOMERS}
        durationInFrames={durationInFrames - VO_START_FRAME_CUSTOMERS}
        name="Türkçe Dış Ses (müşteriler.mp3)"
      >
        <Audio src={staticFile(voiceoverFile)} volume={1.3} />
      </Sequence>

      {/* Priority 2: Corporate tech soundtrack with dynamic voiceover ducking */}
      <DuckedMusicTrack />

      {/* Priority 3: Purposeful UI & atmospheric SFX layered cleanly below speech & music */}
      {/* Scene 1: Deep controlled atmospheric intro + convergence shimmer + soft cyan KPI pulses */}
      <Audio from={s1Start + 2} src={staticFile(AUDIO_CUSTOMERS.sfx.intro)} volume={0.18} />
      <Audio from={s1Start + 148} src={staticFile(AUDIO_CUSTOMERS.sfx.switch)} volume={0.18} />
      <Audio from={s1Start + 218} src={staticFile(AUDIO_CUSTOMERS.sfx.pulse)} volume={0.16} />
      <Audio from={s1Start + 266} src={staticFile(AUDIO_CUSTOMERS.sfx.pop)} volume={0.14} />

      {/* Scene 2: Transition + İçe Aktar / Adaylara Aktar UI clicks + Search & Sıcak shimmer */}
      <Audio from={s2Start} src={staticFile(AUDIO_CUSTOMERS.sfx.whoosh)} volume={0.14} />
      <Audio from={s2Start + 14} src={staticFile(AUDIO_CUSTOMERS.sfx.click)} volume={0.36} />
      <Audio from={s2Start + 46} src={staticFile(AUDIO_CUSTOMERS.sfx.click)} volume={0.36} />
      <Audio from={s2Start + 132} src={staticFile(AUDIO_CUSTOMERS.sfx.switch)} volume={0.15} />
      <Audio from={s2Start + 174} src={staticFile(AUDIO_CUSTOMERS.sfx.pop)} volume={0.13} />

      {/* Scene 3: Transition + İletişim fields + macro pan + Müşteri Skoru glass chime */}
      <Audio from={s3Start} src={staticFile(AUDIO_CUSTOMERS.sfx.whip)} volume={0.13} />
      <Audio from={s3Start + 40} src={staticFile(AUDIO_CUSTOMERS.sfx.click)} volume={0.32} />
      <Audio from={s3Start + 74} src={staticFile(AUDIO_CUSTOMERS.sfx.click)} volume={0.32} />
      <Audio from={s3Start + 166} src={staticFile(AUDIO_CUSTOMERS.sfx.whoosh)} volume={0.13} />
      <Audio from={s3Start + 228} src={staticFile(AUDIO_CUSTOMERS.sfx.chime)} volume={0.2} />

      {/* Scene 4: Transition + soft UI tab clicks + İlişkili Kişiler tab activation */}
      <Audio from={s4Start} src={staticFile(AUDIO_CUSTOMERS.sfx.whoosh)} volume={0.13} />
      <Audio from={s4Start + 20} src={staticFile(AUDIO_CUSTOMERS.sfx.tabClick)} volume={0.18} />
      <Audio from={s4Start + 48} src={staticFile(AUDIO_CUSTOMERS.sfx.tabClick)} volume={0.18} />
      <Audio from={s4Start + 74} src={staticFile(AUDIO_CUSTOMERS.sfx.tabClick)} volume={0.18} />
      <Audio from={s4Start + 122} src={staticFile(AUDIO_CUSTOMERS.sfx.tabClick)} volume={0.18} />
      <Audio from={s4Start + 158} src={staticFile(AUDIO_CUSTOMERS.sfx.tabClick)} volume={0.18} />
      <Audio from={s4Start + 208} src={staticFile(AUDIO_CUSTOMERS.sfx.tabClick)} volume={0.26} />

      {/* Scene 5: Warm corporate resolve on logo settle & CTA */}
      <Audio from={s5Start + 200} src={staticFile(AUDIO_CUSTOMERS.sfx.shutter)} volume={0.18} />
      <Audio from={s5Start + 272} src={staticFile(AUDIO_CUSTOMERS.sfx.resolve)} volume={0.18} />
      <Audio from={s5Start + 274} src={staticFile(AUDIO_CUSTOMERS.sfx.chime)} volume={0.14} />
    </>
  );
};

