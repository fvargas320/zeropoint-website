"use client";

import { LazyImage } from "@/components/media/lazy-image";
import type { Step } from "@/lib/vote-plan";
import styles from "./vote.module.css";

const SIZES = { tiles: "180px", icons: "160px", wide: "520px", list: "0px" };

/** One question's choices: pictures in a grid or a column, or lines of text. One tap answers. */
export function VoteOptions({ step, picked, onPick }: { step: Step; picked?: string; onPick: (id: string) => void }) {
  return (
    <>
      {step.picture?.img && (
        <LazyImage src={step.picture.img} alt="A screenshot of the app from the App Store" unoptimized priority sizes="130px" frameClassName={styles.picture} />
      )}
      <div className={styles[step.show]} data-few={step.options.length < 4 || undefined}>
        {step.options.map((o, i) => (
          <button key={o.id} type="button" className={o.img ? styles.tile : styles.line} data-picked={picked === o.id || undefined} aria-pressed={picked === o.id} onClick={() => onPick(o.id)}>
            {o.img ? <LazyImage src={o.img} alt={`Option ${i + 1} of ${step.options.length}`} unoptimized priority sizes={SIZES[step.show]} bare={step.id === "set"} /> : o.text}
          </button>
        ))}
      </div>
    </>
  );
}
