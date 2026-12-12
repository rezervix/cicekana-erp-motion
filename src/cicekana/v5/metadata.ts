import { ALL_FORMATS, Input, UrlSource } from "mediabunny";
import { CalculateMetadataFunction, staticFile } from "remotion";
import { AUDIO_V5, VIDEO_V5 } from "./theme";
import {
  computeTotalV5Frames,
  DEFAULT_SCENE_DURATIONS_V5,
  VO_START_FRAME_V5,
} from "./timing";

export type CicekanaAd02V5Props = {
  sceneDurations: readonly number[];
  voiceoverFile: string;
  voiceoverDurationSec: number;
};

export const DEFAULT_AD02_V5_PROPS: CicekanaAd02V5Props = {
  sceneDurations: DEFAULT_SCENE_DURATIONS_V5,
  voiceoverFile: AUDIO_V5.voiceover,
  voiceoverDurationSec: 44.2,
};

/**
 * Verifies the real voiceover file duration via Mediabunny and guarantees
 * the closing scene never truncates the final spoken phrase.
 */
export const calculateAd02V5Metadata: CalculateMetadataFunction<CicekanaAd02V5Props> = async ({
  props,
}) => {
  try {
    const input = new Input({
      formats: ALL_FORMATS,
      source: new UrlSource(staticFile(props.voiceoverFile)),
    });
    const durSec = await input.computeDuration();
    input.dispose();

    const baseTotal = computeTotalV5Frames(props.sceneDurations);
    const minNeededFrames = Math.ceil((durSec + 1.6) * VIDEO_V5.fps) + VO_START_FRAME_V5;

    if (minNeededFrames > baseTotal) {
      const extra = minNeededFrames - baseTotal;
      const adjusted = props.sceneDurations.map((d, idx) =>
        idx === props.sceneDurations.length - 1 ? d + extra : d
      );
      return {
        durationInFrames: computeTotalV5Frames(adjusted),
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
      durationInFrames: computeTotalV5Frames(props.sceneDurations),
      props,
    };
  }
};

