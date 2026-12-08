"use client";

import { useState } from "react";
import { idpaStage } from "@/lib/scoring";
import { NumberField, num } from "./number-field";
import styles from "./tools.module.css";

const penaltyKeys = [["procedurals", "PE", "3 s"], ["nonThreats", "HNT", "5 s"], ["flagrants", "FP", "10 s"], ["ftdrs", "FTDR", "20 s"]] as const;
type Key = "seconds" | "pointsDown" | "misses" | (typeof penaltyKeys)[number][0];
const empty: Record<Key, string> = { seconds: "", pointsDown: "", misses: "", procedurals: "", nonThreats: "", flagrants: "", ftdrs: "" };

export function IdpaScoreCalculator() {
  const [v, setV] = useState(empty);
  const set = (k: Key) => (value: string) => setV((s) => ({ ...s, [k]: value }));
  const r = idpaStage({
    seconds: num(v.seconds), pointsDown: num(v.pointsDown), misses: num(v.misses),
    procedurals: num(v.procedurals), nonThreats: num(v.nonThreats), flagrants: num(v.flagrants), ftdrs: num(v.ftdrs),
  });
  const ready = num(v.seconds) > 0;

  return (
    <form className={styles.card} onSubmit={(e) => e.preventDefault()} aria-label="IDPA score calculator">
      <div className={styles.fields}>
        <NumberField label="Raw time" hint="s" value={v.seconds} onChange={set("seconds")} decimal />
        <NumberField label="Points down" hint="−1, −3" value={v.pointsDown} onChange={set("pointsDown")} />
        <NumberField label="Misses" hint="5 down" value={v.misses} onChange={set("misses")} />
      </div>
      <div className={styles.group}>
        <p>Penalties</p>
        <div className={styles.fields}>{penaltyKeys.map(([k, l, h]) => <NumberField key={k} label={l} hint={h} value={v[k]} onChange={set(k)} />)}</div>
      </div>
      <output className={styles.result} aria-live="polite">
        <p>Final time</p>
        <span className={styles.figure}>{ready ? <>{r.finalTime.toFixed(2)}<em> s</em></> : "—"}</span>
        <span className={styles.breakdown}>
          <span>{r.pointsDown} points down (+{r.downSeconds} s)</span>
          <span>+{r.penaltySeconds} s penalties</span>
        </span>
      </output>
      <button type="button" className={styles.reset} onClick={() => setV(empty)}>Clear</button>
    </form>
  );
}
