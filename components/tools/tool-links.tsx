import { tools } from "@/content/tools";
import styles from "./tool-links.module.css";

/** A quiet strip of the free calculators for one sport, just above the footer. */
export function ToolLinks({ sport, dark = false }: { sport: "idpa" | "uspsa"; dark?: boolean }) {
  const items = tools.filter((t) => t.sport === sport);
  return (
    <nav className={styles.strip} data-dark={dark || undefined} aria-label="Free tools">
      <div className={`wrap ${styles.inner}`}>
        <span>Free {sport.toUpperCase()} tools</span>
        {items.map((t) => <a key={t.slug} href={`/tools/${t.slug}`}>{t.h1}</a>)}
        <a href="/tools">All tools</a>
      </div>
    </nav>
  );
}
