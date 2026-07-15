"use client";

import { useCallback, useRef, useState, useSyncExternalStore } from "react";

import { useVisibilityAutoplay } from "@/src/lib/use-visibility-autoplay";

import styles from "./SectionVideoBackground.module.css";

type SectionVideoBackgroundProps = Readonly<{
  videoUrl: string;
  posterUrl: string;
}>;

export function SectionVideoBackground({ videoUrl, posterUrl }: SectionVideoBackgroundProps) {
  const [failed, setFailed] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const prefersReducedMotion = useSyncExternalStore(
    (onChange) => {
      const mql = window.matchMedia?.("(prefers-reduced-motion: reduce)");
      if (!mql || typeof mql.addEventListener !== "function") return () => {};
      mql.addEventListener("change", onChange);
      return () => mql.removeEventListener("change", onChange);
    },
    () => window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false,
    () => false,
  );

  const showVideo = !prefersReducedMotion && !failed;

  const handlePlayError = useCallback(() => setFailed(true), []);
  useVisibilityAutoplay(videoRef, { enabled: showVideo, onPlayError: handlePlayError });

  if (!showVideo) {
    return null;
  }

  return (
    <video
      ref={videoRef}
      className={styles.video}
      loop
      muted
      playsInline
      preload="metadata"
      poster={posterUrl}
      aria-hidden="true"
      data-testid="section-bg-video"
      onError={() => setFailed(true)}
    >
      <source src={videoUrl} type="video/mp4" />
    </video>
  );
}
