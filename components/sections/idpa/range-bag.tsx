import { Phone } from "@/components/media/phone";
import { idpaRangeBag } from "@/content/idpa";
import styles from "./range-bag.module.css";

/** After the match features: the rest of the app (range log, armory, ammo
    and cleaning alerts), a real screen and one line each. */
export function RangeBag() {
  return (
    <section className={styles.section} id="range-log" aria-labelledby="range-log-title">
      <div className="wrap">
        <h2 id="range-log-title">{idpaRangeBag.title}</h2>
        <ul className={styles.grid}>
          {idpaRangeBag.items.map((it) => (
            <li key={it.title} className={styles.item}>
              <Phone screen={it.screen} sizes="(min-width: 900px) 260px, 56vw" className={styles.phone} />
              <h3>{it.title}</h3>
              <p>{it.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
