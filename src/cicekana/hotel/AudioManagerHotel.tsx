import React from "react";
import { Html5Audio, Sequence, staticFile, useVideoConfig } from "remotion";
import { AUDIO_HOTEL } from "./theme";

interface AudioManagerHotelProps {
  sceneDurations: readonly number[];
  voiceoverFile: string;
}

/**
 * Zero-rerender, low-memory audio manager using Remotion's native Html5Audio
 * (mixed directly by FFmpeg during stitching, avoiding per-frame in-browser
 * WebCodecs audio extraction overhead on low-memory systems).
 */
export const AudioManagerHotel: React.FC<AudioManagerHotelProps> = ({
  voiceoverFile,
}) => {
  const { durationInFrames } = useVideoConfig();
  // bg_tech_full.mp3 is 95.10s (2853 frames at 30fps)
  const musicClipFrames = 2850;

  return (
    <>
      {/* Primary Reference: Untouched otellericin.mp3 starting at frame 0 */}
      <Html5Audio
        name="Türkçe Seslendirme (otellericin.mp3)"
        src={staticFile(voiceoverFile)}
        volume={1}
      />

      {/* Ultra-low corporate background bed without loop decode overhead */}
      <Sequence from={0} durationInFrames={musicClipFrames} name="Arka Plan Müziği 1">
        <Html5Audio src={staticFile(AUDIO_HOTEL.music)} volume={0.045} />
      </Sequence>
      {durationInFrames > musicClipFrames && (
        <Sequence
          from={musicClipFrames}
          durationInFrames={Math.min(musicClipFrames, durationInFrames - musicClipFrames)}
          name="Arka Plan Müziği 2"
        >
          <Html5Audio src={staticFile(AUDIO_HOTEL.music)} volume={0.045} />
        </Sequence>
      )}
      {durationInFrames > musicClipFrames * 2 && (
        <Sequence
          from={musicClipFrames * 2}
          durationInFrames={durationInFrames - musicClipFrames * 2}
          name="Arka Plan Müziği 3"
        >
          <Html5Audio src={staticFile(AUDIO_HOTEL.music)} volume={0.04} />
        </Sequence>
      )}
    </>
  );
};
