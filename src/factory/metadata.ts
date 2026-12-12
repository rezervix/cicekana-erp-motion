import { ALL_FORMATS, Input, UrlSource } from "mediabunny";
import { CalculateMetadataFunction, staticFile } from "remotion";
import { VideoProject, VideoProjectSchema } from "../schema/videoSchema";

export type VideoFactoryProps = {
  project: VideoProject;
};

export function computeFactoryTotalFrames(project: VideoProject): number {
  const sum = project.scenes.reduce((acc, s) => acc + s.durationFrames, 0);
  const overlap =
    Math.max(0, project.scenes.length - 1) * project.meta.transitionDurationFrames;
  return Math.max(30, sum - overlap);
}

/**
 * Validates the project JSON with Zod, reads the voiceover MP3 duration via Mediabunny,
 * and scales/adjusts scene durations so total frames match the audio length.
 */
export const calculateVideoFactoryMetadata: CalculateMetadataFunction<
  VideoFactoryProps
> = async ({ props }) => {
  const parsed = VideoProjectSchema.parse(props.project);
  const fps = parsed.meta.fps;
  const baseTotal = computeFactoryTotalFrames(parsed);

  if (!parsed.meta.voiceoverFile) {
    return {
      fps,
      durationInFrames: baseTotal,
      props: { project: parsed },
    };
  }

  try {
    const input = new Input({
      formats: ALL_FORMATS,
      source: new UrlSource(staticFile(parsed.meta.voiceoverFile)),
    });
    const durSec = await input.computeDuration();
    input.dispose();

    const exactFrames = Math.max(60, Math.ceil(durSec * fps));
    const diff = exactFrames - baseTotal;

    if (diff !== 0) {
      // Orantılı dağıtım + son sahneye kalan farkı ekleme
      const rawSum = parsed.scenes.reduce((acc, s) => acc + s.durationFrames, 0);
      const scale = (exactFrames + Math.max(0, parsed.scenes.length - 1) * parsed.meta.transitionDurationFrames) / rawSum;

      const scaledScenes = parsed.scenes.map((scene) => ({
        ...scene,
        durationFrames: Math.max(45, Math.round(scene.durationFrames * scale)),
      }));

      const adjustedProject: VideoProject = {
        ...parsed,
        scenes: scaledScenes,
      };

      const newTotal = computeFactoryTotalFrames(adjustedProject);
      const residual = exactFrames - newTotal;
      if (residual !== 0 && adjustedProject.scenes.length > 0) {
        const lastIdx = adjustedProject.scenes.length - 1;
        adjustedProject.scenes[lastIdx] = {
          ...adjustedProject.scenes[lastIdx],
          durationFrames: Math.max(
            45,
            adjustedProject.scenes[lastIdx].durationFrames + residual
          ),
        };
      }

      return {
        fps,
        durationInFrames: computeFactoryTotalFrames(adjustedProject),
        props: {
          project: adjustedProject,
        },
      };
    }

    return {
      fps,
      durationInFrames: baseTotal,
      props: { project: parsed },
    };
  } catch {
    return {
      fps,
      durationInFrames: baseTotal,
      props: { project: parsed },
    };
  }
};
