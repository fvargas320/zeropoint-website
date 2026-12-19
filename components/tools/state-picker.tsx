"use client";

import { useEffect, useState } from "react";
import { carryStates } from "@/content/carry-tests";
import { capture } from "@/lib/analytics";
import styles from "./state-picker.module.css";

const OTHER = "other";
const known = (key: string) => key === OTHER || carryStates.some((s) => s.key === key);

/** Pick a state, see its test. Every state's facts are in the HTML (hidden
    until picked) so search engines read them too, and #texas opens Texas. */
export function StatePicker() {
  const [picked, setPicked] = useState("");

  useEffect(() => {
    const read = () => {
      const key = window.location.hash.slice(1);
      if (known(key)) setPicked(key);
    };
    read();
    window.addEventListener("hashchange", read);
    return () => window.removeEventListener("hashchange", read);
  }, []);

  function pick(key: string) {
    setPicked(key);
    // Keep the choice in the address so the page can be shared, without a jump.
    window.history.replaceState(null, "", key ? `#${key}` : window.location.pathname);
    if (key) capture("tool_used", { tool: "state-picker", state: key });
  }

  return (
    <div className={styles.card} data-tool="state-picker">
      <label className={styles.field}>
        <span>Your state</span>
        <select value={picked} onChange={(e) => pick(e.target.value)}>
          <option value="">Choose a state</option>
          {carryStates.map((s) => <option key={s.key} value={s.key}>{s.name}</option>)}
          <option value={OTHER}>My state isn&apos;t listed</option>
        </select>
      </label>
      <div aria-live="polite">
        {carryStates.map((s) => (
          <div key={s.key} className={styles.state} hidden={picked !== s.key}>
            <h3>{s.name}</h3>
            <p className={styles.headline}>{s.headline}</p>
            <dl>
              {s.facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
            </dl>
            {s.links && <ul>{s.links.map((l) => <li key={l.href}><a href={l.href}>{l.label} →</a></li>)}</ul>}
          </div>
        ))}
        <div className={styles.state} hidden={picked !== OTHER}>
          <h3>We haven&apos;t checked your state yet</h3>
          <p>Ask a local instructor, or the agency that issues the permit, for the course and the score.</p>
        </div>
      </div>
    </div>
  );
}
