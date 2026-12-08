import { IdpaClassifierCalculator } from "@/components/tools/idpa-classifier-calculator";
import { ToolPage, toolMetadata } from "@/components/tools/tool-page";
import styles from "@/components/tools/tools.module.css";
import { idpaRules } from "@/content/rules";
import { idpaClassifier } from "@/content/tools";

export const metadata = toolMetadata(idpaClassifier);

const order = ["MA", "EX", "SS", "MM"];

/** Every division's class times as a plain table, so search engines and
    AI answers can read the figures without running the calculator. */
function ClassTimes() {
  return (
    <>
      {Object.entries(idpaRules.classifiers).map(([key, m]) => (
        <div key={key} className={styles.tableWrap}>
          <table className={styles.table}>
            <caption>IDPA {m.label} class times (effective {m.effective})</caption>
            <thead>
              <tr><th scope="col">Division</th>{order.map((c) => <th key={c} scope="col">{idpaRules.classNames[c]}</th>)}</tr>
            </thead>
            <tbody>
              {idpaRules.divisions.map((d) => {
                const row = Object.fromEntries(m.thresholds[d.code] ?? []);
                return (
                  <tr key={d.code}>
                    <th scope="row">{d.name} ({d.code})</th>
                    {order.map((c) => <td key={c}>{row[c] ? `${row[c].toFixed(2)} s` : "—"}</td>)}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      ))}
    </>
  );
}

export default function Page() {
  return <ToolPage tool={idpaClassifier} table={<ClassTimes />}><IdpaClassifierCalculator /></ToolPage>;
}
