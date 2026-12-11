import Link from "next/link";
import { FlipIn } from "@/components/motion/flip-in";
import { FlipTiles } from "@/components/ui/flip-tiles";
import { idpaScoring } from "@/content/idpa";
import styles from "./scoring.module.css";

/** 05: IDPA scoring as one worked stage on the scoreboard, then what each
    penalty costs. The page's answer to "how is IDPA scored". */
// The worked sum builds left to right when it comes into view: each part
// (its operator, tiles and caption) starts 350 ms after the one before.
const stepAt = (i: number) => 200 + i * 350;
const partAt = (i: number) => ({ "--at": `${stepAt(i)}ms` }) as React.CSSProperties;

export function Scoring() {
  const { sum, total, costs } = idpaScoring;
  const digits = (v: string) => v.replace(/\s*s$/, "");
  return (
    <section className={styles.section} id="scoring" aria-labelledby="scoring-title">
      <div className="wrap">
        <div className={styles.head}>
          <div>
            <h2 id="scoring-title">{idpaScoring.title}</h2>
          </div>
          <p className={styles.lede}>{idpaScoring.lede}</p>
        </div>
        <div className={styles.card}>
          <FlipIn>
            <div className={styles.sum} role="img" aria-label="A worked stage: 14.21 seconds on the timer, plus 4 seconds for 4 points down, plus 3 seconds for 1 procedural, is a stage score of 21.21 seconds">
              {sum.map((part, i) => (
                <span key={part.label} className={styles.part} style={partAt(i)}>
                  {i > 0 && <span className={styles.op}>+</span>}
                  <span className={styles.fig}><FlipTiles value={digits(part.value)} at={stepAt(i)} /><span className={styles.cap}>{part.label}</span></span>
                </span>
              ))}
              <span className={styles.part} style={partAt(sum.length)}>
                <span className={styles.op}>=</span>
                <span className={`${styles.fig} ${styles.total}`}><FlipTiles value={digits(total.value)} accent at={stepAt(sum.length)} /><span className={styles.cap}>{total.label}</span></span>
              </span>
            </div>
          </FlipIn>
          <table className={styles.costs}>
            <caption className="sr-only">What each one adds to your time</caption>
            <tbody>
              {costs.map((c, i) => (
                <tr key={c.name}>
                  <th scope="row">{c.name}<span>{c.note}</span></th>
                  <td><span className="sr-only">+{c.cost}</span><FlipTiles value={digits(c.cost)} slots={2} accent={i === 0} /><span className={styles.unit} aria-hidden="true">s</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className={styles.more}>
          <Link href="/tools/idpa-score-calculator">Score a stage in the IDPA calculator</Link>
          <Link href="/guides/idpa-target-dimensions">See the IDPA target zones</Link>
        </p>
      </div>
    </section>
  );
}
