export type MempelaiPhase = "title" | "groom" | "bride" | "couple";

export function getMempelaiPhase(
  currentTime: number,
  cueSeconds: readonly [number, number, number],
): MempelaiPhase {
  const [groomAt, brideAt, coupleAt] = cueSeconds;

  if (currentTime < groomAt) return "title";
  if (currentTime < brideAt) return "groom";
  if (currentTime < coupleAt) return "bride";
  return "couple";
}
