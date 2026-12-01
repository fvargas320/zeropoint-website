"use client";

import { useEffect, useRef, useState } from "react";

type Props = { children: React.ReactNode; className?: string };

/**
 * Flips the FlipTiles inside it in once, the first time it is 60% on screen,
 * like a range scoreboard updating. Each tile's start comes from its own
 * `at` and position (see flip-tiles.module.css). The values are in the HTML
 * from the start, so no JS or reduced motion shows them as they are.
 */
export function FlipIn({ children, className }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        // 60% on screen, or half the screen for a block taller than that.
        const tall = e.rootBounds && e.intersectionRect.height >= e.rootBounds.height * 0.5;
        if (!e.isIntersecting || (e.intersectionRatio < 0.6 && !tall)) return;
        setShown(true);
        io.disconnect();
      },
      { threshold: [0, 0.2, 0.4, 0.6] },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className={className} data-flip="" data-shown={shown || undefined}>
      {children}
    </div>
  );
}
