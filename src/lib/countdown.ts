const SECOND_MS = 1_000;
const MINUTE_MS = 60 * SECOND_MS;
const HOUR_MS = 60 * MINUTE_MS;
const DAY_MS = 24 * HOUR_MS;

export type Countdown = {
  readonly remainingMs: number;
  readonly days: number;
  readonly hours: number;
  readonly minutes: number;
  readonly seconds: number;
  readonly isComplete: boolean;
};

export function calculateCountdown(
  targetEpochMs: number,
  nowEpochMs: number,
): Countdown {
  if (!Number.isFinite(targetEpochMs) || !Number.isFinite(nowEpochMs)) {
    throw new RangeError("Countdown epochs must be finite numbers");
  }

  const deltaMs = targetEpochMs - nowEpochMs;

  if (!Number.isFinite(deltaMs)) {
    throw new RangeError("Countdown delta must be a finite number");
  }

  const remainingMs = Math.max(0, deltaMs);

  return {
    remainingMs,
    days: Math.floor(remainingMs / DAY_MS),
    hours: Math.floor((remainingMs % DAY_MS) / HOUR_MS),
    minutes: Math.floor((remainingMs % HOUR_MS) / MINUTE_MS),
    seconds: Math.floor((remainingMs % MINUTE_MS) / SECOND_MS),
    isComplete: remainingMs === 0,
  };
}
