import { Phone } from "@/components/media/phone";
import { CountUp } from "@/components/motion/count-up";
import { FlipIn } from "@/components/motion/flip-in";
import { FlipTiles } from "@/components/ui/flip-tiles";
import { OpenInApp } from "@/components/ui/open-in-app";
import { QrInstall } from "@/components/ui/qr-install";
import { StoreButtons } from "@/components/ui/store-buttons";
import { TargetDisc } from "@/components/ui/target-disc";
import { idpa, idpaHero } from "@/content/idpa";
import { AppIdentity } from "./app-identity";
import styles from "./idpa-hero.module.css";

/** The dark opening: the app (icon, rating, a big phone with the match time
    over its screen), then what the app does, a row per feature with the demo
    match's figure on flip tiles. Phones show only the first part, with the
    top of the real match screen under the store button. */
export async function IdpaHero() {
  const { timer, boardTitle, board } = idpaHero;
  // Every row gets as many tiles as the longest figure, so none starts on a blank.
  const slots = Math.max(...board.map((r) => r.value.length));
  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <div className="wrap">
        <div className={styles.top}>
          <div>
            <AppIdentity className={styles.id} />
            <h1 id="hero-title">{idpa.h1}</h1>
            <p className={`lede ${styles.lede}`}>{idpa.lede}</p>
            <div id="idpa-stores">
              <StoreButtons placement="idpa-hero" campaign={idpa.campaign} className={styles.stores} ownStore />
            </div>
            <OpenInApp href={idpa.deepLink} />
            {/* Most visitors from the idpa.com tile are at a desk: the QR sits beside the store buttons. */}
            <QrInstall campaign={idpa.campaign} />
          </div>
          <div className={styles.art} aria-hidden="true">
            <TargetDisc className={styles.disc} />
            <Phone screen="idpaMatch" sizes="(min-width: 900px) 340px, min(70vw, 300px)" priority className={styles.phone} />
            <div className={styles.timer}>
              <p className={styles.bar}><span>{timer.label}</span><b>{timer.match}</b></p>
              <p className={styles.lcd}><CountUp value={Number(timer.value)} decimals={2} durationMs={900} delayMs={300} /></p>
            </div>
          </div>
        </div>
        <h2 id="does-title" className={styles.boardTitle}>{boardTitle}</h2>
        <FlipIn>
          <ul className={styles.board} aria-labelledby="does-title">
            {board.map((r, i) => (
              <li key={r.label}>
                <p className={styles.k}>{r.label}<small>{r.note}</small></p>
                <span className="sr-only">{r.value}</span>
                <FlipTiles value={r.value} slots={slots} accent={r.accent} at={200 + i * 250} />
              </li>
            ))}
          </ul>
        </FlipIn>
      </div>
    </section>
  );
}
