import { SteelChallengeCalculator } from "@/components/tools/steel-challenge-calculator";
import { ToolPage, toolMetadata } from "@/components/tools/tool-page";
import styles from "@/components/tools/tools.module.css";
import { scsaRules } from "@/content/rules";
import { steelChallenge } from "@/content/tools";

export const metadata = toolMetadata(steelChallenge);

/** Peak times and class bands as plain tables, readable without the calculator. */
function PeakTimes() {
  const bands = scsaRules.classBands;
  return (
    <>
      <div className={styles.tableWrap}>
        <table className={styles.table}>
          <caption>Steel Challenge peak times (seconds)</caption>
          <thead>
            <tr><th scope="col">Division</th>{scsaRules.stages.map((s) => <th key={s.code} scope="col" title={s.code}>{s.name}</th>)}</tr>
          </thead>
          <tbody>
            {scsaRules.divisions.map((d) => (
              <tr key={d.code}>
                <th scope="row">{d.name} ({d.code})</th>
                {scsaRules.stages.map((s) => <td key={s.code}>{scsaRules.peaks[d.code]?.[s.code]?.toFixed(2) ?? "—"}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
        <p className={styles.tableNote}>Peak times {scsaRules.peaksEffective}. <a href="/printables/steel-challenge-classification-chart.pdf" download>Download the printable chart (PDF)</a></p>
      </div>
      <div className={styles.tableWrap}>
        <table className={styles.table}>
          <caption>SCSA classes and percentages</caption>
          <thead><tr><th scope="col">Class</th><th scope="col">Classification %</th></tr></thead>
          <tbody>
            {bands.map(([c, min], i) => (
              <tr key={c}><td>{scsaRules.classNames[c]}</td><td>{i === 0 ? `${min}% and up` : `${min}% to under ${bands[i - 1][1]}%`}</td></tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

export default function Page() {
  return <ToolPage tool={steelChallenge} table={<PeakTimes />}><SteelChallengeCalculator /></ToolPage>;
}
