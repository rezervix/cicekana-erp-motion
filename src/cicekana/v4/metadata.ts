import { CalculateMetadataFunction, staticFile } from "remotion";
import { Input, ALL_FORMATS, UrlSource } from "mediabunny";
import {
  DEFAULT_SCENE_DURATIONS,
  TRANSITION_FRAMES,
  VIDEO_V4,
} from "./theme";

export type CicekanaAd02Props = {
  sceneDurations: readonly number[];
  voiceoverFiles: readonly string[];
  hasVoiceover: boolean;
};

export const DEFAULT_AD02_PROPS: CicekanaAd02Props = {
  sceneDurations: DEFAULT_SCENE_DURATIONS,
  voiceoverFiles: [],
  hasVoiceover: false,
};

export function computeTotalAd02Frames(sceneDurations: readonly number[]): number {
  const sum = sceneDurations.reduce((acc, d) => acc + d, 0);
  const overlap = Math.max(0, sceneDurations.length - 1) * TRANSITION_FRAMES;
  return Math.max(60, sum - overlap);
}

/**
 * Dynamically locks scene lengths to provided human / ElevenLabs Turkish
 * voiceover files when `voiceoverFiles` are passed; otherwise keeps exact 32s (960f).
 */
export const calculateAd02Metadata: CalculateMetadataFunction<CicekanaAd02Props> = async ({
  props,
}) => {
  if (!props.voiceoverFiles || props.voiceoverFiles.length !== 6) {
    return {
      durationInFrames: computeTotalAd02Frames(props.sceneDurations),
      props,
    };
  }

  try {
    const durationsSec = await Promise.all(
      props.voiceoverFiles.map(async (relPath) => {
        const input = new Input({
          formats: ALL_FORMATS,
          source: new UrlSource(staticFile(relPath)),
        });
        const dur = await input.computeDuration();
        input.dispose();
        return dur;
      })
    );

    const minFrames = [120, 165, 195, 165, 150, 120];
    const measuredDurations = durationsSec.map((sec, i) => {
      // Pad slightly for transition overlap + breath
      const padded = Math.ceil((sec + 0.85) * VIDEO_V4.fps);
      return Math.max(minFrames[i] ?? 120, padded);
    });

    return {
      durationInFrames: computeTotalAd02Frames(measuredDurations),
      props: {
        ...props,
        sceneDurations: measuredDurations,
        hasVoiceover: true,
      },
    };
  } catch {
    return {
      durationInFrames: computeTotalAd02Frames(props.sceneDurations),
      props,
    };
  }
};
