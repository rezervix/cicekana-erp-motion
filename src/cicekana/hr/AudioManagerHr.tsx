import React from "react";
import { Audio } from "@remotion/media";
import {
  interpolate,
  Sequence,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { AUDIO_HR } from "./theme";
import {
  SPEECH_WINDOWS_HR,
  TRANSITION_FRAMES_HR,
  VO_START_FRAME_HR,
} from "./timing";

interface AudioManagerHrProps {
  sceneDurations: readonly number[];
  voiceoverFile: string;
}

const CLAMP = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/**
 * Dynamic sidechain-style music ducking tuned directly to measured loudness:
 * - insankaynakları.mp3 (-21.74 dB RMS, -3.74 dB peak) boosted cleanly by +2.28 dB (1.30x)
 * - bg_tech_full.mp3 (-18.13 dB RMS) held gently underneath at 0.068 during speech,
 *   breathing softly to 0.132 in mid-sentence pauses, swelling to 0.21 after speech
 *   completes for the corporate logo & CTA hold, and fading smoothly to 0.
 */
function computeMusicVolume(frame: number, durationInFrames: number): number {
  const fadeIn = interpolate(frame, [0, 18], [0.06, 1], CLAMP);
  const fadeOut = interpolate(
    frame,
    [durationInFrames - 42, durationInFrames],
    [1, 0],
    CLAMP
  );

  const ramp = 9;
  let speechActivity = 0;
  for (const [start, end] of SPEECH_WINDOWS_HR) {
    const enter = interpolate(frame, [start - ramp, start], [0, 1], CLAMP);
    const exit = interpolate(frame, [end, end + ramp], [1, 0], CLAMP);
    speechActivity = Math.max(speechActivity, enter * exit);
  }

  const endSpeechFrame =
    SPEECH_WINDOWS_HR[SPEECH_WINDOWS_HR.length - 1]?.[1] ?? 1532;
  const tailSwell = interpolate(
    frame,
    [endSpeechFrame, endSpeechFrame + 22],
    [0, 1],
    CLAMP
  );

  const bedLevel = interpolate(speechActivity, [0, 1], [0.132, 0.068], CLAMP);
  const finalLevel = interpolate(tailSwell, [0, 1], [bedLevel, 0.21], CLAMP);

  return finalLevel * fadeIn * fadeOut;
}

const DuckedMusicTrack: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const vol = computeMusicVolume(frame, durationInFrames);

  return (
    <Audio
      name="Kurumsal Teknoloji Müziği"
      src={staticFile(AUDIO_HR.music)}
      durationInFrames={durationInFrames}
      volume={vol}
    />
  );
};

export const AudioManagerHr: React.FC<AudioManagerHrProps> = ({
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
      (i < sceneDurations.length - 1 ? TRANSITION_FRAMES_HR : 0);
  }

  const s1Start = sceneStarts[0] ?? 0;
  const s2Start = sceneStarts[1] ?? 195;
  const s3Start = sceneStarts[2] ?? 479;
  const s4Start = sceneStarts[3] ?? 841;
  const s5Start = sceneStarts[4] ?? 1213;
  const s6Start = sceneStarts[5] ?? 1394;

  return (
    <>
      {/* Priority 1: Full-length untouched Turkish voiceover (zero trim, zero speed/pitch alteration) */}
      <Sequence
        from={VO_START_FRAME_HR}
        durationInFrames={durationInFrames - VO_START_FRAME_HR}
        name="Türkçe Dış Ses (insankaynakları.mp3)"
      >
        <Audio src={staticFile(voiceoverFile)} volume={1.3} />
      </Sequence>

      {/* Priority 2: Corporate ambient tech soundtrack with dynamic voiceover ducking */}
      <DuckedMusicTrack />

      {/* Priority 3: Soft, restrained UI & transition accents below speech & music */}
      {/* Scene 1: Kinetic hook + fragmented channel card cues */}
      <Audio from={s1Start + 2} src={staticFile(AUDIO_HR.sfx.intro)} volume={0.16} />
      <Audio from={s1Start + 18} src={staticFile(AUDIO_HR.sfx.pop)} volume={0.12} />
      <Audio from={s1Start + 64} src={staticFile(AUDIO_HR.sfx.pop)} volume={0.12} />
      <Audio from={s1Start + 100} src={staticFile(AUDIO_HR.sfx.pop)} volume={0.12} />
      <Audio from={s1Start + 136} src={staticFile(AUDIO_HR.sfx.ping)} volume={0.13} />

      {/* Scene 2: Central hub dual-screen entrance */}
      <Audio from={s2Start} src={staticFile(AUDIO_HR.sfx.whoosh)} volume={0.14} />
      <Audio from={s2Start + 20} src={staticFile(AUDIO_HR.sfx.switch)} volume={0.16} />
      <Audio from={s2Start + 134} src={staticFile(AUDIO_HR.sfx.shutter)} volume={0.15} />

      {/* Scene 3: İnsan Kaynakları KPIs + Kanban column highlights */}
      <Audio from={s3Start} src={staticFile(AUDIO_HR.sfx.whoosh)} volume={0.14} />
      <Audio from={s3Start + 50} src={staticFile(AUDIO_HR.sfx.click)} volume={0.18} />
      <Audio from={s3Start + 82} src={staticFile(AUDIO_HR.sfx.click)} volume={0.18} />
      <Audio from={s3Start + 114} src={staticFile(AUDIO_HR.sfx.click)} volume={0.18} />
      <Audio from={s3Start + 168} src={staticFile(AUDIO_HR.sfx.switch)} volume={0.15} />
      <Audio from={s3Start + 206} src={staticFile(AUDIO_HR.sfx.click)} volume={0.2} />
      <Audio from={s3Start + 248} src={staticFile(AUDIO_HR.sfx.click)} volume={0.2} />
      <Audio from={s3Start + 296} src={staticFile(AUDIO_HR.sfx.chime)} volume={0.16} />

      {/* Scene 4: Personel Talep Merkezi tabs, table rows & KPIs */}
      <Audio from={s4Start} src={staticFile(AUDIO_HR.sfx.whip)} volume={0.13} />
      <Audio from={s4Start + 52} src={staticFile(AUDIO_HR.sfx.click)} volume={0.18} />
      <Audio from={s4Start + 112} src={staticFile(AUDIO_HR.sfx.mouseClick)} volume={0.18} />
      <Audio from={s4Start + 146} src={staticFile(AUDIO_HR.sfx.mouseClick)} volume={0.18} />
      <Audio from={s4Start + 178} src={staticFile(AUDIO_HR.sfx.mouseClick)} volume={0.18} />
      <Audio from={s4Start + 208} src={staticFile(AUDIO_HR.sfx.mouseClick)} volume={0.18} />
      <Audio from={s4Start + 244} src={staticFile(AUDIO_HR.sfx.switch)} volume={0.17} />
      <Audio from={s4Start + 294} src={staticFile(AUDIO_HR.sfx.ping)} volume={0.15} />

      {/* Scene 5: Unified two-module architecture */}
      <Audio from={s5Start} src={staticFile(AUDIO_HR.sfx.whoosh)} volume={0.14} />
      <Audio from={s5Start + 44} src={staticFile(AUDIO_HR.sfx.switch)} volume={0.16} />

      {/* Scene 6: Official logo & CTA resolve */}
      <Audio from={s6Start} src={staticFile(AUDIO_HR.sfx.whoosh)} volume={0.13} />
      <Audio from={s6Start + 14} src={staticFile(AUDIO_HR.sfx.shutter)} volume={0.16} />
      <Audio from={s6Start + 72} src={staticFile(AUDIO_HR.sfx.resolve)} volume={0.18} />
      <Audio from={s6Start + 74} src={staticFile(AUDIO_HR.sfx.chime)} volume={0.13} />
    </>
  );
};

