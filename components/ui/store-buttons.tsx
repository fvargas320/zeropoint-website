import { appStoreLink, stores } from "@/content/site";
import { tagStoreUrl } from "@/lib/analytics";
import { AppleIcon, PlayIcon } from "./store-icons";
import styles from "./store-buttons.module.css";

type Props = {
  /** Where the buttons sit; sent with every store_click event. */
  placement: string;
  layout?: "row" | "stacked";
  /** "free" swaps the small label to "Free on the App Store". */
  label?: "default" | "free";
  className?: string;
  /** The page's campaign, e.g. "idpa" or "guide-practiscore-results": the
      App Store `ct` (with `pt` and `mt`) and the Google Play install referrer.
      Lower case and hyphens. */
  campaign?: string;
  /** The Play referrer's utm_medium with `campaign`: guide, tool or drill;
      landing pages keep "website", as the click handler does. */
  medium?: string;
  /** Show only the visitor's own store on a phone or tablet. Both stay when the device isn't known. */
  ownStore?: boolean;
  /** App Store custom product page id, from content (e.g. idpa.appStorePpid). */
  ppid?: string;
};

/**
 * App Store and Google Play buttons. The visitor's own store leads and gets
 * the fill (html[data-platform], set in layout.tsx before first paint).
 */
export function StoreButtons({ placement, layout = "row", label = "default", className, campaign, medium = "website", ownStore = false, ppid }: Props) {
  const free = label === "free";
  const play = campaign ? tagStoreUrl(stores.playStore, "google_play", { source: "zeropointlog.com", medium, campaign }) : stores.playStore;
  return (
    <div
      className={[styles.stores, layout === "stacked" && styles.stacked, ownStore && styles.own, className].filter(Boolean).join(" ")}
      data-placement={placement}
    >
      <a className={`${styles.store} ${styles.apple}`} href={appStoreLink(campaign, ppid)} data-store="app_store" aria-label="Download ZeroPoint on the App Store">
        <AppleIcon />
        <span><small>{free ? "Free on the" : "Download on the"}</small><strong>App Store</strong></span>
      </a>
      <a className={`${styles.store} ${styles.play}`} href={play} data-store="google_play" aria-label="Get ZeroPoint on Google Play">
        <PlayIcon />
        <span><small>{free ? "Free on" : "Get it on"}</small><strong>Google Play</strong></span>
      </a>
    </div>
  );
}
