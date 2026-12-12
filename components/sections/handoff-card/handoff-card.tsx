import { Phone } from "@/components/media/phone";
import { StoreButtons } from "@/components/ui/store-buttons";
import type { ScreenName } from "@/content/images";
import styles from "./handoff-card.module.css";

export type Handoff = {
  /** The headline before the orange words, with its trailing space. Six words at most with `accent`. */
  title: string;
  /** The last word or two of the headline, in orange. */
  accent: string;
  /** One line under it: eight words at most. */
  line: string;
  /** A real 1.5 app screen, peeking up from the bottom of the card. Pick a
      different one from the page's mid-page app card. */
  screen: ScreenName;
};

/** The "get the app" close at the end of a guide, calculator or drill: a short
    headline, one line, the store button and the matching app screen peeking
    up from the bottom. `campaign`, `medium` and `ppid` go on the store links. */
export function HandoffCard({ content, placement, track, campaign, medium, ppid }: { content: Handoff; placement: string; track: string; campaign: string; medium: string; ppid?: string }) {
  return (
    <section className={styles.card} data-track-view={track} aria-label="Get the app">
      <div className={styles.copy}>
        <p className={styles.title}>{content.title}<span>{content.accent}</span></p>
        <p className={styles.line}>{content.line}</p>
        <StoreButtons placement={placement} label="free" ownStore className={styles.stores} campaign={campaign} medium={medium} ppid={ppid} />
      </div>
      <div className={styles.peek}>
        <Phone screen={content.screen} sizes="(min-width: 700px) 250px, 230px" decorative />
      </div>
    </section>
  );
}
