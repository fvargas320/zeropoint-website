import Image from "next/image";
import { targetImages } from "@/content/target-images";
import type { GalleryTarget } from "@/content/targets";
import styles from "./target-gallery.module.css";

/** Printable targets as picture cards: tap the picture, get the PDF. A target
    with its own page also links to it. */
export function TargetGallery({ items }: { items: GalleryTarget[] }) {
  return (
    <ul className={styles.grid}>
      {items.map((t) => (
        <li key={t.slug} className={styles.item}>
          <a className={styles.card} href={t.file} download aria-label={`Download the ${t.name} target, PDF`}>
            <Image src={targetImages[t.slug]} alt={`Printable target: ${t.alt}`} sizes="(min-width: 960px) 220px, (min-width: 640px) 30vw, 45vw" />
            <span className={styles.name}>{t.name}</span>
            <span className={styles.note}>{t.note}</span>
            <span className={styles.get} aria-hidden="true">
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M12 4v11m0 0-4.5-4.5M12 15l4.5-4.5M5 19h14" /></svg>
              PDF
            </span>
          </a>
          {t.guide && <a className={styles.about} href={t.guide}>About this target</a>}
        </li>
      ))}
    </ul>
  );
}
