import { Phone } from "@/components/media/phone";
import { QrInstall } from "@/components/ui/qr-install";
import { StoreButtons } from "@/components/ui/store-buttons";
import type { ScreenName } from "@/content/images";
import styles from "./app-card.module.css";

export type AppCardContent = {
  /** A real 1.5 app screen doing the same job. */
  screen: ScreenName;
  /** One short line: what the app does with this, automatically. */
  line: string;
};

/** The app hand-off on calculators (under the result) and guides (mid-page):
    a real app screen, one line, store buttons on phones and a QR code on a
    desktop. `placement` goes with every store_click; `section` is the
    section_view it reports when it comes into view. */
export function AppCard({ content, placement, section, campaign }: { content: AppCardContent; placement: string; section: string; campaign: string }) {
  return (
    <aside className={styles.card} data-track-view={section} data-placement={placement} aria-label="ZeroPoint app">
      <Phone screen={content.screen} sizes="140px" className={styles.phone} />
      <div className={styles.copy}>
        <p className={styles.eyebrow}>In the ZeroPoint app</p>
        <p className={styles.line}>{content.line}</p>
        <StoreButtons placement={placement} label="free" ownStore className={styles.stores} />
        <QrInstall campaign={campaign} />
      </div>
    </aside>
  );
}
