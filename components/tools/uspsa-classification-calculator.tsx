"use client";

import { useState } from "react";
import { uspsaRules } from "@/content/rules";
import { uspsaClassification } from "@/lib/scoring";
import { NumberField, num } from "./number-field";
import styles from "./tools.module.css";

const slots = uspsaRules.classification.mostRecent;
const note = { used: "counts", dropped: "not counted", held: "held for review", empty: "" } as const;

/** Up to 8 classifier percents, newest first, plus your current class → class. */
export function UspsaClassificationCalculator() {
  const [current, setCurrent] = useState("");
  const [scores, setScores] = useState<string[]>(() => Array(slots).fill(""));
  const r = uspsaClassification(scores.map(num), current || null);
  const set = (i: number) => (v: string) => setScores((s) => s.map((x, j) => (j === i ? v : x)));
  const name = (c: string | null) => (c ? uspsaRules.classNames[c] : "—");

  let detail: string;
  if (r.need > 0) detail = `Enter ${r.need} more classifier${r.need === 1 ? "" : "s"}. A class needs at least ${uspsaRules.classification.minValid}.`;
  else detail = `Average of the best ${r.bestOf} of your last ${r.mostRecent}: ${r.percent?.toFixed(2)}%`;
  const kept = r.need === 0 && r.classLetter !== r.computed;

  return (
    <div className={styles.card}>
      <div className={styles.fields}>
        <label className={`${styles.field} ${styles.wide}`}>
          <span>Current class <small>in this division</small></span>
          <select value={current} onChange={(e) => setCurrent(e.target.value)}>
            <option value="">Not classified yet</option>
            {uspsaRules.classBands.map(([c]) => <option key={c} value={c}>{uspsaRules.classNames[c]}</option>)}
          </select>
        </label>
        {scores.map((v, i) => (
          <NumberField
            key={i}
            label={i === 0 ? "Newest" : `${i + 1}`}
            hint={note[r.status[i]] ? `% · ${note[r.status[i]]}` : "%"}
            value={v}
            onChange={set(i)}
            decimal
          />
        ))}
      </div>
      <output className={styles.result} aria-live="polite">
        <p>Class</p>
        <span className={styles.figure}>{name(r.classLetter)}</span>
        <span className={styles.breakdown}>
          <span>{detail}</span>
          {r.computed && kept && <span>Works out to {name(r.computed)}; a class never drops.</span>}
        </span>
      </output>
      <button type="button" className={styles.reset} onClick={() => { setScores(Array(slots).fill("")); setCurrent(""); }}>Clear</button>
    </div>
  );
}
