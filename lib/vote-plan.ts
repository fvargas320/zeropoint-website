// Builds one voter's run through the vote: what they see, in a random order.
import { does, extras, firstLooks, groupAsk, groupLooks, icons, lines, linesAsk, moreLooks, tapAgainAsk, tapAsk, who, type Option, type Question } from "@/content/vote";

/** Everything random about a run, fixed when the page opens and kept for the visit. */
export type Draw = { does: string; doesOrder: string[]; whoOrder: string[]; ownAt: number; looks: string[]; more: string[]; lines: string[]; icons: string[]; extras: string[]; order: Record<string, string[]>; group: string[] };
export type Answers = Record<string, string>;
export type Step = Question & { picture?: Option };

const LINES_AT_ONCE = 6;
const EXTRAS_FOR_ALL = 2;

function shuffle<T>(items: readonly T[]): T[] {
  const out = [...items];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}
const ids = (options: Option[]) => shuffle(options).map((o) => o.id);
/** "Not sure" and "I don't shoot" stay at the end of their lists. */
const lastStaysLast = (options: Option[]) => [...ids(options.slice(0, -1)), options[options.length - 1].id];

export function draw(): Draw {
  return {
    does: shuffle(firstLooks)[0].id,
    doesOrder: lastStaysLast(does.options),
    whoOrder: lastStaysLast(who.options),
    ownAt: Math.floor(Math.random() * (moreLooks.length + 1)),
    looks: ids(firstLooks),
    more: ids(moreLooks),
    lines: ids(lines),
    icons: ids(icons.options),
    extras: shuffle(extras).map((q) => q.id),
    order: Object.fromEntries(extras.map((q) => [q.id, ids(q.options)])),
    group: shuffle(["a", "b", "c"]),
  };
}

const pickFrom = (options: Option[], order: string[]) => order.flatMap((id) => options.find((o) => o.id === id) ?? []);

/** The steps for this draw and the answers so far: `main` for everyone, `more` for those who keep going. */
export function steps(d: Draw, answers: Answers): { main: Step[]; more: Step[] } {
  const own = firstLooks.find((o) => o.id === answers.look);
  const rest = pickFrom(moreLooks, d.more);
  const again = own ? [...rest.slice(0, d.ownAt), own, ...rest.slice(d.ownAt)] : rest;
  const group = groupLooks[answers.who] ?? [];
  const extra = d.extras.map((id) => {
    const q = extras.find((e) => e.id === id)!;
    return { ...q, options: pickFrom(q.options, d.order[id]) };
  });
  const lineSet = (id: string, from: number): Step => ({ id, ask: linesAsk, show: "list", options: pickFrom(lines, d.lines.slice(from, from + LINES_AT_ONCE)) });
  return {
    main: [
      { ...does, options: pickFrom(does.options, d.doesOrder), picture: firstLooks.find((o) => o.id === d.does) },
      { ...who, options: pickFrom(who.options, d.whoOrder) },
      { id: "look", ask: tapAsk, show: "tiles", options: pickFrom(firstLooks, d.looks) },
      { id: "look2", ask: tapAgainAsk, show: "tiles", options: again },
      // Lines come before the group pictures, because some of those carry the same words.
      lineSet("line", 0),
      ...(answers.who === "none" ? [] : [{ id: "group", ask: groupAsk, show: "tiles" as const, options: d.group.flatMap((letter) => group.find((o) => o.id.endsWith(`-${letter}`)) ?? []) }]),
      { ...icons, options: pickFrom(icons.options, d.icons) },
      ...extra.slice(0, EXTRAS_FOR_ALL),
    ],
    more: [lineSet("line2", LINES_AT_ONCE), ...extra.slice(EXTRAS_FOR_ALL)],
  };
}
