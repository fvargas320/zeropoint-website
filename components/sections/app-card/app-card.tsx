import { Phone } from "@/components/media/phone";
import { QrInstall } from "@/components/ui/qr-install";
import { StoreButtons } from "@/components/ui/store-buttons";
import type { ScreenName } from "@/content/images";
import styles from "./app-card.module.css";

export type AppCardContent = {
  /** A real 1.5 app screen doing the same job. */
  screen: ScreenName;
  /** The headline: 10 words at most. */
  title: string;
  /** One short supporting line. */
  line: string;
};

/** The app hand-off on calculators (under the result) and guides (mid-page):
    a real app screen, a short headline and line, the store button on phones
    and a QR code on a desktop. `placement` goes with every store_click;
    `section` is the section_view it reports when it comes into view.
    `campaign`, `medium` and `ppid` (the page's custom product page) go on the
    store links and the QR code, so installs can be traced to the page. */
export function AppCard({ content, placement, section, campaign, medium, ppid }: { content: AppCardContent; placement: string; section: string; campaign: string; medium: string; ppid?: string }) {
  return (
    <aside className={styles.card} data-track-view={section} data-placement={placement} aria-label="ZeroPoint app">
      <Phone screen={content.screen} sizes="(min-width: 600px) 132px, 34vw" className={styles.phone} />
      <div className={styles.copy}>
        <p className={styles.eyebrow}>In the ZeroPoint app</p>
        <p className={styles.title}>{content.title}</p>
        <p className={styles.line}>{content.line}</p>
        <QrInstall campaign={campaign} ppid={ppid} />
      </div>
      <StoreButtons placement={placement} label="free" ownStore className={styles.stores} campaign={campaign} medium={medium} ppid={ppid} />
    </aside>
  );
}
