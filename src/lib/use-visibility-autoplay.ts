"use client";

import { useEffect, type RefObject } from "react";

type Options = Readonly<{
  enabled: boolean;
  onPlayError?: () => void;
}>;

/**
 * Starts playback on mount and keeps a background-loop video paused whenever
 * it scrolls out of view, resuming automatically when it scrolls back in.
 */
export function useVisibilityAutoplay(videoRef: RefObject<HTMLVideoElement | null>, { enabled, onPlayError }: Options) {
  useEffect(() => {
    if (!enabled) return;
    const video = videoRef.current;
    if (!video) return;

    const attemptPlay = () => {
      const result = video.play();
      if (result && typeof result.catch === "function") {
        result.catch(() => onPlayError?.());
      }
    };

    attemptPlay();

    if (typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry) return;
        if (entry.isIntersecting) attemptPlay();
        else video.pause();
      },
      { threshold: 0.1 },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, [videoRef, enabled, onPlayError]);
}
