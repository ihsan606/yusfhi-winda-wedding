"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";

import { invitation } from "@/src/content/invitation";
import { advanceToSection } from "@/src/lib/advance-to-section";
import { useAudioPlayer } from "@/src/components/audio/AudioPlayerProvider";

import styles from "./OpeningGate.module.css";

type OpeningGateProps = Readonly<{
  guestName: string;
}>;

const WATCHDOG_FALLBACK_MS = 15000;
const WATCHDOG_BUFFER_MS = 2000;
const CLOSE_TRANSITION_MS = 600;

export function OpeningGate({ guestName }: OpeningGateProps) {
  const { start: startSong } = useAudioPlayer();
  const [isDismissed, setIsDismissed] = useState(false);
  const [isClosing, setIsClosing] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const openerRef = useRef<HTMLButtonElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const watchdogRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const closeTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const dismissingRef = useRef(false);
  const pauseRetriedRef = useRef(false);

  const isHydrated = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
  const prefersReducedMotion = useSyncExternalStore(
    (onChange) => {
      const media = window.matchMedia?.("(prefers-reduced-motion: reduce)");
      if (!media || typeof media.addEventListener !== "function") {
        return () => {};
      }

      media.addEventListener("change", onChange);
      return () => media.removeEventListener("change", onChange);
    },
    () => window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false,
    () => false,
  );
  const isVisible = isHydrated && !prefersReducedMotion && !isDismissed;

  useEffect(() => {
    if (isVisible && !isPlaying) openerRef.current?.focus();
  }, [isVisible, isPlaying]);

  useEffect(
    () => () => {
      if (watchdogRef.current) clearTimeout(watchdogRef.current);
      if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current);
    },
    [],
  );

  if (!isVisible) {
    return null;
  }

  const dismiss = (options?: { advanceToSalam?: boolean }) => {
    if (dismissingRef.current) return;
    dismissingRef.current = true;

    if (watchdogRef.current) {
      clearTimeout(watchdogRef.current);
      watchdogRef.current = null;
    }
    setIsClosing(true);
    closeTimeoutRef.current = setTimeout(() => {
      setIsDismissed(true);
      if (options?.advanceToSalam) advanceToSection("salam");
    }, CLOSE_TRANSITION_MS);
  };

  const handleVideoEnded = () => dismiss({ advanceToSalam: true });
  const handleVideoError = () => dismiss();

  const handleVideoPause = () => {
    const video = videoRef.current;
    if (!video || video.ended || dismissingRef.current || !isPlaying) return;

    if (pauseRetriedRef.current) {
      dismiss();
      return;
    }
    pauseRetriedRef.current = true;

    const retryResult = video.play();
    if (retryResult && typeof retryResult.catch === "function") {
      retryResult.catch(() => dismiss());
    }
  };

  const handleOpen = () => {
    setIsPlaying(true);
    startSong();

    const video = videoRef.current;
    const watchdogMs =
      video && Number.isFinite(video.duration) && video.duration > 0
        ? video.duration * 1000 + WATCHDOG_BUFFER_MS
        : WATCHDOG_FALLBACK_MS;
    watchdogRef.current = setTimeout(() => dismiss(), watchdogMs);

    const playResult = video?.play();
    if (playResult && typeof playResult.catch === "function") {
      playResult.catch(() => dismiss());
    }
  };

  return (
    <div
      className={`${styles.overlay} ${isClosing ? styles.overlayClosing : ""}`}
      role="dialog"
      aria-modal="true"
      aria-label="Undangan pernikahan Yushfi dan Winda"
    >
      <video
        ref={videoRef}
        className={styles.video}
        data-testid="opening-gate-video"
        muted
        playsInline
        preload="metadata"
        poster={invitation.media.openingGate.posterUrl}
        aria-hidden="true"
        onEnded={handleVideoEnded}
        onError={handleVideoError}
        onPause={handleVideoPause}
      >
        <source src={invitation.media.openingGate.videoUrl} type="video/mp4" />
      </video>
      <div className={`${styles.content} ${isPlaying ? styles.contentHidden : ""}`}>
        <p className={styles.eyebrow}>The wedding of</p>
        <h2>
          Yushfi <span>&amp;</span> Winda
        </h2>
        <p className={styles.to}>Yth.</p>
        <p className={styles.guest}>{guestName}</p>
        <button ref={openerRef} type="button" onClick={handleOpen} disabled={isPlaying}>
          Buka undangan
        </button>
      </div>
    </div>
  );
}
