"use client";

import { useEffect, useRef, useState } from "react";
import { fscGuideUrl, fscQuestions, fscTest, fscTopics, type FscTopic } from "@/content/fsc";
import { capture } from "@/lib/analytics";
import { fullTest, shuffle, toItem, topicTest, type QuizItem } from "@/lib/fsc-quiz";
import styles from "./fsc-quiz.module.css";

const QUIZ = "fsc-practice-test";
type Mode = "full" | "topic" | "missed";
type Run = { mode: Mode; topic?: FscTopic; items: QuizItem[]; answers: number[] };

const topicKeys = Object.keys(fscTopics) as FscTopic[];
const topicCount = (t: FscTopic) => fscQuestions.filter((q) => q.topic === t).length;

/** The FSC practice test: start, one question at a time with its explanation,
    then the score. `appCard` is the app hand-off, shown with the result. */
export function FscQuiz({ appCard }: { appCard: React.ReactNode }) {
  const [run, setRun] = useState<Run | null>(null);
  const [at, setAt] = useState(0);
  const card = useRef<HTMLDivElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const answer = useRef<HTMLDivElement>(null);
  const next = useRef<HTMLButtonElement>(null);
  const used = useRef(false);

  const done = run !== null && at >= run.items.length;
  const item = run && !done ? run.items[at] : null;
  const picked = run && !done ? run.answers[at] : undefined;
  const right = run ? run.answers.filter((a, i) => a === run.items[i].right).length : 0;

  // Each new view starts at the top of the card, with its heading focused.
  useEffect(() => {
    if (!run) return;
    heading.current?.focus({ preventScroll: true });
    const box = card.current?.getBoundingClientRect();
    if (box && (box.top < 72 || box.bottom > window.innerHeight)) card.current?.scrollIntoView({ block: "start" });
  }, [run?.items, at]); // eslint-disable-line react-hooks/exhaustive-deps

  // After an answer, show the explanation and put Next under the thumb.
  useEffect(() => {
    if (picked === undefined) return;
    next.current?.focus({ preventScroll: true });
    answer.current?.scrollIntoView({ block: "nearest" });
  }, [picked]);

  function start(mode: Mode, items: QuizItem[], topic?: FscTopic) {
    if (!used.current) capture("tool_used", { tool: QUIZ });
    used.current = true;
    capture("quiz_start", { quiz: QUIZ, mode, topic });
    setRun({ mode, topic, items, answers: [] });
    setAt(0);
  }

  function pick(option: number) {
    if (!run || picked !== undefined) return;
    setRun({ ...run, answers: [...run.answers, option] });
  }

  function advance() {
    if (!run) return;
    if (at + 1 === run.items.length) {
      capture("quiz_finish", { quiz: QUIZ, mode: run.mode, topic: run.topic, right, total: run.items.length, ...(run.mode === "full" ? { passed: right >= fscTest.pass } : {}) });
    }
    setAt(at + 1);
  }

  const passed = run?.mode === "full" && right >= fscTest.pass;
  const missed = run ? run.items.filter((it, i) => run.answers[i] !== undefined && run.answers[i] !== it.right) : [];

  return (
    <div className={styles.quiz}>
      <div ref={card} className={styles.card}>
        {!run && (
          <>
            <div className={styles.main}>
              <h2 className={styles.question}>Ready to try it?</h2>
              <p className={styles.note}>You see the answer, and why, after each question.</p>
              <button type="button" className={styles.primary} onClick={() => start("full", fullTest())}>Start the test</button>
              <div className={styles.topics} role="group" aria-labelledby="fsc-topics">
                <p id="fsc-topics">Or practice one topic</p>
                {topicKeys.map((t) => (
                  <button key={t} type="button" onClick={() => start("topic", topicTest(t), t)}>{fscTopics[t]} <span>{topicCount(t)}</span></button>
                ))}
              </div>
            </div>
            <div className={styles.panel}>
              <p>To pass</p>
              <span className={styles.figure}>{fscTest.pass} <small>of {fscTest.total}</small></span>
              <p>{fscTest.trueFalse} true or false, {fscTest.choice} multiple choice, like the real test.</p>
            </div>
          </>
        )}

        {run && item && (
          <>
            <div className={styles.main}>
              <p className={styles.topic}>{fscTopics[item.question.topic]}</p>
              <h2 ref={heading} tabIndex={-1} className={styles.question}>{item.question.q}</h2>
              <ul className={styles.options}>
                {item.options.map((o, i) => {
                  const state = picked === undefined ? undefined : i === item.right ? "right" : i === picked ? "wrong" : "rest";
                  return (
                    <li key={o}>
                      <button type="button" data-state={state} aria-disabled={picked !== undefined || undefined} onClick={() => pick(i)}>
                        <span>{o}</span>
                        {state === "right" && <Mark path="M5 12.5l4.5 4.5L19 7.5" label="Right answer" />}
                        {state === "wrong" && <Mark path="M7 7l10 10M17 7L7 17" label="Your answer" />}
                      </button>
                    </li>
                  );
                })}
              </ul>
              <div ref={answer} className={styles.answer} aria-live="polite">
                {picked !== undefined && (
                  <>
                    <p id="fsc-why"><b>{picked === item.right ? "Right." : "Not quite."}</b> {item.question.why} <span>Study guide, page {item.question.page}.</span></p>
                    <button ref={next} type="button" className={styles.primary} aria-describedby="fsc-why" onClick={advance}>
                      {at + 1 === run.items.length ? "See your score" : "Next question"}
                    </button>
                  </>
                )}
              </div>
            </div>
            <div className={styles.panel} data-live="">
              <p>Question {at + 1} of {run.items.length}</p>
              <span className={styles.bar} aria-hidden="true"><i style={{ width: `${(run.answers.length / run.items.length) * 100}%` }} /></span>
              <p>{right} right{run.mode === "full" ? `, ${fscTest.pass} to pass` : ""}</p>
            </div>
          </>
        )}

        {run && done && (
          <>
            <div className={styles.main}>
              <h2 ref={heading} tabIndex={-1} className={styles.question}>
                {run.mode === "full" ? (passed ? "You passed the practice test." : `Not yet. You need ${fscTest.pass} to pass.`) : right === run.items.length ? "All of them right." : "Good practice."}
              </h2>
              {passed ? <NextSteps /> : missed.length > 0 && <p className={styles.note}>Go over the ones you missed, then take a fresh test.</p>}
              <div className={styles.actions}>
                {missed.length > 0 && !passed
                  ? <button type="button" className={styles.primary} onClick={() => start("missed", shuffle(missed).map((m) => toItem(m.question)))}>Practice the {missed.length} you missed</button>
                  : !passed && <button type="button" className={styles.primary} onClick={() => start("full", fullTest())}>Take the full test</button>}
                {(missed.length > 0 || passed) && <button type="button" className={styles.text} onClick={() => start("full", fullTest())}>New test</button>}
                <button type="button" className={styles.text} onClick={() => { setRun(null); setAt(0); }}>Pick a topic</button>
              </div>
            </div>
            <div className={styles.panel}>
              <p>Your score</p>
              <span className={styles.figure}>{right} <small>of {run.items.length}</small></span>
              <ul className={styles.scores}>
                {topicKeys.map((t) => {
                  const of = run.items.filter((it) => it.question.topic === t).length;
                  const got = run.items.filter((it, i) => it.question.topic === t && run.answers[i] === it.right).length;
                  return of > 0 && <li key={t}><span>{fscTopics[t]}</span><b>{got}/{of}</b></li>;
                })}
              </ul>
            </div>
          </>
        )}
      </div>

      {/* Always in the page, so its view is counted when the result shows it. */}
      <div hidden={!done} className={styles.after}>{appCard}</div>

      {run && done && missed.length > 0 && (
        <details className={styles.missed} open={!passed}>
          <summary>What you missed ({missed.length})</summary>
          <ul>
            {missed.map((m) => (
              <li key={m.question.id}>
                <p>{m.question.q}</p>
                <p><b>{m.options[m.right]}.</b> {m.question.why} <a href={`${fscGuideUrl}#page=${Number(m.question.page) + 3}`}>Page {m.question.page}</a></p>
              </li>
            ))}
          </ul>
        </details>
      )}
    </div>
  );
}

/** What comes after a pass: the real test, the gun, the first range trip. */
function NextSteps() {
  return (
    <ol className={styles.steps}>
      <li><b>Take the real test.</b> Go to a gun shop with a DOJ Certified Instructor. Bring $25 and your California license or ID.</li>
      <li><b>Buy your gun.</b> There's a 10-day wait at the dealer.</li>
      <li><b>Pack for your first range trip.</b> Ear and eye protection, the right caliber, the owner's manual, and your gun unloaded in a locked case.</li>
    </ol>
  );
}

function Mark({ path, label }: { path: string; label: string }) {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" role="img" aria-label={label} fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
      <path d={path} />
    </svg>
  );
}
