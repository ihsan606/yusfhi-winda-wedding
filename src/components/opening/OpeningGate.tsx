"use client";

import Image from "next/image";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";

import styles from "./OpeningGate.module.css";

type OpeningGateProps = Readonly<{
  guestName: string;
}>;

export function OpeningGate({ guestName }: OpeningGateProps) {
  const [isDismissed, setIsDismissed] = useState(false);
  const openerRef = useRef<HTMLButtonElement>(null);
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
    if (isVisible) openerRef.current?.focus();
  }, [isVisible]);

  if (!isVisible) {
    return null;
  }

  return (
    <div className={styles.overlay} role="dialog" aria-modal="true" aria-label="Undangan pernikahan Yushfi dan Winda">
      <div className={`${styles.panel} ${styles.panelLeft}`} aria-hidden="true">
        <Image alt="" fill priority sizes="50vw" src="/assets/opening-couple-chibi.png" />
      </div>
      <div className={`${styles.panel} ${styles.panelRight}`} aria-hidden="true">
        <Image alt="" fill priority sizes="50vw" src="/assets/opening-couple-chibi.png" />
      </div>
      <div className={styles.content}>
        <p className={styles.eyebrow}>The wedding of</p>
        <h2>Yushfi <span>&amp;</span> Winda</h2>
        <p className={styles.to}>Yth.</p>
        <p className={styles.guest}>{guestName}</p>
        <button ref={openerRef} type="button" onClick={() => setIsDismissed(true)}>Buka undangan</button>
      </div>
    </div>
  );
}
