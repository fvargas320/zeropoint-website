"use client";

import { useEffect, useState } from "react";
import { capture } from "@/lib/analytics";
import styles from "./after-download.module.css";

/**
 * What comes after a printable: once someone downloads a PDF, a card slides
 * up with the next step, the app. It covers no controls, waits a moment so
 * the download is seen first, and stays closed once closed.
 * `children` are the server-rendered store button (phones) and QR (computers).
 */
export function AfterDownload({ children }: { children: React.ReactNode }) {
  const [show, setShow] = useState(false);
  const [closed, setClosed] = useState(false);

  useEffect(() => {
    if (closed) return;
    let timer = 0;
    const onClick = (e: MouseEvent) => {
      if (!(e.target as Element | null)?.closest('a[href^="/printables/"]')) return;
      clearTimeout(timer);
      timer = window.setTimeout(() => setShow(true), 700);
    };
    document.addEventListener("click", onClick);
    return () => { clearTimeout(timer); document.removeEventListener("click", onClick); };
  }, [closed]);

  useEffect(() => { if (show) capture("section_view", { section: "after_download" }); }, [show]);

  return (
    <aside className={styles.card} data-show={show || undefined} aria-label="Get the app" aria-live="polite" inert={!show}>
      {show && (
        <>
          <p className={styles.title}>Shot it? Save it.</p>
          <p className={styles.line}>Keep a photo of every target in ZeroPoint, with rounds and cost. Free.</p>
        </>
      )}
      {children}
      <button type="button" className={styles.close} onClick={() => { setShow(false); setClosed(true); }} aria-label="Close">
        <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>
      </button>
    </aside>
  );
}
