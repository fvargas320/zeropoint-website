import { UspsaClassificationCalculator } from "@/components/tools/uspsa-classification-calculator";
import { ToolPage, toolMetadata } from "@/components/tools/tool-page";
import styles from "@/components/tools/tools.module.css";
import { uspsaRules } from "@/content/rules";
import { uspsaClassification } from "@/content/tools";

export const metadata = toolMetadata(uspsaClassification);

/** The class bands as a plain table, so search engines and AI answers can
    read them without running the calculator. */
function ClassBands() {
  const bands = uspsaRules.classBands;
  return (
    <div className={styles.tableWrap}>
      <table className={styles.table}>
        <caption>USPSA classes and percentages</caption>
        <thead><tr><th scope="col">Class</th><th scope="col">Classifier average</th></tr></thead>
        <tbody>
          {bands.map(([c, min], i) => (
            <tr key={c}>
              <td>{uspsaRules.classNames[c]}</td>
              <td>{i === 0 ? `${min}% and up` : `${min}% to ${(bands[i - 1][1] - 0.01).toFixed(2)}%`}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function Page() {
  return <ToolPage tool={uspsaClassification} table={<ClassBands />}><UspsaClassificationCalculator /></ToolPage>;
}
