"use client";

import { useCallback, useRef, useState, useSyncExternalStore } from "react";

import type { MempelaiMedia, Person } from "@/src/content/invitation";
import { getMempelaiPhase, type MempelaiPhase } from "@/src/lib/mempelai-timeline";
import { useVisibilityAutoplay } from "@/src/lib/use-visibility-autoplay";

import { MempelaiOverlay } from "./MempelaiOverlay";
import styles from "./MempelaiSequence.module.css";

type MempelaiSequenceProps = Readonly<{
  media: MempelaiMedia;
  groom: Person;
  bride: Person;
}>;

function StaticProfiles({ groom, bride }: Readonly<{ groom: Person; bride: Person }>) {
  return (
    <div className={styles.staticPanel}>
      <article>
        <p className="role-label">Putra dari</p>
        <h3>{groom.name}</h3>
        <p>{groom.parents}</p>
      </article>
      <span className="ampersand" aria-hidden="true">
        &amp;
      </span>
      <article>
        <p className="role-label">Putri dari</p>
        <h3>{bride.name}</h3>
        <p>{bride.parents}</p>
      </article>
    </div>
  );
}

export function MempelaiSequence({ media, groom, bride }: MempelaiSequenceProps) {
  const [phase, setPhase] = useState<MempelaiPhase>("title");
  const [videoFailed, setVideoFailed] = useState(false);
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

  const showStatic = prefersReducedMotion || videoFailed;

  const handlePlayError = useCallback(() => setVideoFailed(true), []);
  useVisibilityAutoplay(videoRef, { enabled: !showStatic, onPlayError: handlePlayError });

  const handleTimeUpdate = () => {
    const video = videoRef.current;
    if (!video) return;
    setPhase(getMempelaiPhase(video.currentTime, media.cueSeconds));
  };

  return (
    <section id="mempelai" className={styles.scene} aria-labelledby="mempelai-title">
      <h2 id="mempelai-title" className={styles.srOnly}>
        Mempelai
      </h2>

      {!showStatic ? (
        <>
          <video
            ref={videoRef}
            className={styles.video}
            data-testid="mempelai-video"
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
            poster={media.posterUrl}
            aria-hidden="true"
            onError={() => setVideoFailed(true)}
            onTimeUpdate={handleTimeUpdate}
          >
            <source src={media.videoUrl} type="video/mp4" />
          </video>
          <MempelaiOverlay bride={bride} groom={groom} phase={phase} />
        </>
      ) : (
        <>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img alt="" className={styles.video} src={media.posterUrl} />
          <StaticProfiles bride={bride} groom={groom} />
        </>
      )}

      <div className={styles.srOnly}>
        <p>
          {groom.name}, putra dari {groom.parents}.
        </p>
        <p>
          {bride.name}, putri dari {bride.parents}.
        </p>
      </div>

      <noscript>
        <StaticProfiles bride={bride} groom={groom} />
      </noscript>
    </section>
  );
}
