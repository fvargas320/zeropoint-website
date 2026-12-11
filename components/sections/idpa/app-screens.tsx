import { Phone } from "@/components/media/phone";
import { idpaApp } from "@/content/idpa";
import styles from "./app-screens.module.css";

/** 01, the end of the dark opening: five real screens fanned out like a
    store listing. */
export function AppScreens() {
  return (
    <section className={styles.section} id="app" aria-labelledby="app-title">
      <div className="wrap">
        {/* The hero right above has the stores and the rating: no repeat here. */}
        <h2 id="app-title" className={styles.head}>{idpaApp.title}</h2>
        <ul className={styles.fan}>
          {idpaApp.screens.map((s, i) => (
            <li key={s.screen} data-at={i}>
              <Phone screen={s.screen} sizes="(min-width: 900px) 270px, 62vw" className={styles.phone} />
              <p>{s.caption}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
