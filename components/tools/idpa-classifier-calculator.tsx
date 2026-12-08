"use client";

import { useState } from "react";
import { idpaRules, type IdpaClassifierKey } from "@/content/rules";
import { idpaClassFor } from "@/lib/scoring";
import { NumberField, num } from "./number-field";
import styles from "./tools.module.css";

const methods = Object.entries(idpaRules.classifiers) as [IdpaClassifierKey, (typeof idpaRules.classifiers)[IdpaClassifierKey]][];

/** Classifier + division + final time → class, with that division's table below. */
export function IdpaClassifierCalculator() {
  const [method, setMethod] = useState<IdpaClassifierKey>("fiveByFive");
  const [division, setDivision] = useState("SSP");
  const [time, setTime] = useState("");
  const code = idpaClassFor(method, division, num(time));
  const table = idpaRules.classifiers[method].thresholds[division] ?? [];

  return (
    <div className={styles.card}>
      <div className={styles.fields}>
        <label className={styles.field}>
          <span>Classifier</span>
          <select value={method} onChange={(e) => setMethod(e.target.value as IdpaClassifierKey)}>
            {methods.map(([k, m]) => <option key={k} value={k}>{k === "fiveByFive" ? "5x5" : "Three-stage"}</option>)}
          </select>
        </label>
        <label className={styles.field}>
          <span>Division</span>
          <select value={division} onChange={(e) => setDivision(e.target.value)}>
            {idpaRules.divisions.map((d) => <option key={d.code} value={d.code}>{d.code} · {d.name}</option>)}
          </select>
        </label>
        <NumberField label="Final time" hint="s" value={time} onChange={setTime} decimal />
      </div>
      <output className={styles.result} aria-live="polite">
        <p>Class</p>
        <span className={styles.figure}>{code ? idpaRules.classNames[code] : "—"}</span>
        <span className={styles.breakdown}>{idpaRules.classifiers[method].label}, {division}</span>
      </output>
      <table className={styles.table}>
        <thead><tr><th scope="col">Class</th><th scope="col">Final time at or under</th></tr></thead>
        <tbody>
          {table.map(([c, max]) => (
            <tr key={c} data-on={c === code || undefined}><td>{idpaRules.classNames[c]}</td><td>{max.toFixed(2)} s</td></tr>
          ))}
          <tr data-on={code === "NV" || undefined}><td>Novice</td><td>slower</td></tr>
        </tbody>
      </table>
    </div>
  );
}
