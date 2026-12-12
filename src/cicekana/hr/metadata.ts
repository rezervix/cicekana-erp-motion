import { ALL_FORMATS, Input, UrlSource } from "mediabunny";
import { CalculateMetadataFunction, staticFile } from "remotion";
import { AUDIO_HR, VIDEO_HR } from "./theme";
import {
  computeTotalHrFrames,
  DEFAULT_SCENE_DURATIONS_HR,
  VO_START_FRAME_HR,
} from "./timing";

export type CicekanaInsanKaynaklariAd01Props = {
  sceneDurations: readonly number[];
  voiceoverFile: string;
  voiceoverDurationSec: number;
};

export const DEFAULT_HR_AD_PROPS: CicekanaInsanKaynaklariAd01Props = {
  sceneDurations: DEFAULT_SCENE_DURATIONS_HR,
  voiceoverFile: AUDIO_HR.voiceover,
  voiceoverDurationSec: 50.91,
};

/**
 * Measures real insankaynakları.mp3 duration via Mediabunny and guarantees
 * at least ~2.0 seconds of clean closing hold after the voiceover ends.
 */
export const calculateHrAdMetadata: CalculateMetadataFunction<
  CicekanaInsanKaynaklariAd01Props
> = async ({ props }) => {
  try {
    const input = new Input({
      formats: ALL_FORMATS,
      source: new UrlSource(staticFile(props.voiceoverFile)),
    });
    const durSec = await input.computeDuration();
    input.dispose();

    const baseTotal = computeTotalHrFrames(props.sceneDurations);
    const minNeededFrames =
      Math.ceil((durSec + 2.0) * VIDEO_HR.fps) + VO_START_FRAME_HR;

    if (minNeededFrames > baseTotal) {
      const extra = minNeededFrames - baseTotal;
      const adjusted = props.sceneDurations.map((d, idx) =>
        idx === props.sceneDurations.length - 1 ? d + extra : d
      );
      return {
        durationInFrames: computeTotalHrFrames(adjusted),
        props: {
          ...props,
          sceneDurations: adjusted,
          voiceoverDurationSec: durSec,
        },
      };
    }

    return {
      durationInFrames: baseTotal,
      props: {
        ...props,
        voiceoverDurationSec: durSec,
      },
    };
  } catch {
    return {
      durationInFrames: computeTotalHrFrames(props.sceneDurations),
      props,
    };
  }
};

