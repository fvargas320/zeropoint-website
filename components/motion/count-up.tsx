"use client";

import { useEffect, useRef, useState } from "react";

type Props = { value: number; decimals?: number; suffix?: string; durationMs?: number; delayMs?: number };

const format = (n: number, decimals: number) => {
  const text = Math.abs(n).toFixed(decimals);
  return n < 0 ? `−${text}` : text;
};

/**
 * Counts from zero to `value` the first time it scrolls into view. The final
 * number is in the HTML from the start (no JS or reduced motion: no count).
 */
export function CountUp({ value, decimals = 0, suffix = "", durationMs = 1400, delayMs = 0 }: Props) {
  const ref = useRef<HTMLSpanElement>(null);
  const [shown, setShown] = useState(value);
  // "wait" until the effect knows whether to count, so a page can hide the
  // server-rendered final number instead of flashing it before the count.
  const [phase, setPhase] = useState<"wait" | "count" | "still">("wait");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setPhase("still");
      return;
    }
    let frame = 0;
    setShown(0);
    setPhase("count");
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        const start = performance.now() + delayMs;
        const tick = (now: number) => {
          const t = Math.max(0, Math.min(1, (now - start) / durationMs));
          setShown(value * (1 - Math.pow(1 - t, 3)));
          if (t < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value, durationMs, delayMs]);

  return (
    <span ref={ref} data-count={phase} style={{ fontVariantNumeric: "tabular-nums" }}>
      {format(shown, decimals)}
      {suffix}
    </span>
  );
}
