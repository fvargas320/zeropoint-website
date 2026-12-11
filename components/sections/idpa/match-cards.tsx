import { idpaMatchCard as m, type IdpaShooter } from "@/content/idpa";
import styles from "./match-cards.module.css";

// Three code-drawn cards from the app's IDPA match page, with the demo match's
// figures. Drawn in HTML rather than cut from captures, so nothing is rotated,
// clipped or blurred, and every number comes from one place and adds up.

const s1 = (n: number) => n.toFixed(1);
const s2 = (n: number) => n.toFixed(2);
const yourFinal = m.final(m.you);
const winnerFinal = m.final(m.winner);
const gap = yourFinal - winnerFinal;

type CardProps = { className?: string; style?: React.CSSProperties };

function Row({ s }: { s: IdpaShooter }) {
  return (
    <li className={styles.row} data-you={s.you || undefined}>
      <span className={styles.place}>{s.place}</span>
      <span className={styles.who}><b>{s.name}</b><span>{s.cls} · {m.division}</span></span>
      <b className={styles.time}>{s2(m.final(s))}</b>
      <span className={styles.detail}>
        {s.you ? <mark>{s.down} points down</mark> : <span>{s.down} points down</span>}
        <span aria-hidden="true"> · </span>
        {s.pen ? `${s.pen} s penalties` : "no penalties"}
      </span>
    </li>
  );
}

/** Your place: your row pinned over the winner's, as the app's full results show it. */
export function PlaceCard({ className, style }: CardProps) {
  const { you } = m;
  return (
    <figure className={[styles.card, className].filter(Boolean).join(" ")} style={style}>
      <figcaption className={styles.head}>
        <span className={styles.label}>Full results · {m.divisionName}</span>
        <b className={styles.stat}>{you.place}th<small> of {m.entrants}</small></b>
      </figcaption>
      <ol className={styles.rows}>
        <Row s={you} />
        <Row s={m.winner} />
      </ol>
      <p className={styles.sum}>
        <span>Raw time + points down + penalties</span>
        <b>{s2(you.raw)} + {you.down} + {you.pen} = {s2(yourFinal)} s</b>
      </p>
    </figure>
  );
}

/** Where the time went: the stage that cost most on top, in orange. */
export function CostCard({ className, style }: CardProps) {
  const top = m.stages[0];
  const max = top.cost;
  return (
    <figure className={[styles.card, className].filter(Boolean).join(" ")} style={style}>
      <figcaption className={styles.head}>
        <span className={styles.label}>Where the time went</span>
        <b className={styles.stat} data-accent>+{s1(top.cost)} s<small> on {top.name}</small></b>
      </figcaption>
      <ul className={styles.bars}>
        {m.stages.map((st, i) => (
          <li key={st.name} data-top={i === 0 || undefined}>
            <span>{st.name}</span>
            <i style={{ "--w": `${(st.cost / max) * 100}%` } as React.CSSProperties} aria-hidden="true" />
            <b>+{s1(st.cost)} s</b>
          </li>
        ))}
      </ul>
    </figure>
  );
}

/** Head to head: your match time against the winner's, the gap in orange. */
export function GapCard({ className, style }: CardProps) {
  const people = [m.you, m.winner];
  return (
    <figure className={[styles.card, className].filter(Boolean).join(" ")} style={style}>
      <figcaption className={styles.head}>
        <span className={styles.label}>Head to head</span>
        <b className={styles.stat}>{s1(gap)} s<small> behind the winner</small></b>
      </figcaption>
      <ul className={styles.versus}>
        {people.map((p) => {
          const t = m.final(p);
          return (
            <li key={p.name} data-you={p.you || undefined}>
              <span className={styles.avatar} aria-hidden="true">{p.initials}</span>
              <span className={styles.who}><b>{p.name}</b><span>{p.place === 1 ? "1st" : `${p.place}th`}</span></span>
              <b className={styles.time}>{s2(t)} s</b>
              <i className={styles.track} aria-hidden="true">
                <i className={styles.fill} style={{ width: `${(Math.min(t, winnerFinal) / yourFinal) * 100}%` }} />
                {p.you && <i className={styles.gap} style={{ left: `${(winnerFinal / yourFinal) * 100}%`, right: 0 }} />}
              </i>
            </li>
          );
        })}
      </ul>
      <p className={styles.sum}>Biggest gap: <b>{m.biggestGap.name}, {s1(m.biggestGap.seconds)} s</b></p>
    </figure>
  );
}
