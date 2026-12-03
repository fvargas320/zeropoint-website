"use client";

import { useEffect, useState } from "react";
import styles from "./desktop-qr-dock.module.css";

/**
 * The desktop twin of StickyStoreBar: once the hero's store buttons (and the
 * QR beside them) scroll away, a small QR card waits in the bottom-right
 * corner so a visitor at a desk can still get the app on their phone.
 * Hidden on phones, on narrow screens and once the closing QR is on screen.
 * `children` is the server-rendered <QrInstall />.
 */
export function DesktopQrDock({ watchId, hideNearId, children }: { watchId: string; hideNearId?: string; children: React.ReactNode }) {
  const [past, setPast] = useState(false);
  const [near, setNear] = useState(false);
  const [closed, setClosed] = useState(false);

  useEffect(() => {
    const el = document.getElementById(watchId);
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setPast(!e.isIntersecting && e.boundingClientRect.top < 0));
    io.observe(el);
    const end = hideNearId ? document.getElementById(hideNearId) : null;
    const io2 = end ? new IntersectionObserver(([e]) => setNear(e.isIntersecting)) : null;
    if (end && io2) io2.observe(end);
    return () => { io.disconnect(); io2?.disconnect(); };
  }, [watchId, hideNearId]);

  const show = past && !near && !closed;
  return (
    <aside className={styles.dock} data-show={show || undefined} aria-label="Get the app on your phone" aria-hidden={!show}>
      {children}
      <button type="button" className={styles.close} onClick={() => setClosed(true)} aria-label="Hide the QR code" tabIndex={show ? 0 : -1}>
        <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>
      </button>
    </aside>
  );
}
