import Image from "next/image";
import Link from "next/link";
import appIcon from "@/assets/images/app-icon.webp";
import { idpaSteps, idpaStepsHead } from "@/content/idpa";
import { IdpaFilm } from "./idpa-film";
import { CostCard, PlaceCard } from "./match-cards";
import styles from "./idpa-steps.module.css";

/** 04: posted results to the match page, each step with the piece of the
    app it ends on. */
export function IdpaSteps() {
  const visuals = [
    <PlaceCard key="results" className={styles.piece} />,
    <p key="share" className={styles.share}>
      <span className={styles.file}>Results file</span>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
      <Image src={appIcon} alt="" width={56} height={56} className={styles.icon} />
      <b>ZeroPoint</b>
    </p>,
    <CostCard key="match" className={styles.piece} />,
  ];
  return (
    <section className={styles.section} id="how" aria-labelledby="how-title">
      <div className="wrap">
        <h2 id="how-title">{idpaStepsHead.title}</h2>
        <IdpaFilm />
        <ol className={styles.steps}>
          {idpaSteps.map((s, i) => (
            <li key={s.title} className={styles.step}>
              <span className={styles.n} aria-hidden="true">{i + 1}</span>
              <h3>{s.title}</h3>
              <p>{s.body}</p>
              <div className={styles.visual}>{visuals[i]}</div>
            </li>
          ))}
        </ol>
        <p className={styles.more}>Can’t find the results? <Link href="/guides/practiscore-results">Where PractiScore posts them</Link></p>
        <p className={styles.more}><Link href="/tools/idpa-score-calculator">How IDPA scoring works</Link> · <Link href="/tools/idpa-classifier-calculator">5x5 classifier times</Link></p>
      </div>
    </section>
  );
}
