import { ALL_FORMATS, Input, UrlSource } from "mediabunny";
import { CalculateMetadataFunction, staticFile } from "remotion";
import { AUDIO_TOUR, VIDEO_TOUR } from "./theme";
import {
  computeTotalTourFrames,
  DEFAULT_SCENE_DURATIONS_TOUR,
} from "./timing";

export type TurFirmasiTanitimV5Props = {
  sceneDurations: readonly number[];
  voiceoverFile: string;
  voiceoverDurationSec: number;
};

export const DEFAULT_TOUR_AD_PROPS: TurFirmasiTanitimV5Props = {
  sceneDurations: DEFAULT_SCENE_DURATIONS_TOUR,
  voiceoverFile: AUDIO_TOUR.voiceover,
  voiceoverDurationSec: 385.645688,
};

/**
 * Matches the total video duration strictly to the real duration of turfirması.mp3
 * via Mediabunny so that the video neither cuts off the voiceover nor leaves an empty tail.
 */
export const calculateTourAdMetadata: CalculateMetadataFunction<
  TurFirmasiTanitimV5Props
> = async ({ props }) => {
  try {
    const input = new Input({
      formats: ALL_FORMATS,
      source: new UrlSource(staticFile(props.voiceoverFile)),
    });
    const durSec = await input.computeDuration();
    input.dispose();

    const exactFrames = Math.ceil(durSec * VIDEO_TOUR.fps);
    const baseTotal = computeTotalTourFrames(props.sceneDurations);
    const diff = exactFrames - baseTotal;

    if (diff !== 0) {
      const adjusted = props.sceneDurations.map((d, idx) =>
        idx === props.sceneDurations.length - 1 ? Math.max(120, d + diff) : d
      );
      return {
        durationInFrames: computeTotalTourFrames(adjusted),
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
      durationInFrames: computeTotalTourFrames(props.sceneDurations),
      props,
    };
  }
};
