"use client";

import { useEffect, useState } from "react";

import { calculateCountdown, type Countdown } from "@/src/lib/countdown";

type CountdownTimerProps = Readonly<{ targetIso: string }>;

const UNITS: readonly { key: keyof Countdown; label: string }[] = [
  { key: "days", label: "Hari" },
  { key: "hours", label: "Jam" },
  { key: "minutes", label: "Menit" },
  { key: "seconds", label: "Detik" },
];

export function CountdownTimer({ targetIso }: CountdownTimerProps) {
  const [countdown, setCountdown] = useState<Countdown | null>(null);

  useEffect(() => {
    const targetMs = Date.parse(targetIso);
    const tick = () => setCountdown(calculateCountdown(targetMs, Date.now()));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [targetIso]);

  if (!countdown) {
    return <div className="countdown-grid" aria-hidden="true" />;
  }

  if (countdown.isComplete) {
    return <p className="lead-copy">Hari bahagia telah tiba!</p>;
  }

  return (
    <div
      className="countdown-grid"
      aria-label={`${countdown.days} hari ${countdown.hours} jam ${countdown.minutes} menit ${countdown.seconds} detik menuju hari bahagia`}
    >
      {UNITS.map(({ key, label }) => (
        <div key={label} className="countdown-unit">
          <strong aria-hidden="true">{String(countdown[key]).padStart(2, "0")}</strong>
          <span aria-hidden="true">{label}</span>
        </div>
      ))}
    </div>
  );
}
