"use client";

import { useState } from "react";
import { hitsToPass, totalRounds, type CarryTest } from "@/content/carry-tests";
import { NumberField, num } from "./number-field";
import styles from "./tools.module.css";

/** Hits at each distance in, pass or fail out. One result, no submit. */
export function CarryScoreCalculator({ test }: { test: CarryTest }) {
  const blank = test.stages.map(() => "");
  const [hits, setHits] = useState(blank);
  const total = totalRounds(test);
  const pass = hitsToPass(test);
  const score = hits.reduce((n, h) => n + num(h), 0);
  const done = hits.every((h) => h !== "");
  const short = pass - score;
  const verdict = score >= pass ? "Pass" : done ? `${short} ${short === 1 ? "hit" : "hits"} short` : `${pass} to pass`;

  return (
    <form className={styles.card} onSubmit={(e) => e.preventDefault()} aria-label={`${test.state} shooting test score`} data-tool={`carry-score-${test.key}`}>
      <div className={styles.fields}>
        {test.stages.map((s, i) => (
          <NumberField
            key={s.yards}
            label={`${s.yards} yards`}
            hint={`of ${s.rounds}`}
            value={hits[i]}
            // You can't score more hits than the rounds fired at that distance.
            onChange={(v) => setHits((all) => all.map((h, j) => (j !== i ? h : v === "" ? "" : String(Math.min(num(v), s.rounds)))))}
          />
        ))}
      </div>
      <output className={styles.result} aria-live="polite">
        <p>Your score</p>
        <span className={styles.figure}>{score}/{total}</span>
        <span className={styles.breakdown}>
          <span>{Math.round((score / total) * 100)}%</span>
          <span>{verdict}</span>
        </span>
      </output>
      <button type="button" className={styles.reset} onClick={() => setHits(blank)}>Clear</button>
    </form>
  );
}
