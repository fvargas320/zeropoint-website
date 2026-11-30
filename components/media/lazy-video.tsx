"use client";

import type { StaticImageData } from "next/image";
import { useEffect, useRef, useState } from "react";
import { LazyImage } from "./lazy-image";
import styles from "./lazy-video.module.css";

export type VideoSource = { src: string; type: "video/webm" | "video/mp4" };

type Props = {
  sources: VideoSource[];
  /** The film's first frame, shown until it starts. */
  startPoster: StaticImageData;
  /** The film's last frame: what reduced-motion visitors see instead. */
  endPoster: StaticImageData;
  /** Describes the film for screen readers; the video itself is silent. */
  label: string;
  sizes: string;
  className?: string;
  /** A play/pause button over the film; it also lets reduced-motion visitors play it. */
  controls?: boolean;
};

type Status = "idle" | "playing" | "paused" | "ended";

/**
 * A short silent film that plays once, on cue: it downloads as the section
 * approaches, starts from its first frame only when most of it is on screen,
 * and stops on its last frame. Reduced-motion visitors get the last frame
 * (and, with `controls`, a button to play it themselves).
 */
export function LazyVideo({ sources, startPoster, endPoster, label, sizes, className, controls = false }: Props) {
  const box = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [still, setStill] = useState(false);
  const [near, setNear] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [status, setStatus] = useState<Status>("idle");
  const [wantPlay, setWantPlay] = useState(false);
  // Set when a reduced-motion visitor presses play, so the still is not put back.
  const userStarted = useRef(false);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      if (!userStarted.current) setStill(true);
      return;
    }
    const approach = new IntersectionObserver(([e]) => e.isIntersecting && setNear(true), { rootMargin: "600px 0px" });
    let played = false;
    const cue = new IntersectionObserver(
      ([e]) => {
        const v = video.current;
        if (!e.isIntersecting || played || !v) return;
        played = true;
        v.currentTime = 0;
        v.play().catch(() => (played = false));
      },
      { threshold: 0.6 },
    );
    approach.observe(el);
    cue.observe(el);
    return () => {
      approach.disconnect();
      cue.disconnect();
    };
  }, [near]);

  // A reduced-motion visitor pressed play: start once the video is mounted.
  useEffect(() => {
    if (wantPlay && video.current) {
      setWantPlay(false);
      video.current.play().catch(() => {});
    }
  }, [wantPlay, near, still]);

  const toggle = () => {
    const v = video.current;
    if (!v) {
      userStarted.current = true;
      setStill(false);
      setNear(true);
      setWantPlay(true);
      return;
    }
    if (status === "playing") v.pause();
    else {
      if (status === "ended") v.currentTime = 0;
      v.play().catch(() => {});
    }
  };

  const action = status === "playing" ? "Pause" : status === "ended" ? "Replay" : "Play";

  return (
    <div
      ref={box}
      className={[styles.box, className].filter(Boolean).join(" ")}
      role={controls ? undefined : "img"}
      aria-label={controls ? undefined : label}
    >
      <LazyImage src={still ? endPoster : startPoster} alt="" sizes={sizes} frameClassName={styles.poster} className={styles.fill} />
      {near && !still && (
        <video
          ref={video}
          className={styles.fill}
          data-playing={playing || undefined}
          muted
          playsInline
          preload="auto"
          aria-hidden={controls ? undefined : true}
          aria-label={controls ? label : undefined}
          onPlaying={() => {
            setPlaying(true);
            setStatus("playing");
          }}
          onPause={(e) => !e.currentTarget.ended && setStatus("paused")}
          onEnded={() => setStatus("ended")}
        >
          {sources.map((s) => <source key={s.src} src={s.src} type={s.type} />)}
        </video>
      )}
      {controls && (
        <button type="button" className={styles.control} onClick={toggle} aria-label={`${action} video`} title={`${action} video`}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            {action === "Pause" ? (
              <path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" fill="currentColor" />
            ) : action === "Replay" ? (
              <path d="M12 5a7 7 0 1 1-6.6 4.7M5 4v5h5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
            ) : (
              <path d="M8.5 5.5v13l10-6.5z" fill="currentColor" strokeLinejoin="round" />
            )}
          </svg>
        </button>
      )}
    </div>
  );
}
