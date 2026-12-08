"use client";

import { useState } from "react";
import { uspsaStage } from "@/lib/scoring";
import { NumberField, num } from "./number-field";
import styles from "./tools.module.css";

const hitKeys = [["a", "A"], ["c", "C"], ["d", "D"], ["steel", "Steel"]] as const;
const penaltyKeys = [["misses", "Misses"], ["noShoots", "No-shoots"], ["procedurals", "Procedurals"]] as const;
type Key = (typeof hitKeys)[number][0] | (typeof penaltyKeys)[number][0] | "time";
const empty: Record<Key, string> = { a: "", c: "", d: "", steel: "", misses: "", noShoots: "", procedurals: "", time: "" };

export function HitFactorCalculator() {
  const [v, setV] = useState(empty);
  const [factor, setFactor] = useState<"minor" | "major">("minor");
  const set = (k: Key) => (value: string) => setV((s) => ({ ...s, [k]: value }));
  const hits = { a: num(v.a), c: num(v.c), d: num(v.d), steel: num(v.steel), misses: num(v.misses), noShoots: num(v.noShoots), procedurals: num(v.procedurals) };
  const r = uspsaStage(hits, num(v.time), factor);
  const ready = num(v.time) > 0;

  return (
    <form className={styles.card} onSubmit={(e) => e.preventDefault()} aria-label="Hit factor calculator">
      <div className={styles.fields}>
        <NumberField label="Time" hint="s" value={v.time} onChange={set("time")} decimal />
        <label className={styles.field}>
          <span>Power factor</span>
          <select value={factor} onChange={(e) => setFactor(e.target.value as "minor" | "major")}>
            <option value="minor">Minor</option>
            <option value="major">Major</option>
          </select>
        </label>
      </div>
      <div className={styles.group}>
        <p>Hits</p>
        <div className={styles.fields}>{hitKeys.map(([k, l]) => <NumberField key={k} label={l} value={v[k]} onChange={set(k)} />)}</div>
      </div>
      <div className={styles.group}>
        <p>Penalties</p>
        <div className={styles.fields}>{penaltyKeys.map(([k, l]) => <NumberField key={k} label={l} value={v[k]} onChange={set(k)} />)}</div>
      </div>
      <output className={styles.result} aria-live="polite">
        <p>Hit factor</p>
        <span className={styles.figure}>{ready ? r.hitFactor.toFixed(4) : "—"}</span>
        <span className={styles.breakdown}>
          <span>{r.raw} hit points</span>
          <span>−{r.penalties} penalties</span>
          <span>= {r.points} points</span>
        </span>
      </output>
      <button type="button" className={styles.reset} onClick={() => setV(empty)}>Clear</button>
    </form>
  );
}
