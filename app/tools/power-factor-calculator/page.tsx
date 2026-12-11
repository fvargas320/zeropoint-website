import { PowerFactorCalculator } from "@/components/tools/power-factor-calculator";
import { ToolPage, toolMetadata } from "@/components/tools/tool-page";
import styles from "@/components/tools/tools.module.css";
import { powerFactorRules } from "@/content/rules";
import { powerFactorTool } from "@/content/tools";

export const metadata = toolMetadata(powerFactorTool);

/** Both sports' floors as plain tables, readable without the calculator. */
function Floors() {
  return (
    <>
      <div className={styles.tableWrap}>
        <table className={styles.table}>
          <caption>USPSA power factor by division</caption>
          <thead><tr><th scope="col">Division</th><th scope="col">Minor</th><th scope="col">Major</th><th scope="col">For major</th></tr></thead>
          <tbody>
            {powerFactorRules.uspsa.divisions.map((d) => (
              <tr key={d.code}>
                <td>{d.name}</td>
                <td>{d.minor}</td>
                <td>{d.major ?? "Minor only"}</td>
                <td>{d.majorNote ?? (d.maxFps ? `Max ${d.maxFps.toLocaleString("en-US")} fps` : "—")}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className={styles.tableNote}>USPSA Competition Rules 2026-09, Appendix C2 and D1 to D9.</p>
      </div>
      <div className={styles.tableWrap}>
        <table className={styles.table}>
          <caption>IDPA minimum power factor by division</caption>
          <thead><tr><th scope="col">Division</th><th scope="col">Minimum</th></tr></thead>
          <tbody>
            {powerFactorRules.idpa.divisions.map((d) => <tr key={d.code}><td>{d.name}</td><td>{d.floor}</td></tr>)}
          </tbody>
        </table>
        <p className={styles.tableNote}>IDPA Rulebook 2026.2, rule 8.3.4.</p>
      </div>
    </>
  );
}

export default function Page() {
  return <ToolPage tool={powerFactorTool} table={<Floors />}><PowerFactorCalculator /></ToolPage>;
}
