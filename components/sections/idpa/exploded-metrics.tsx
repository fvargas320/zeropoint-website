import { FlipIn } from "@/components/motion/flip-in";
import { idpaMetrics } from "@/content/idpa";
import { CostCard, GapCard, PlaceCard } from "./match-cards";
import styles from "./exploded-metrics.module.css";

/** 02, where the paper sheet rises over the dark opening: the one number
    that matters, then the three cards that explain it (place, where the time
    went, the gap to the winner). Drawn in code, straight, every figure from
    the demo match. */
export function ExplodedMetrics() {
  const { total } = idpaMetrics;
  return (
    <section className={styles.act} id="metrics" aria-labelledby="metrics-title">
      <div className={styles.sheet}>
        <div className="wrap">
          <h2 id="metrics-title">{idpaMetrics.title}</h2>
          <FlipIn className={styles.stage}>
            <div className={styles.hero}>
              <svg className={styles.ring} viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="0.3" aria-hidden="true">
                {[49.5, 32].map((r) => <circle key={r} cx="50" cy="50" r={r} />)}
              </svg>
              <p className={styles.total}><b>{total.value}<small>{total.unit}</small></b><span>{total.label}</span></p>
            </div>
            <div className={styles.cards}>
              <PlaceCard className={`${styles.card} ${styles.place}`} style={{ "--i": 0 } as React.CSSProperties} />
              <CostCard className={styles.card} style={{ "--i": 1 } as React.CSSProperties} />
              <GapCard className={styles.card} style={{ "--i": 2 } as React.CSSProperties} />
            </div>
          </FlipIn>
        </div>
      </div>
    </section>
  );
}
