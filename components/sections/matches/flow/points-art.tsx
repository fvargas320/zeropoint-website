import styles from "./flow-art.module.css";

// Stage 4 from the example: 175 possible, −13 C/D, −15 misses, −10 procedural.
const bars = [
  { label: "C/D", value: 13 },
  { label: "Misses", value: 15, worst: true },
  { label: "Proc.", value: 10 },
];

/** Step 3: the stage's losses grow in and the biggest one gets called out. */
export function PointsArt() {
  return (
    <div className={styles.screen} aria-hidden="true">
      <div className={styles.bars}>
        {bars.map((b, i) => (
          <span key={b.label} className={styles.barCol} data-worst={b.worst || undefined}>
            <span className={styles.barFill} style={{ height: `${Math.round((b.value / 15) * 84)}px`, transitionDelay: `${400 + i * 180}ms` }} />
            <small>{b.label}</small>
          </span>
        ))}
      </div>
      <span className={styles.callout}>A miss cost you 15 points</span>
    </div>
  );
}
