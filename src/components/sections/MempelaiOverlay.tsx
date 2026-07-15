import type { Person } from "@/src/content/invitation";
import type { MempelaiPhase } from "@/src/lib/mempelai-timeline";

import styles from "./MempelaiOverlay.module.css";

type MempelaiOverlayProps = Readonly<{
  phase: MempelaiPhase;
  groom: Person;
  bride: Person;
}>;

export function MempelaiOverlay({ phase, groom, bride }: MempelaiOverlayProps) {
  if (phase === "title") {
    return (
      <div className={`${styles.overlay} ${styles.title}`}>
        <h3>Mempelai</h3>
      </div>
    );
  }

  if (phase === "groom") {
    return (
      <div className={`${styles.overlay} ${styles.profile}`}>
        <h3>{groom.name}</h3>
        <p className="role-label">Putra dari</p>
        <p>{groom.parents}</p>
      </div>
    );
  }

  if (phase === "bride") {
    return (
      <div className={`${styles.overlay} ${styles.profile}`}>
        <h3>{bride.name}</h3>
        <p className="role-label">Putri dari</p>
        <p>{bride.parents}</p>
      </div>
    );
  }

  return (
    <div className={`${styles.overlay} ${styles.couple}`}>
      <h3>Yushfi &amp; Winda</h3>
    </div>
  );
}
