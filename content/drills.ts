import type { Guide } from "./guides";

// The drills: answer-first pages for the standard pistol drills. Every
// round count, distance and par comes from the drill's originator or a
// reputable source, listed in docs/seo/fact-sources.md ("Drills"). Numbers
// we couldn't confirm are left out, not guessed. The app hand-off names only
// what ZeroPoint 1.5 ships: these drills built in, with personal bests.
// Never mention a shot timer in the app: it isn't released.

const CHECKED = "December 10, 2026";
const D = "2026-12-10";

export const drillsHub: Guide = {
  slug: "",
  section: "drills",
  art: "drills-hub",
  title: "Pistol drills: standards, par times, printables",
  description: "The standard pistol drills in one table: rounds, distance, target and par time for the 5x5, Bill Drill, Blake, El Presidente, Dot Torture and Mozambique.",
  eyebrow: "Drills",
  h1: "Pistol drills with standards and par times",
  crumb: "Pistol drills",
  answer: "A pistol drill is a short string of fire with a fixed round count, distance and target, usually against a par time, so you can measure progress run to run. The classics: the 5x5 (5 shots in a 5\" circle at 5 yards in 5 seconds), the Bill Drill (6 shots at 7 yards, about 2 seconds is the common goal) and El Presidente (12 shots on 3 targets at 10 yards in 10 seconds).",
  rules: `each drill's originator and published standards, checked ${CHECKED}`,
  about: "Pistol shooting drills",
  card: "Every standard drill in one table, with rounds, distance and par.",
  published: D,
  updated: D,
  download: { href: "/printables/dot-torture-target.pdf", label: "Free Dot Torture target" },
  handoff: "ZeroPoint has the 5x5, Bill Drill, El Presidente, Dot Torture and the Mozambique built in. Log a run and your personal best updates itself.",
  productPage: "competition",
  faq: [
    { q: "What are the best pistol drills for beginners?", a: "Start with the 5x5 (5 shots, 5\" circle, 5 yards, 5 seconds) and Dot Torture (50 rounds on 2\" dots at 3 yards, no time limit). Both reward clean hits over speed." },
    { q: "What is a par time?", a: "The time limit, or goal, for a drill. A run counts as clean only if every hit is in the zone and it's at or under par." },
    { q: "How often should I shoot the same drill?", a: "Often enough to compare: same distance, same target, same start position. Changing any of them makes the times hard to compare." },
    { q: "Do I need a shot timer?", a: "For timed drills, yes: a timer or a friend with one. Dot Torture and other no-time drills only need the target." },
    { q: "What is the hardest standard drill?", a: "Clean El Presidente under 10 seconds is a classic benchmark: a turn, a draw, a reload and 12 A-zone hits on three targets." },
  ],
};

export const billDrill: Guide = {
  slug: "bill-drill",
  section: "drills",
  title: "Bill Drill: setup, par time and how to run it",
  description: "The Bill Drill is 6 shots from the holster at one target at 7 yards, all in the A zone. About 2 seconds is the common goal. Setup, scoring and mistakes.",
  eyebrow: "Bill Drill",
  h1: "The Bill Drill",
  crumb: "Bill Drill",
  answer: "The Bill Drill is six shots from the holster into the A zone of one IPSC or USPSA target at 7 yards, as fast as you can keep every hit. About 2 seconds for a clean run is the most-quoted goal; 3 seconds is a reasonable goal for most shooters.",
  rules: `pistol-training.com, Shooting Illustrated and Outdoor Life, checked ${CHECKED}`,
  about: "Bill Drill",
  card: "6 shots, 7 yards, A zone only. The common goal is about 2 seconds.",
  published: D,
  updated: D,
  tool: { href: "/guides/uspsa-target-dimensions", label: "USPSA target and A-zone size" },
  handoff: "ZeroPoint has the Bill Drill built in. Log each run's time and hits, and your personal best updates itself.",
  productPage: "competition",
  faq: [
    { q: "What is a good Bill Drill time?", a: "About 2 seconds, all A hits, is the most-quoted goal and a mark of a fast shooter. 3 seconds clean is a reasonable goal for most people." },
    { q: "How far is the Bill Drill?", a: "7 yards, on one IPSC or USPSA target." },
    { q: "Who made the Bill Drill?", a: "It's usually credited to Bill Wilson of Wilson Combat. Some accounts credit Bill Jordan or Bill Rogers instead." },
    { q: "Do C hits count in the Bill Drill?", a: "No. The standard is six A-zone hits. A run with a C or worse isn't clean, however fast it is." },
    { q: "Is the Bill Drill shot from the holster?", a: "Yes. Start with the gun holstered and your hands at your sides or up in surrender; sources differ, so pick one and keep it." },
  ],
  related: ["drills-hub", "el-presidente", "mozambique-drill"],
};

export const mozambiqueDrill: Guide = {
  slug: "mozambique-drill",
  section: "drills",
  title: "Mozambique drill (failure drill) explained",
  description: "The Mozambique drill, or failure drill, is two shots to the body and one to the head. Where it came from, how to set it up and the mistakes to avoid.",
  eyebrow: "Mozambique drill",
  h1: "The Mozambique drill (failure drill)",
  crumb: "Mozambique drill",
  answer: "The Mozambique drill is three shots: two to the body, then one to the head. It's also called the failure drill, and it has no official distance or par time: you set those yourself and keep them the same so your runs compare.",
  rules: `Shooting Illustrated and American Rifleman, checked ${CHECKED}`,
  about: "Mozambique drill",
  card: "Two to the body, one to the head. Its history, setup and mistakes.",
  published: D,
  updated: D,
  tool: { href: "/guides/uspsa-target-dimensions", label: "USPSA target zone sizes" },
  handoff: "ZeroPoint has the Mozambique built in as Failure to Stop. Log your time and hits on each run, and your personal best updates itself.",
  productPage: "competition",
  faq: [
    { q: "Is the Mozambique drill the same as the failure drill?", a: "Yes. Same drill, two names. \"Failure drill\" came from LAPD SWAT officers around 1980." },
    { q: "Why is it called the Mozambique drill?", a: "Mercenary Mike Rousseau used it in Mozambique's war of independence, at the airport in Lourenço Marques (now Maputo), and told Jeff Cooper about it. Cooper named it and taught it at his school." },
    { q: "What is the par time for the Mozambique drill?", a: "There is no official one. Pick a distance and a time you can make clean, and keep them fixed so your runs compare." },
    { q: "Should the three shots be one fast string?", a: "No. American Rifleman describes two shots, a moment to see if they worked, then a deliberate head shot, not a \"bam-bam-bam\" string." },
    { q: "How big are the zones?", a: "American Rifleman gives an 8-inch body zone and a head zone of about a 4-inch triangle from the eyes to the upper lip. On a USPSA target you can use the body and head A zones." },
  ],
  related: ["drills-hub", "bill-drill", "el-presidente"],
};

export const elPresidenteDrill: Guide = {
  slug: "el-presidente",
  section: "drills",
  title: "El Presidente drill: setup, par time, scoring",
  description: "El Presidente: 3 targets at 10 yards, back turned, 12 rounds with a reload. Jeff Cooper's par is 10 seconds. Setup, how to run it, and a free setup sheet.",
  eyebrow: "El Presidente",
  h1: "The El Presidente drill",
  crumb: "El Presidente",
  answer: "El Presidente is Jeff Cooper's drill: three targets 1 yard apart at 10 yards, you start with your back to them and your hands above your shoulders. Turn, draw, fire two on each, reload, two more on each: 12 rounds, and the classic standard is all 12 in the A zone in under 10 seconds.",
  rules: `pistol-training.com, Shooting Illustrated and Handguns, checked ${CHECKED}`,
  about: "El Presidente drill",
  card: "3 targets, 10 yards, 12 rounds with a reload, under 10 seconds.",
  published: D,
  updated: D,
  download: { href: "/printables/el-presidente-setup.pdf", label: "Download the setup sheet" },
  handoff: "ZeroPoint has El Presidente built in. Log each run's time and hits, and your personal best updates itself.",
  productPage: "competition",
  faq: [
    { q: "What is the par time for El Presidente?", a: "10 seconds with all 12 hits in the A zone. Shooting Illustrated and Handguns give 12 seconds for revolvers." },
    { q: "How far apart are the El Presidente targets?", a: "1 yard apart at 10 yards in the common modern setup. Some accounts of Cooper's original say 1 meter and 10 meters." },
    { q: "How many rounds is El Presidente?", a: "12: two on each of three targets, a reload, then two more on each." },
    { q: "Who created El Presidente?", a: "Jeff Cooper. It's said he built it to test a Latin American president's bodyguards." },
    { q: "Can I shoot El Presidente at an indoor range?", a: "Only where the range lets you draw from the holster and turn. Many indoor ranges don't, so check first." },
  ],
  related: ["drills-hub", "bill-drill", "dot-torture"],
};

export const dotTortureDrill: Guide = {
  slug: "dot-torture",
  section: "drills",
  title: "Dot Torture drill: free printable target",
  description: "Dot Torture is 50 rounds on ten 2-inch dots at 3 yards, no time limit; you pass with all 50 hits. Every stage, and a free printable target at true size.",
  eyebrow: "Dot Torture",
  h1: "The Dot Torture drill",
  crumb: "Dot Torture",
  answer: "Dot Torture is 50 rounds on ten numbered 2-inch dots, starting at 3 yards, with no time limit. You pass only with all 50 hits in the dots; the stages mix draws, strong-hand, weak-hand and reloads.",
  rules: `pistol-training.com (Todd Louis Green's target, adapted from David Blinder), checked ${CHECKED}`,
  about: "Dot Torture drill",
  card: "50 rounds, ten 2\" dots, 3 yards, every hit counts. Free target PDF.",
  published: D,
  updated: D,
  download: { href: "/printables/dot-torture-target.pdf", label: "Download the target (PDF)" },
  handoff: "ZeroPoint has Dot Torture built in. Log your score out of 50 and the distance, and your personal best updates itself.",
  productPage: "competition",
  faq: [
    { q: "How many rounds is Dot Torture?", a: "50: 5 on dot 1, 5 on dot 2, 8 on dots 3 and 4, 5 on dot 5, 16 on dots 6 and 7, 5 on dot 8, and 6 on dots 9 and 10." },
    { q: "What distance is Dot Torture shot at?", a: "It starts at 3 yards." },
    { q: "Is there a time limit?", a: "No. The score is hits out of 50, and you pass only with 50 of 50." },
    { q: "How big are the dots?", a: "2 inches across. Print the target at 100% (actual size), not \"fit to page\", or the dots shrink." },
    { q: "Who made Dot Torture?", a: "David Blinder made the drill; Todd Louis Green of pistol-training.com made the target most people print." },
  ],
  related: ["drills-hub", "el-presidente", "bill-drill"],
};

// Hub first, then the drill pages, biggest searches first.
export const drills: Guide[] = [mozambiqueDrill, billDrill, elPresidenteDrill, dotTortureDrill];
