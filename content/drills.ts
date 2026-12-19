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
  updated: "2026-12-18",
  download: { href: "/printables/dot-torture-target.pdf", label: "Free Dot Torture target" },
  handoff: { title: "Your personal bests, ", accent: "kept.", line: "Five classic drills, built into ZeroPoint.", screen: "session" },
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
  handoff: { title: "Chase a faster ", accent: "Bill Drill.", line: "Each run's time and hits, saved.", screen: "session" },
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
  title: "Mozambique drill: how to run it, zones, history",
  description: "The Mozambique or failure drill is two shots to the body and one to the head: zone sizes, how to run it, common mistakes and where it came from.",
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
  handoff: { title: "Every Mozambique run, ", accent: "saved.", line: "Built in as Failure to Stop.", screen: "session" },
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
  handoff: { title: "Chase a faster ", accent: "El Presidente.", line: "Each run's time and hits, saved.", screen: "session" },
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
  handoff: { title: "Chase a clean ", accent: "Dot Torture.", line: "Your score out of 50, saved.", screen: "session" },
  productPage: "competition",
  faq: [
    { q: "How many rounds is Dot Torture?", a: "50: 5 on dot 1, 5 on dot 2, 8 on dots 3 and 4, 5 on dot 5, 16 on dots 6 and 7, 5 on dot 8, and 6 on dots 9 and 10." },
    { q: "What distance is Dot Torture shot at?", a: "It starts at 3 yards." },
    { q: "Is there a time limit?", a: "No. The score is hits out of 50, and you pass only with 50 of 50." },
    { q: "How big are the dots?", a: "2 inches across. Print the target at 100% (actual size), not \"fit to page\", or the dots shrink." },
    { q: "Who made Dot Torture?", a: "David Blinder made the drill; Todd Louis Green of pistol-training.com made the target most people print." },
  ],
  related: ["drills-hub", "el-presidente", "bill-drill", "dominant-eye"],
};

// Carry permit shooting tests. Every figure is from the state's own law, rule
// or protocol (docs/seo/fact-sources.md, "Carry tests"). General information,
// never legal advice, and never "official".
const CARRY_CHECKED = "December 18, 2026";
const CARRY_D = "2026-12-18";
const carryDisclaimer = "Not affiliated with any state or agency. This is general information, not legal advice. Rules change, so check with your state and your instructor before you test.";

export const carryTests: Guide = {
  slug: "carry-permit-shooting-test",
  section: "drills",
  title: "Concealed carry shooting test: rules by state",
  description: "What you shoot to get a carry permit: rounds, distances and passing scores for New Jersey, Illinois, Tennessee, Missouri, Nebraska and Arkansas.",
  eyebrow: "Carry permit",
  h1: "The concealed carry shooting test, by state",
  crumb: "Carry permit shooting test",
  answer: "It depends on the state. Where the course is fixed, it's usually 20 to 50 rounds at 3 to 15 yards, and you need 70% to 80% to pass. Some states let the instructor choose the course.",
  rules: `each state's law or rule, checked ${CARRY_CHECKED}`,
  about: "Concealed carry live-fire qualification",
  card: "Rounds, distances and passing scores, state by state.",
  published: CARRY_D,
  updated: CARRY_D,
  handoff: { title: "Practice, then ", accent: "log it.", line: "Every range trip, gun and round. Free to start.", screen: "session" },
  disclaimer: carryDisclaimer,
  faq: [
    { q: "What score do you need to pass?", a: "70% in Illinois, Tennessee, Nebraska and Arkansas (enhanced license), 75% in Missouri and 80% in New Jersey." },
    { q: "How many rounds should I bring?", a: "At least twice the test's round count, so you can warm up or shoot it again. Ask your instructor; some classes need more." },
    { q: "Is the test timed?", a: "New Jersey's and Nebraska's aren't. Arkansas's enhanced license test is. Illinois law sets no time limit." },
    { q: "Do I have to draw from a holster?", a: "In New Jersey, yes, on every string. Nebraska has some draws. Arkansas shoots from the ready position." },
    { q: "What target do they use?", a: "Usually a B-27 silhouette (Illinois, Missouri, Arkansas) or an FBI Q (New Jersey, Nebraska). Tennessee uses a B-29." },
  ],
  related: ["new-jersey-ccw-shooting-test", "illinois-concealed-carry-shooting-test", "dot-torture", "drills-hub"],
};

export const newJerseyCarryTest: Guide = {
  slug: "new-jersey-ccw-shooting-test",
  section: "drills",
  title: "NJ CCW qualification: the 50-round test",
  description: "New Jersey's CCARE shooting test is 50 rounds at 3, 5, 7, 10 and 15 yards. You need 40 hits (80%). Steps, a score calculator and a free score sheet.",
  eyebrow: "New Jersey",
  h1: "The New Jersey CCW shooting test",
  crumb: "New Jersey CCW shooting test",
  answer: "New Jersey's carry permit test, called CCARE, is 50 rounds: 10 each at 3, 5, 7, 10 and 15 yards, drawn from a concealed holster. You need 40 hits (80%) inside an FBI Q target. There's no time limit.",
  rules: `the New Jersey CCARE Protocol (September 15, 2023) and state permit instructions from 2025, checked ${CARRY_CHECKED}`,
  about: "New Jersey CCARE handgun qualification",
  card: "50 rounds, 3 to 15 yards, 40 hits to pass.",
  published: CARRY_D,
  updated: CARRY_D,
  download: { href: "/printables/new-jersey-carry-test-score-sheet.pdf", label: "Free score sheet (PDF)" },
  handoff: { title: "Practice, then ", accent: "log it.", line: "Every range trip, gun and round. Free to start.", screen: "session" },
  disclaimer: carryDisclaimer,
  faq: [
    { q: "What is CCARE in New Jersey?", a: "The name of the state's carry permit training standard, in use since September 15, 2023. Its shooting test is the one on this page." },
    { q: "How many hits do you need to pass?", a: "40 of 50, or 80%. Hits count inside the border of the Q target silhouette." },
    { q: "Is the NJ CCW test timed?", a: "No. The protocol calls it an untimed course of fire." },
    { q: "Do I have to qualify with every gun I carry?", a: "The 2023 protocol doesn't ask for it, but an older state rule mentions the guns you intend to carry. Ask your police department before you test." },
    { q: "Do I shoot it again when I renew?", a: "Not every time. State instructions say one pass covers two permits in a row: your application and one renewal, with no gap. A permit lasts two years." },
    { q: "Does training from another state count?", a: "Not by itself. You still have to meet New Jersey's own requirements." },
  ],
  related: ["carry-permit-shooting-test", "illinois-concealed-carry-shooting-test", "dot-torture", "drills-hub"],
};

export const illinoisCarryTest: Guide = {
  slug: "illinois-concealed-carry-shooting-test",
  section: "drills",
  title: "Illinois concealed carry shooting test",
  description: "The Illinois CCL shooting test is 30 rounds at 5, 7 and 10 yards on a B-27 target. You need 21 hits (70%). Steps, a score calculator and a score sheet.",
  eyebrow: "Illinois",
  h1: "The Illinois concealed carry shooting test",
  crumb: "Illinois carry shooting test",
  answer: "The Illinois Concealed Carry License (CCL) test is at least 30 rounds: 10 each at 5, 7 and 10 yards, on a B-27 silhouette target. You need 70%, which is 21 hits out of 30.",
  rules: `Illinois law (430 ILCS 66/75), state rules (20 Ill. Adm. Code 1231) and the State Police FAQ, checked ${CARRY_CHECKED}`,
  about: "Illinois Concealed Carry License live-fire qualification",
  card: "30 rounds, 5 to 10 yards, 21 hits to pass.",
  published: CARRY_D,
  updated: CARRY_D,
  download: { href: "/printables/illinois-carry-test-score-sheet.pdf", label: "Free score sheet (PDF)" },
  handoff: { title: "Practice, then ", accent: "log it.", line: "Every range trip, gun and round. Free to start.", screen: "session" },
  disclaimer: carryDisclaimer,
  faq: [
    { q: "How many hits do you need to pass?", a: "21 of 30, or 70%." },
    { q: "What counts as a hit?", a: "The State Police say a shot in the black part of the B-27 silhouette, including one that breaks the line. Some instructors may score by the rings, so ask first." },
    { q: "Is the Illinois test timed?", a: "State law sets no time limit, and it doesn't ask you to draw from a holster. Your instructor may add rules." },
    { q: "Do you shoot again to renew?", a: "Yes. The three-hour renewal class includes the same 30 rounds. A license lasts five years." },
    { q: "Can I use a rented or borrowed gun?", a: "Possibly. The State Police leave equipment rules to the instructor, so ask before class." },
    { q: "How long is the class?", a: "At least 16 hours, in person, including the shooting test. Veterans and some others get credit for part of it." },
  ],
  related: ["carry-permit-shooting-test", "new-jersey-ccw-shooting-test", "dot-torture", "drills-hub"],
};

// Hub first, then the drill pages, biggest searches first.
export const carryGuides: Guide[] = [carryTests, newJerseyCarryTest, illinoisCarryTest];
export const drills: Guide[] = [mozambiqueDrill, billDrill, elPresidenteDrill, dotTortureDrill, ...carryGuides];
