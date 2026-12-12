"use client";

import { useEffect, useState } from "react";
import { Logo } from "@/components/layout/logo";
import { appStoreLink, site, stores } from "@/content/site";
import { AppleIcon, PlayIcon } from "@/components/ui/store-icons";
import { tagStoreUrl } from "@/lib/analytics";
import styles from "./sticky-store-bar.module.css";

/**
 * On phones, once the element with `watchId` (the hero's store buttons) has
 * scrolled away, pin the visitor's own store to the bottom of the screen.
 * `top` makes it a slim bar with the logo along the top, clear of the content;
 * `login` adds Log in to it.
 * Desktop never shows it.
 */
export function StickyStoreBar({ watchId, campaign, ppid, top = false, login = false }: { watchId: string; campaign?: string; ppid?: string; top?: boolean; login?: boolean }) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const el = document.getElementById(watchId);
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setShow(!e.isIntersecting && e.boundingClientRect.top < 0));
    io.observe(el);
    return () => io.disconnect();
  }, [watchId]);

  // Same campaign on Google Play as on the App Store (see StoreButtons).
  const play = campaign ? tagStoreUrl(stores.playStore, "google_play", { source: "zeropointlog.com", medium: "website", campaign }) : stores.playStore;

  if (top) {
    return (
      <div className={styles.top} data-show={show || undefined} data-placement="sticky">
        <Logo />
        {login && site.appUrl && <a className={styles.login} href={`${site.appUrl}/login`}>Log in</a>}
        <a className={`${styles.pill} ${styles.apple}`} href={appStoreLink(campaign, ppid)} data-store="app_store"><AppleIcon />App Store</a>
        <a className={`${styles.pill} ${styles.play}`} href={play} data-store="google_play"><PlayIcon />Google Play</a>
      </div>
    );
  }

  return (
    <div className={styles.bar} data-show={show || undefined} data-placement="sticky">
      <a className={`${styles.store} ${styles.apple}`} href={appStoreLink(campaign, ppid)} data-store="app_store">
        <AppleIcon />
        <strong>Get it free on the App Store</strong>
      </a>
      <a className={`${styles.store} ${styles.play}`} href={play} data-store="google_play">
        <PlayIcon />
        <strong>Get it free on Google Play</strong>
      </a>
    </div>
  );
}
