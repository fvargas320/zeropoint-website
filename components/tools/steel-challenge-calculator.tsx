"use client";

import { useState } from "react";
import { scsaRules } from "@/content/rules";
import { scsaClassification } from "@/lib/scoring";
import { NumberField, num } from "./number-field";
import styles from "./tools.module.css";

const empty = () => Object.fromEntries(scsaRules.stages.map((s) => [s.code, ""])) as Record<string, string>;

/** Your best stage times in one division → classification percent and class. */
export function SteelChallengeCalculator() {
  const [division, setDivision] = useState(scsaRules.divisions[0].code);
  const [times, setTimes] = useState(empty);
  const r = scsaClassification(division, Object.fromEntries(Object.entries(times).map(([k, v]) => [k, num(v)])));
  const set = (code: string) => (v: string) => setTimes((t) => ({ ...t, [code]: v }));

  return (
    <form className={styles.card} onSubmit={(e) => e.preventDefault()} aria-label="Steel Challenge classification calculator">
      <div className={styles.fields}>
        <label className={`${styles.field} ${styles.wide}`}>
          <span>Division</span>
          <select value={division} onChange={(e) => setDivision(e.target.value)}>
            {scsaRules.divisions.map((d) => <option key={d.code} value={d.code}>{d.name} ({d.code})</option>)}
          </select>
        </label>
      </div>
      <div className={styles.group}>
        <p>Your best stage times</p>
        <div className={styles.fields}>
          {scsaRules.stages.map((s) => (
            <NumberField key={s.code} label={s.name} hint={`${s.code} · peak ${scsaRules.peaks[division]?.[s.code]?.toFixed(2) ?? "—"}`} value={times[s.code]} onChange={set(s.code)} decimal />
          ))}
        </div>
      </div>
      <output className={styles.result} aria-live="polite">
        <p>Classification</p>
        <span className={styles.figure}>{r.percent !== null ? <>{r.percent.toFixed(2)}% <em>{r.classLetter ? scsaRules.classNames[r.classLetter] : ""}</em></> : "—"}</span>
        <span className={styles.breakdown}>
          {r.need > 0
            ? <span>Enter {r.need} more stage time{r.need === 1 ? "" : "s"}. A class needs at least {scsaRules.classification.minStages} stages.</span>
            : <><span>Peak total {r.peakTotal.toFixed(2)} s</span><span>÷ your total {r.yourTotal.toFixed(2)} s</span><span>over {r.stages} stages</span></>}
        </span>
      </output>
      <button type="button" className={styles.reset} onClick={() => setTimes(empty())}>Clear</button>
    </form>
  );
}
