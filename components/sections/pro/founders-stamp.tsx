import { useId } from "react";

/** The Founders Lifetime mark: a rubber stamp in orange ink, the ring text
    around the app's target, roughed up so it reads as pressed on paper. */
export function FoundersStamp({ className }: { className?: string }) {
  // The page can show two stamps (banner and plan card), so ids stay unique.
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  return (
    <svg className={className} viewBox="0 0 120 120" aria-hidden="true">
      <defs>
        <filter id={`${id}-ink`} x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence type="fractalNoise" baseFrequency="1.4" numOctaves="1" seed="7" result="noise" />
          <feColorMatrix in="noise" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -1.1 1.55" result="holes" />
          <feComposite in="SourceGraphic" in2="holes" operator="in" result="inked" />
          <feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves="1" seed="3" result="warp" />
          <feDisplacementMap in="inked" in2="warp" scale="2.2" />
        </filter>
        <path id={`${id}-ring`} d="M60 60 m-41 0 a41 41 0 1 1 82 0 a41 41 0 1 1 -82 0" />
      </defs>
      <g filter={`url(#${id}-ink)`} fill="none" stroke="currentColor">
        <circle cx="60" cy="60" r="56" strokeWidth="3.5" />
        <circle cx="60" cy="60" r="50" strokeWidth="1.2" />
        <circle cx="60" cy="60" r="30" strokeWidth="1.2" />
        <circle cx="60" cy="60" r="17" strokeWidth="3" />
        <path d="M60 36v14M60 70v14M36 60h14M70 60h14" strokeWidth="3" strokeLinecap="round" />
        <circle cx="60" cy="60" r="2.6" fill="currentColor" stroke="none" />
        <text fill="currentColor" stroke="none" fontSize="10.5" fontWeight="800" letterSpacing="2.4">
          <textPath href={`#${id}-ring`} startOffset="0">FOUNDERS · LIFETIME · PAY ONCE ·</textPath>
        </text>
      </g>
    </svg>
  );
}
