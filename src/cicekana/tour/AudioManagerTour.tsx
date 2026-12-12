import React from "react";
import { Html5Audio, Sequence, staticFile, useVideoConfig } from "remotion";
import { AUDIO_TOUR } from "./theme";

interface AudioManagerTourProps {
  sceneDurations: readonly number[];
  voiceoverFile: string;
}

/**
 * Low-memory audio manager using Remotion's native Html5Audio.
 * Plays the complete turfirması.mp3 voiceover untouched from frame 0,
 * accompanied by a subtle corporate background music bed.
 */
export const AudioManagerTour: React.FC<AudioManagerTourProps> = ({
  voiceoverFile,
}) => {
  const { durationInFrames } = useVideoConfig();
  // bg_tech_full.mp3 is ~95.10s (2850 frames at 30fps)
  const musicClipFrames = 2850;
  const loopCount = Math.ceil(durationInFrames / musicClipFrames);

  return (
    <>
      {/* Primary Reference: Untouched turfirması.mp3 starting at frame 0 */}
      <Html5Audio
        name="Türkçe Seslendirme (turfirması.mp3)"
        src={staticFile(voiceoverFile)}
        volume={1}
      />

      {/* Ultra-low corporate background music bed so voiceover stays front and center */}
      {Array.from({ length: loopCount }).map((_, idx) => {
        const from = idx * musicClipFrames;
        const remaining = durationInFrames - from;
        if (remaining <= 0) return null;
        return (
          <Sequence
            key={idx}
            from={from}
            durationInFrames={Math.min(musicClipFrames, remaining)}
            name={`Arka Plan Müziği ${idx + 1}`}
          >
            <Html5Audio src={staticFile(AUDIO_TOUR.music)} volume={0.04} />
          </Sequence>
        );
      })}
    </>
  );
};
