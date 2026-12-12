import React from "react";
import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { blurSlide } from "@remotion/transitions/blur-slide";
import { crossZoom } from "@remotion/transitions/cross-zoom";
import { zoomBlur } from "@remotion/transitions/zoom-blur";
import { AbsoluteFill, Html5Audio, Sequence, staticFile, useVideoConfig } from "remotion";
import { SceneConfig, SfxType, TransitionType, VideoProjectSchema } from "../schema/videoSchema";
import {
  BrandOutroScene,
  BrowserShowcaseScene,
  CursorActionScene,
  FeatureSpotlightScene,
  HookProblemScene,
  KineticTextScene,
  MetricsCounterScene,
  MobileDesktopSplitScene,
} from "../templates";
import { VideoFactoryProps } from "./metadata";

function getTransitionPresentation(type: TransitionType) {
  switch (type) {
    case "crossZoom":
      return crossZoom({ strength: 0.35 });
    case "zoomBlur":
      return zoomBlur({ rotation: 0.08 });
    case "blurSlide":
    default:
      return blurSlide({ direction: "from-right", blur: 14 });
  }
}

function getSfxPath(sfx: SfxType): string | null {
  if (sfx === "none") return null;
  return `assets/audio/sfx/${sfx}.mp3`;
}

export const SceneRenderer: React.FC<{
  scene: SceneConfig;
  backdrop: "navy" | "dark" | "light";
  accentColor: string;
  logoFile: string;
}> = ({ scene, backdrop, accentColor, logoFile }) => {
  switch (scene.type) {
    case "HookProblemScene":
      return <HookProblemScene data={scene} backdrop={backdrop} accentColor={accentColor} />;
    case "BrowserShowcaseScene":
      return <BrowserShowcaseScene data={scene} backdrop={backdrop} accentColor={accentColor} />;
    case "FeatureSpotlightScene":
      return <FeatureSpotlightScene data={scene} backdrop={backdrop} accentColor={accentColor} />;
    case "CursorActionScene":
      return <CursorActionScene data={scene} backdrop={backdrop} accentColor={accentColor} />;
    case "MetricsCounterScene":
      return <MetricsCounterScene data={scene} backdrop={backdrop} accentColor={accentColor} />;
    case "MobileDesktopSplitScene":
      return <MobileDesktopSplitScene data={scene} backdrop={backdrop} accentColor={accentColor} />;
    case "KineticTextScene":
      return <KineticTextScene data={scene} backdrop={backdrop} accentColor={accentColor} />;
    case "BrandOutroScene":
      return (
        <BrandOutroScene
          data={scene}
          backdrop={backdrop}
          accentColor={accentColor}
          logoFile={logoFile}
        />
      );
  }
};

export const VideoFactory: React.FC<VideoFactoryProps> = ({ project }) => {
  const parsed = React.useMemo(() => VideoProjectSchema.parse(project), [project]);
  const { durationInFrames } = useVideoConfig();
  const { meta, scenes } = parsed;

  const timing = linearTiming({ durationInFrames: meta.transitionDurationFrames });
  const musicClipFrames = 2850;
  const musicLoops = Math.ceil(durationInFrames / musicClipFrames);

  // Sahne başlangıç frame'lerini SFX senkronizasyonu için hesapla
  const sceneStartFrames: number[] = [];
  let cursor = 0;
  scenes.forEach((scene, idx) => {
    sceneStartFrames.push(cursor);
    cursor += scene.durationFrames - (idx < scenes.length - 1 ? meta.transitionDurationFrames : 0);
  });

  return (
    <AbsoluteFill style={{ backgroundColor: meta.backdrop === "light" ? "#FFFFFF" : "#000000" }}>
      {/* Ana Seslendirme (tek dosya kullanılıyorsa) */}
      {meta.voiceoverFile && (
        <Html5Audio src={staticFile(meta.voiceoverFile)} volume={1} />
      )}

      {/* Sahne Bazlı Seslendirme (bireysel MP3 eşleştirilmişse) */}
      {scenes.map((scene, idx) => {
        if (!scene.voiceoverFile) return null;
        const startOffset = idx === 0 ? 0 : 6;
        const from = Math.max(0, sceneStartFrames[idx] + startOffset);
        return (
          <Sequence
            key={`vo-${scene.id}`}
            from={from}
            durationInFrames={Math.max(30, scene.durationFrames - startOffset)}
          >
            <Html5Audio src={staticFile(scene.voiceoverFile)} volume={1} />
          </Sequence>
        );
      })}

      {/* Arka Plan Müziği */}
      {meta.musicFile &&
        Array.from({ length: musicLoops }).map((_, idx) => {
          const from = idx * musicClipFrames;
          const remaining = durationInFrames - from;
          if (remaining <= 0) return null;
          return (
            <Sequence
              key={`music-${idx}`}
              from={from}
              durationInFrames={Math.min(musicClipFrames, remaining)}
            >
              <Html5Audio src={staticFile(meta.musicFile)} volume={meta.musicVolume} />
            </Sequence>
          );
        })}

      {/* Sahne Geçiş Ses Efektleri (SFX) */}
      {scenes.map((scene, idx) => {
        if (idx === 0 && scene.sfx === "none") return null;
        const sfxPath = getSfxPath(scene.sfx);
        if (!sfxPath) return null;
        const from = Math.max(0, sceneStartFrames[idx]);
        return (
          <Sequence key={`sfx-${scene.id}`} from={from} durationInFrames={45}>
            <Html5Audio src={staticFile(sfxPath)} volume={0.16} />
          </Sequence>
        );
      })}

      {/* 8 Sabit Sahne Şablonu Akışı */}
      <TransitionSeries>
        {scenes.map((scene, idx) => (
          <React.Fragment key={scene.id}>
            <TransitionSeries.Sequence
              durationInFrames={scene.durationFrames}
              name={`${scene.id} (${scene.type})`}
            >
              <SceneRenderer
                scene={scene}
                backdrop={meta.backdrop}
                accentColor={meta.accentColor}
                logoFile={meta.logoFile}
              />
            </TransitionSeries.Sequence>

            {idx < scenes.length - 1 && (
              <TransitionSeries.Transition
                presentation={getTransitionPresentation(scene.transition)}
                timing={timing}
              />
            )}
          </React.Fragment>
        ))}
      </TransitionSeries>
    </AbsoluteFill>
  );
};
