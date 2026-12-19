"use client";

import { useEffect, useRef, useState } from "react";
import { capture } from "@/lib/analytics";
import { draw, steps, type Answers, type Draw } from "@/lib/vote-plan";
import { voteCopy } from "@/content/vote";
import { VoteEnd } from "./vote-end";
import { VoteOptions } from "./vote-options";
import styles from "./vote.module.css";

type Run = { draw: Draw; answers: Answers; at: number; keepGoing: boolean };
/** Raise the number when questions or options change, so an old saved run starts over. */
const KEY = "zp-vote-1";
/** A double tap must not answer the next question too. */
const TAP_GAP_MS = 400;

function savedRun(): Run {
  try {
    const saved = sessionStorage.getItem(KEY);
    if (saved) {
      const run = JSON.parse(saved) as Run;
      steps(run.draw, run.answers); // throws when the saved run is broken
      return run;
    }
  } catch {}
  return { draw: draw(), answers: {}, at: 0, keepGoing: false };
}

/**
 * The vote: one question per screen, one tap each. Every tap is sent as
 * `listing_vote` right away, so a half-finished vote still counts. Going back
 * and changing an answer sends it again; the results keep the last one.
 */
export function Vote() {
  const [run, setRun] = useState<Run | null>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);
  const lastTap = useRef(-TAP_GAP_MS);

  useEffect(() => setRun(savedRun()), []);
  useEffect(() => {
    if (!run) return;
    try {
      sessionStorage.setItem(KEY, JSON.stringify(run));
    } catch {}
  }, [run]);

  const plan = run && steps(run.draw, run.answers);
  const all = plan ? [...plan.main, ...(run.keepGoing ? plan.more : [])] : [];
  const at = run?.at ?? 0;
  const step = all[at];
  const next = all[at + 1];

  // A new question starts at the top, with its heading read out.
  useEffect(() => {
    if (!moved.current) return;
    window.scrollTo(0, 0);
    heading.current?.focus({ preventScroll: true });
  }, [at, run?.keepGoing]);

  // Fetch the next question's pictures while this one is being answered.
  useEffect(() => {
    next?.options.forEach((o) => {
      if (o.img) new window.Image().src = o.img.src;
    });
  }, [next]);

  if (!run || !plan) return <div className={styles.wait} aria-hidden />;

  const go = (change: Partial<Run>) => {
    lastTap.current = performance.now();
    moved.current = true;
    setRun({ ...run, ...change });
  };

  const tooSoon = () => performance.now() - lastTap.current < TAP_GAP_MS;

  const choose = (pick: string) => {
    if (!step || tooSoon()) return;
    const answers = { ...run.answers, [step.id]: pick };
    capture("listing_vote", {
      q: step.id,
      pick,
      shown: step.options.map((o) => o.id).join(","),
      slot: step.options.findIndex((o) => o.id === pick) + 1,
      picture: step.picture?.id,
      who: answers.who,
    });
    const after = steps(run.draw, answers);
    const total = after.main.length + (run.keepGoing ? after.more.length : 0);
    if (at + 1 === total) capture("listing_vote_done", { part: run.keepGoing ? "all" : "main", who: answers.who });
    go({ answers, at: at + 1 });
  };

  if (!step) return <VoteEnd headingRef={heading} finished={run.keepGoing} tooSoon={tooSoon} onMore={() => go({ keepGoing: true })} />;

  return (
    <section className={styles.step} aria-labelledby="vote-ask">
      <div className={styles.bar}>
        {at > 0 ? <button type="button" className={styles.back} onClick={() => go({ at: at - 1 })}>{voteCopy.back}</button> : <p className={styles.intro}>{voteCopy.intro}</p>}
        <p className={styles.count}>{at + 1} of {all.length}</p>
      </div>
      <h1 id="vote-ask" ref={heading} tabIndex={-1} className={styles.ask}>{step.ask}</h1>
      <VoteOptions key={step.id} step={step} picked={run.answers[step.id]} onPick={choose} />
    </section>
  );
}
