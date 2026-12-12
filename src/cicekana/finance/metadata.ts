import { ALL_FORMATS, Input, UrlSource } from "mediabunny";
import { CalculateMetadataFunction, staticFile } from "remotion";
import { AUDIO_FINANCE, VIDEO_FINANCE } from "./theme";
import {
  computeTotalFinanceFrames,
  DEFAULT_SCENE_DURATIONS_FINANCE,
  VO_START_FRAME_FINANCE,
} from "./timing";

export type CicekanaFinansAd01Props = {
  sceneDurations: readonly number[];
  voiceoverFile: string;
  voiceoverDurationSec: number;
};

export const DEFAULT_FINANCE_AD_PROPS: CicekanaFinansAd01Props = {
  sceneDurations: DEFAULT_SCENE_DURATIONS_FINANCE,
  voiceoverFile: AUDIO_FINANCE.voiceover,
  voiceoverDurationSec: 45.95,
};

/**
 * Verifies the real voiceover file duration via Mediabunny and guarantees
 * at least ~1.8s clean closing hold after the final spoken word.
 */
export const calculateFinanceAdMetadata: CalculateMetadataFunction<
  CicekanaFinansAd01Props
> = async ({ props }) => {
  try {
    const input = new Input({
      formats: ALL_FORMATS,
      source: new UrlSource(staticFile(props.voiceoverFile)),
    });
    const durSec = await input.computeDuration();
    input.dispose();

    const baseTotal = computeTotalFinanceFrames(props.sceneDurations);
    const minNeededFrames =
      Math.ceil((durSec + 1.8) * VIDEO_FINANCE.fps) + VO_START_FRAME_FINANCE;

    if (minNeededFrames > baseTotal) {
      const extra = minNeededFrames - baseTotal;
      const adjusted = props.sceneDurations.map((d, idx) =>
        idx === props.sceneDurations.length - 1 ? d + extra : d
      );
      return {
        durationInFrames: computeTotalFinanceFrames(adjusted),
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
      durationInFrames: computeTotalFinanceFrames(props.sceneDurations),
      props,
    };
  }
};

