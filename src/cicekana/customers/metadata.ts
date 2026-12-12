import { ALL_FORMATS, Input, UrlSource } from "mediabunny";
import { CalculateMetadataFunction, staticFile } from "remotion";
import { AUDIO_CUSTOMERS, VIDEO_CUSTOMERS } from "./theme";
import {
  computeTotalCustomersFrames,
  DEFAULT_SCENE_DURATIONS_CUSTOMERS,
  VO_START_FRAME_CUSTOMERS,
} from "./timing";

export type CicekanaMusterilerAd01Props = {
  sceneDurations: readonly number[];
  voiceoverFile: string;
  voiceoverDurationSec: number;
};

export const DEFAULT_CUSTOMERS_AD_PROPS: CicekanaMusterilerAd01Props = {
  sceneDurations: DEFAULT_SCENE_DURATIONS_CUSTOMERS,
  voiceoverFile: AUDIO_CUSTOMERS.voiceover,
  voiceoverDurationSec: 58.59,
};

/**
 * Reads real voiceover duration via Mediabunny and guarantees
 * at least 2.0 seconds of clean hold after the voiceover finishes
 * so the closing logo and bio CTA remain crisp and readable.
 */
export const calculateCustomersAdMetadata: CalculateMetadataFunction<
  CicekanaMusterilerAd01Props
> = async ({ props }) => {
  try {
    const input = new Input({
      formats: ALL_FORMATS,
      source: new UrlSource(staticFile(props.voiceoverFile)),
    });
    const durSec = await input.computeDuration();
    input.dispose();

    const baseTotal = computeTotalCustomersFrames(props.sceneDurations);
    const minNeededFrames =
      Math.ceil((durSec + 2.0) * VIDEO_CUSTOMERS.fps) + VO_START_FRAME_CUSTOMERS;

    if (minNeededFrames > baseTotal) {
      const extra = minNeededFrames - baseTotal;
      const adjusted = props.sceneDurations.map((d, idx) =>
        idx === props.sceneDurations.length - 1 ? d + extra : d
      );
      return {
        durationInFrames: computeTotalCustomersFrames(adjusted),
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
      durationInFrames: computeTotalCustomersFrames(props.sceneDurations),
      props,
    };
  }
};

