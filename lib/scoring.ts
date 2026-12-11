import { idpaRules, powerFactorRules, scsaRules, uspsaRules, type IdpaClassifierKey } from "@/content/rules";

/** Rounds to two decimals without float noise (0.1 + 0.2 → 0.3). */
const round2 = (n: number) => Math.round((n + Number.EPSILON) * 100) / 100;
const count = (n: number) => (Number.isFinite(n) && n > 0 ? Math.floor(n) : 0);

export type UspsaHits = { a: number; c: number; d: number; steel: number; misses: number; noShoots: number; procedurals: number };

/** USPSA Comstock: points from hits, less 10 per miss, no-shoot and
    procedural, never below zero; hit factor = points ÷ time. */
export function uspsaStage(hits: UspsaHits, seconds: number, factor: "major" | "minor") {
  const p = uspsaRules.targetPoints[factor];
  const raw = count(hits.a) * p.A + count(hits.c) * p.C + count(hits.d) * p.D + count(hits.steel) * 5;
  const penalties = (count(hits.misses) + count(hits.noShoots) + count(hits.procedurals)) * uspsaRules.penalty;
  const points = Math.max(0, raw - penalties);
  const hitFactor = seconds > 0 ? Math.round((points / seconds) * 10000) / 10000 : 0;
  return { raw, penalties, points, hitFactor };
}

/** The USPSA class a classifier percent falls in, or null under the lowest band. */
export function uspsaClassFor(percent: number): string | null {
  return uspsaRules.classBands.find(([, min]) => percent >= min)?.[0] ?? null;
}

export type IdpaStage = { seconds: number; pointsDown: number; misses: number; procedurals: number; nonThreats: number; flagrants: number; ftdrs: number };

/** IDPA time-plus (rulebook 2026.2): raw time + 1 s per point down (a miss
    is 5 down) + 3 s per PE, 5 s per hit on a non-threat, 10 s flagrant, 20 s FTDR. */
export function idpaStage(s: IdpaStage) {
  const r = idpaRules;
  const down = count(s.pointsDown) + count(s.misses) * r.missPointsDown;
  const downSeconds = down * r.secondsPerPointDown;
  const penaltySeconds =
    count(s.procedurals) * r.penaltySeconds.procedural +
    count(s.nonThreats) * r.penaltySeconds.nonThreat +
    count(s.flagrants) * r.penaltySeconds.flagrant +
    count(s.ftdrs) * r.penaltySeconds.ftdr;
  const raw = Number.isFinite(s.seconds) && s.seconds > 0 ? s.seconds : 0;
  return { pointsDown: down, downSeconds, penaltySeconds, finalTime: round2(raw + downSeconds + penaltySeconds) };
}

/** The class a classifier time earns: the first bracket it is at or under, else NV. */
export function idpaClassFor(method: IdpaClassifierKey, division: string, seconds: number): string | null {
  const table = idpaRules.classifiers[method].thresholds[division];
  if (!table || !(seconds > 0)) return null;
  return table.find(([, max]) => seconds <= max)?.[0] ?? "NV";
}

export type UspsaClassification = {
  /** Per entered score, newest first: counted, outside the window or best-of, held for review, or blank. */
  status: ("used" | "dropped" | "held" | "empty")[];
  /** Scores still needed before a class can be worked out. */
  need: number;
  percent: number | null;
  computed: string | null;
  /** The class after "a class never drops". */
  classLetter: string | null;
  bestOf: number;
  mostRecent: number;
};

/** USPSA classification from classifier percents (newest first), with or
    without a current class. Mirrors the app's projection, one score per
    classifier (same-day repeats are averaged before they get here). */
export function uspsaClassification(percents: number[], current: string | null): UspsaClassification {
  const c = uspsaRules.classification;
  const bands = uspsaRules.classBands;
  const rank = current ? bands.findIndex(([k]) => k === current) : -1;
  // Flag A: more than 20 points above the top of the current class (none for GM).
  const flagAbove = rank > 0 ? bands[rank - 1][1] + c.flagMargin : null;
  const initial = rank < 0;
  const bestOf = initial ? c.initialBestOf : c.bestOf;
  const mostRecent = initial ? c.initialMostRecent : c.mostRecent;

  const status: UspsaClassification["status"] = percents.map(() => "empty");
  const valid: { i: number; p: number }[] = [];
  percents.forEach((raw, i) => {
    if (!(Number.isFinite(raw) && raw > 0)) return;
    const p = Math.min(raw, c.ceiling);
    if (flagAbove !== null && p > flagAbove) status[i] = "held";
    else { status[i] = "dropped"; valid.push({ i, p }); }
  });

  const need = Math.max(0, c.minValid - valid.length);
  if (need > 0) return { status, need, percent: null, computed: null, classLetter: current, bestOf, mostRecent };

  const used = valid.slice(0, mostRecent).sort((a, b) => b.p - a.p || a.i - b.i).slice(0, bestOf);
  used.forEach((u) => (status[u.i] = "used"));
  const percent = Math.round((used.reduce((s, u) => s + u.p, 0) / used.length) * 100) / 100;
  const computed = uspsaClassFor(percent);
  const cr = computed ? bands.findIndex(([k]) => k === computed) : -1;
  const classLetter = rank >= 0 && (cr < 0 || rank < cr) ? current : computed;
  return { status, need, percent, computed, classLetter, bestOf, mostRecent };
}

export type ScsaClassification = { percent: number | null; classLetter: string | null; need: number; stages: number; peakTotal: number; yourTotal: number };

/** Steel Challenge classification (scsa.org): sum of the peak times for the
    stages you have shot ÷ sum of your best times on those stages, at least
    4 of the 8 stages. A ratio of totals, not an average of stage percents. */
export function scsaClassification(division: string, best: Record<string, number>): ScsaClassification {
  const peaks = scsaRules.peaks[division] ?? {};
  const shot = Object.entries(best).filter(([code, t]) => Number.isFinite(t) && t > 0 && peaks[code] !== undefined);
  const need = Math.max(0, scsaRules.classification.minStages - shot.length);
  const peakTotal = shot.reduce((s, [code]) => s + peaks[code], 0);
  const yourTotal = shot.reduce((s, [, t]) => s + t, 0);
  if (need > 0) return { percent: null, classLetter: null, need, stages: shot.length, peakTotal, yourTotal };
  const percent = Math.round((peakTotal / yourTotal) * 10000) / 100;
  const classLetter = scsaRules.classBands.find(([, min]) => percent >= min)?.[0] ?? null;
  return { percent, classLetter, need, stages: shot.length, peakTotal, yourTotal };
}

/** Power factor: bullet weight (gr) × velocity (fps) ÷ 1000. Both USPSA
    (Appendix C2) and IDPA (8.3.4.6) drop the decimals, never round up, so
    the figure is truncated to one decimal for display and compared whole. */
export function powerFactor(grains: number, fps: number): number {
  if (!(grains > 0 && fps > 0)) return 0;
  return Math.floor((grains * fps) / 100) / 10;
}

/** Whether a power factor makes major, minor or the division's floor. */
export function powerFactorVerdict(sport: "uspsa" | "idpa", division: string, pf: number): { label: string; detail: string } | null {
  if (!(pf > 0)) return null;
  const whole = Math.floor(pf);
  if (sport === "uspsa") {
    const d = powerFactorRules.uspsa.divisions.find((x) => x.code === division);
    if (!d) return null;
    if (d.major !== null && whole >= d.major) return { label: "Major", detail: `Makes major in ${d.name} (${d.major}+${d.majorNote ? `; ${d.majorNote}` : ""}).` };
    if (whole >= d.minor) return { label: "Minor", detail: d.major === null ? `${d.name} is minor only (${d.minor}+).` : `Minor in ${d.name}: ${d.major - whole} short of major (${d.major}).` };
    return { label: "Under minor", detail: `Below ${d.minor}: you can shoot, but not for score.` };
  }
  const d = powerFactorRules.idpa.divisions.find((x) => x.code === division);
  if (!d) return null;
  return whole >= d.floor
    ? { label: "Makes it", detail: `Meets the ${d.name} floor of ${d.floor}.` }
    : { label: "Too low", detail: `${d.floor - whole} short of the ${d.name} floor of ${d.floor}.` };
}
