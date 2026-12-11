"use client";

import { useState } from "react";
import { powerFactorRules } from "@/content/rules";
import { powerFactor, powerFactorVerdict } from "@/lib/scoring";
import { NumberField, num } from "./number-field";
import styles from "./tools.module.css";

type Sport = "uspsa" | "idpa";

/** Bullet weight × velocity ÷ 1000, checked against the division's floors. */
export function PowerFactorCalculator() {
  const [grains, setGrains] = useState("");
  const [fps, setFps] = useState("");
  const [sport, setSport] = useState<Sport>("uspsa");
  const [division, setDivision] = useState<string>(powerFactorRules.uspsa.divisions[0].code);
  const pf = powerFactor(num(grains), num(fps));
  const ready = pf > 0;
  const v = powerFactorVerdict(sport, division, pf);
  const list = powerFactorRules[sport].divisions;

  return (
    <form className={styles.card} onSubmit={(e) => e.preventDefault()} aria-label="Power factor calculator">
      <div className={styles.fields}>
        <NumberField label="Bullet weight" hint="grains" value={grains} onChange={setGrains} decimal />
        <NumberField label="Velocity" hint="fps" value={fps} onChange={setFps} decimal />
        <label className={styles.field}>
          <span>Sport</span>
          <select
            value={sport}
            onChange={(e) => {
              const s = e.target.value as Sport;
              setSport(s);
              setDivision(powerFactorRules[s].divisions[0].code);
            }}
          >
            <option value="uspsa">USPSA</option>
            <option value="idpa">IDPA</option>
          </select>
        </label>
        <label className={styles.field}>
          <span>Division</span>
          <select value={division} onChange={(e) => setDivision(e.target.value)}>
            {list.map((d) => <option key={d.code} value={d.code}>{d.name}</option>)}
          </select>
        </label>
      </div>
      <output className={styles.result} aria-live="polite">
        <p>Power factor</p>
        <span className={styles.figure}>{ready ? <>{pf.toFixed(1)} {v && <em>{v.label}</em>}</> : "—"}</span>
        <span className={styles.breakdown}>
          {ready ? <span>{num(grains)} gr × {num(fps)} fps ÷ 1000 = {pf.toFixed(1)}</span> : <span>Enter bullet weight and velocity.</span>}
          {ready && v && <span>{v.detail}</span>}
        </span>
      </output>
      <button type="button" className={styles.reset} onClick={() => { setGrains(""); setFps(""); }}>Clear</button>
    </form>
  );
}
