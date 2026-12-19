import { fscQuestions, fscTest, fscTwins, isTrueFalse, type FscQuestion, type FscTopic } from "@/content/fsc";

// Picks and marks the practice questions. Call from an event handler, never
// while rendering: the order is random.

/** A question as shown: its options in screen order and which one is right. */
export type QuizItem = { question: FscQuestion; options: string[]; right: number };

export function shuffle<T>(list: readonly T[]): T[] {
  const out = [...list];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

export function toItem(question: FscQuestion): QuizItem {
  if (isTrueFalse(question)) return { question, options: ["True", "False"], right: question.right ? 0 : 1 };
  const options = shuffle([question.right, ...question.wrong]);
  return { question, options, right: options.indexOf(question.right) };
}

/** `count` questions spread evenly over the topics, like the real test. */
function spread(pool: FscQuestion[], count: number): FscQuestion[] {
  const byTopic = new Map<FscTopic, FscQuestion[]>();
  for (const q of shuffle(pool)) byTopic.set(q.topic, [...(byTopic.get(q.topic) ?? []), q]);
  const piles = shuffle([...byTopic.values()]);
  const out: FscQuestion[] = [];
  while (out.length < count && piles.some((p) => p.length)) {
    for (const pile of piles) {
      const q = pile.pop();
      if (q && out.length < count) out.push(q);
    }
  }
  return out;
}

/** A full test in the real format: 10 true/false and 20 multiple choice, with
    only one question of each look-alike pair. */
export function fullTest(): QuizItem[] {
  const out = new Set(fscTwins.map((pair) => pair[Math.random() < 0.5 ? 0 : 1]));
  const pool = fscQuestions.filter((q) => !out.has(q.id));
  return shuffle([
    ...spread(pool.filter(isTrueFalse), fscTest.trueFalse),
    ...spread(pool.filter((q) => !isTrueFalse(q)), fscTest.choice),
  ]).map(toItem);
}

export const topicTest = (topic: FscTopic): QuizItem[] => shuffle(fscQuestions.filter((q) => q.topic === topic)).map(toItem);
