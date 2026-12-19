"use client";

import { useState, type Ref } from "react";
import { capture } from "@/lib/analytics";
import { voteCopy } from "@/content/vote";
import styles from "./vote.module.css";

/** After the main vote: offer the last four questions. After those: ask for another voter. */
export function VoteEnd({ finished, tooSoon, onMore, headingRef }: { finished: boolean; tooSoon: () => boolean; onMore: () => void; headingRef: Ref<HTMLHeadingElement> }) {
  const [copied, setCopied] = useState(false);
  const share = async () => {
    if (tooSoon()) return;
    capture("listing_vote_share", { after: finished ? "all" : "main" });
    try {
      if (navigator.share) return await navigator.share({ url: voteCopy.shareUrl });
      await navigator.clipboard.writeText(voteCopy.shareUrl);
      setCopied(true);
    } catch {
      // Closed the share sheet, or the browser blocked copying.
    }
  };
  const shareLabel = copied ? voteCopy.copied : voteCopy.share;
  return (
    <section className={styles.end}>
      <h1 ref={headingRef} tabIndex={-1} className={styles.ask}>{finished ? voteCopy.doneTitle : voteCopy.halfTitle}</h1>
      <p>{finished ? voteCopy.doneBody : voteCopy.halfBody}</p>
      {!finished && <button type="button" className={styles.main} onClick={() => tooSoon() || onMore()}>{voteCopy.more}</button>}
      <button type="button" className={finished ? styles.main : styles.second} onClick={share} aria-live="polite">{shareLabel}</button>
      <a href="/privacy" className={styles.privacy}>{voteCopy.privacy}</a>
    </section>
  );
}
