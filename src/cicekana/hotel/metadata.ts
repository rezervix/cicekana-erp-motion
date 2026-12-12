import { ALL_FORMATS, Input, UrlSource } from "mediabunny";
import { CalculateMetadataFunction, staticFile } from "remotion";
import { AUDIO_HOTEL, VIDEO_HOTEL } from "./theme";
import {
  computeTotalHotelFrames,
  DEFAULT_SCENE_DURATIONS_HOTEL,
} from "./timing";

export type CicekanaOtelTanitim01Props = {
  sceneDurations: readonly number[];
  voiceoverFile: string;
  voiceoverDurationSec: number;
};

export const DEFAULT_HOTEL_AD_PROPS: CicekanaOtelTanitim01Props = {
  sceneDurations: DEFAULT_SCENE_DURATIONS_HOTEL,
  voiceoverFile: AUDIO_HOTEL.voiceover,
  voiceoverDurationSec: 198.530563,
};

/**
 * Matches the total video duration strictly to the real duration of otellericin.mp3
 * via Mediabunny so that the video neither cuts off the voiceover nor leaves empty tail.
 */
export const calculateHotelAdMetadata: CalculateMetadataFunction<
  CicekanaOtelTanitim01Props
> = async ({ props }) => {
  try {
    const input = new Input({
      formats: ALL_FORMATS,
      source: new UrlSource(staticFile(props.voiceoverFile)),
    });
    const durSec = await input.computeDuration();
    input.dispose();

    const exactFrames = Math.ceil(durSec * VIDEO_HOTEL.fps);
    const baseTotal = computeTotalHotelFrames(props.sceneDurations);
    const diff = exactFrames - baseTotal;

    if (diff !== 0) {
      const adjusted = props.sceneDurations.map((d, idx) =>
        idx === props.sceneDurations.length - 1 ? Math.max(120, d + diff) : d
      );
      return {
        durationInFrames: computeTotalHotelFrames(adjusted),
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
      durationInFrames: computeTotalHotelFrames(props.sceneDurations),
      props,
    };
  }
};
