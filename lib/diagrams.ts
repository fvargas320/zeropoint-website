// Target diagrams drawn to scale from the rulebook figures, as SVG strings,
// so the guide page and the printable PDF (scripts/printables.ts) share one
// drawing. Units are inches. No imports: the PDF script runs this file
// directly with Node. Sources: docs/seo/fact-sources.md.

type Opts = { width: string; labels: boolean; actualSize?: boolean };

const INK = "#161614";
const CARD = "#d9c3a0";
const LINE = "#7a6a52";
const MUTED = "#55564d";

const f = (n: number) => +n.toFixed(4);
const pts = (p: [number, number][]) => p.map(([x, y]) => `${f(x)},${f(y)}`).join(" ");

/** Fraction-style inch label: 18.125 → 18 1/8". */
function inch(n: number) {
  const whole = Math.floor(n + 1e-9);
  const frac = n - whole;
  const eighths = Math.round(frac * 8);
  if (eighths === 0) return `${whole}"`;
  const [num, den] = eighths % 4 === 0 ? [eighths / 4, 2] : eighths % 2 === 0 ? [eighths / 2, 4] : [eighths, 8];
  return `${whole ? `${whole} ` : ""}${num}/${den}"`;
}

/** A dimension line with end ticks and a label, in inches. */
function dim(x1: number, y1: number, x2: number, y2: number, label: string, side: "above" | "below" | "left" | "right" = "above") {
  const vertical = x1 === x2;
  const t = 0.35;
  const ticks = vertical
    ? `<line x1="${f(x1 - t)}" y1="${f(y1)}" x2="${f(x1 + t)}" y2="${f(y1)}"/><line x1="${f(x2 - t)}" y1="${f(y2)}" x2="${f(x2 + t)}" y2="${f(y2)}"/>`
    : `<line x1="${f(x1)}" y1="${f(y1 - t)}" x2="${f(x1)}" y2="${f(y1 + t)}"/><line x1="${f(x2)}" y1="${f(y2 - t)}" x2="${f(x2)}" y2="${f(y2 + t)}"/>`;
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2;
  const text = vertical
    ? `<text x="${f(side === "left" ? x1 - 0.45 : x1 + 0.45)}" y="${f(my)}" text-anchor="${side === "left" ? "end" : "start"}" dominant-baseline="middle">${label}</text>`
    : `<text x="${f(mx)}" y="${f(side === "below" ? y1 + 0.95 : y1 - 0.45)}" text-anchor="middle">${label}</text>`;
  return `<g stroke="${INK}" stroke-width="0.06" fill="${INK}"><line x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}"/>${ticks}<g stroke="none">${text}</g></g>`;
}

function svg(viewBox: [number, number, number, number], body: string, o: Opts, title: string, realW: number) {
  const [, , w, h] = viewBox;
  const height = o.actualSize ? `${f(h)}in` : "auto";
  const width = o.actualSize ? `${f(realW)}in` : o.width;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox.map(f).join(" ")}" width="${width}" ${o.actualSize ? `height="${height}"` : ""} role="img" aria-label="${title}" font-family="-apple-system, Helvetica, Arial, sans-serif" font-size="0.62"><title>${title}</title>${body}</svg>`;
  void w;
}

// ---------------------------------------------------------------- IDPA

/** IDPA Rulebook 2026.2, page 20, "Official IDPA Target". Origin is the
    top-left of the 17 3/8" × 30" scoring outline. Printed dimensions only
    are labelled; the bottom edge (drawn at about 12") and the shoulder
    corner are not dimensioned in the rulebook and are drawn as shown there. */
export const idpaTarget = {
  edition: "2026.2 (amended January 10, 2026)",
  source: "IDPA Rulebook 2026.2, p. 20 · idpa.com/documents/1/download",
  widthIn: 18.125,
  heightIn: 30.75,
  scoringW: 17.375,
  scoringH: 30,
  border: 0.375,
  headW: 6,
  headH: 6,
  headCircle: 4,
  bodyCircle: 8,
  minusOneW: 12,
};

/** IDPA shape, in inches. Scoring outline (perforation): head, shoulders
    (2" × 3" bevel), sides, 5" bottom bevel. -1 zone: 12" wide, 10" straight
    sides, 5" lower bevel, 6" bottom. */
const idpaShape: Record<"outline" | "minusOne", [number, number][]> = {
  outline: [
    [5.6875, 0], [11.6875, 0], [11.6875, 6], [15.375, 6], [17.375, 9], [17.375, 25], [14.6875, 30], [2.6875, 30], [0, 25], [0, 9], [2, 6], [5.6875, 6],
  ],
  minusOne: [
    [5.6875, 6], [11.6875, 6], [14.6875, 9], [14.6875, 19], [11.6875, 24], [5.6875, 24], [2.6875, 19], [2.6875, 9],
  ],
};

export function idpaTargetSvg(o: Opts) {
  const W = idpaTarget.scoringW;
  const cx = W / 2;
  const hx0 = cx - 3;
  const hx1 = cx + 3;
  const outline = idpaShape.outline;
  const minusOne = idpaShape.minusOne;
  const b = idpaTarget.border;
  const pad = o.labels ? { l: 2.6, r: 7.4, t: 2.9, b: 1.8 } : { l: b, r: b, t: b, b: b };
  const vb: [number, number, number, number] = [-pad.l, -pad.t, W + pad.l + pad.r, 30 + pad.t + pad.b];
  const zone = (label: string, x: number, y: number) =>
    `<text x="${f(x)}" y="${f(y)}" text-anchor="middle" dominant-baseline="middle" font-size="0.9" font-weight="800" fill="${INK}">${label}</text>`;
  let body = `
    <polygon points="${pts(outline)}" fill="${CARD}" stroke="${CARD}" stroke-width="${b * 2}" stroke-linejoin="miter"/>
    <g fill="none" stroke="${LINE}" stroke-width="0.07" stroke-dasharray="0.12 0.09">
      <polygon points="${pts(outline)}"/>
      <polygon points="${pts(minusOne)}"/>
      <line x1="${f(hx0)}" y1="6" x2="${f(hx1)}" y2="6"/>
      <circle cx="${f(cx)}" cy="3" r="2"/>
      <circle cx="${f(cx)}" cy="13" r="4"/>
    </g>`;
  if (o.labels) {
    body += `
      ${zone("-0", cx, 3)}${zone("-1", hx0 + 0.75, 5.2)}${zone("-0", cx, 13)}${zone("-1", cx, 20.5)}${zone("-3", 1.35, 16)}${zone("-3", W - 1.35, 16)}${zone("-3", cx, 27.3)}
      ${dim(-b, -2.1, W + b, -2.1, `${inch(idpaTarget.widthIn)} overall (${inch(W)} scoring)`)}
      ${dim(W + 4.6, -b, W + 4.6, 30 + b, `${inch(idpaTarget.heightIn)}`, "right")}
      ${dim(W + 2.6, 0, W + 2.6, 30, `30"`, "right")}
      ${dim(hx0, 6.9, hx1, 6.9, `6"`, "below")}
      ${dim(-1.1, 0, -1.1, 6, `6"`, "left")}
      ${dim(cx - 2, -0.75, cx + 2, -0.75, `4"`)}
      ${dim(cx - 4, 17.7, cx + 4, 17.7, `8"`, "below")}
      ${dim(cx - 6, 24.9, cx + 6, 24.9, `12"`, "below")}
      ${dim(-1.1, 9, -1.1, 25, `16"`, "left")}
      ${dim(-1.1, 25, -1.1, 30, `5"`, "left")}
      ${dim(W + 0.8, 9, W + 0.8, 19, `10"`, "right")}
      ${dim(W + 0.8, 19, W + 0.8, 24, `5"`, "right")}
      ${dim(cx - 3, 24.9 + 1.6, cx + 3, 24.9 + 1.6, "")}
      <text x="${f(cx)}" y="${f(30 + 1.25)}" text-anchor="middle" fill="${MUTED}">-1 zone bottom 6" · 3/8" non-scoring border all round</text>`;
    // the bare 6" bottom dimension above gets its label inside the -3 area
    body = body.replace(`${dim(cx - 3, 24.9 + 1.6, cx + 3, 24.9 + 1.6, "")}`, "");
  }
  return svg(vb, body, o, "IDPA target with scoring zones and dimensions", idpaTarget.widthIn);
}

// ---------------------------------------------------------------- USPSA

/** USPSA Competition Rules 2026-09, Appendix B1 "USPSA Target". Drawn in cm
    (origin top-left of the 45 × 75 cm outline); inch figures as printed on
    the inch drawing. The two short C-zone diagonals are drawn as in the
    figure; they carry no dimension of their own. The 0.5 cm non-scoring
    border is drawn inside the 45 × 75 outline, as the figure shows. */
export const uspsaTarget = {
  edition: "2026-09 (effective September 1, 2026)",
  source: "USPSA Competition Rules 2026-09, Appendix B1 · rules.uspsa.org/uspsa/appendix/B1",
  widthIn: 17.72,
  heightIn: 29.53,
};

/** USPSA shape, in centimetres. */
const uspsaShape: Record<"outline" | "cZone", [number, number][]> = {
  outline: [[15, 0], [30, 0], [30, 15], [40, 15], [45, 20], [45, 60], [37.5, 75], [7.5, 75], [0, 60], [0, 20], [5, 15], [15, 15]],
  cZone: [[15, 15], [7.5, 20], [7.5, 48], [12.5, 60], [32.5, 60], [37.5, 48], [37.5, 20], [30, 15]],
};

export function uspsaTargetSvg(o: Opts) {
  const outline = uspsaShape.outline;
  const cZone = uspsaShape.cZone;
  const pad = o.labels ? { l: 15, r: 28, t: 6.5, b: 4 } : { l: 0, r: 0, t: 0, b: 0 };
  const vb: [number, number, number, number] = [-pad.l, -pad.t, 45 + pad.l + pad.r, 75 + pad.t + pad.b];
  const k = 2.54; // cm per inch, for the dimension helper's tick size
  const d = (x1: number, y1: number, x2: number, y2: number, label: string, side: "above" | "below" | "left" | "right" = "above") =>
    `<g transform="scale(${k})" font-size="0.72">${dim(x1 / k, y1 / k, x2 / k, y2 / k, label, side)}</g>`;
  const zone = (label: string, x: number, y: number) =>
    `<text x="${x}" y="${y}" text-anchor="middle" dominant-baseline="middle" font-size="2.6" font-weight="800" fill="${INK}">${label}</text>`;
  let body = `
    <defs><clipPath id="uspsa-card"><polygon points="${pts(outline)}"/></clipPath></defs>
    <polygon points="${pts(outline)}" fill="${CARD}"/>
    <polygon points="${pts(outline)}" fill="none" stroke="#c7ae86" stroke-width="1" clip-path="url(#uspsa-card)"/>
    <g fill="none" stroke="${LINE}" stroke-width="0.18" stroke-dasharray="0.35 0.25">
      <polygon points="${pts(cZone)}"/>
      <rect x="15" y="20" width="15" height="28"/>
      <rect x="17.5" y="2.5" width="10" height="5"/>
      <line x1="15" y1="15" x2="30" y2="15"/>
    </g>`;
  if (o.labels) {
    body += `
      ${zone("A", 22.5, 5.1)}${zone("C", 22.5, 11.3)}${zone("A", 22.5, 34)}${zone("C", 11.2, 34)}${zone("C", 33.8, 34)}${zone("D", 3.7, 40)}${zone("D", 41.3, 40)}${zone("C", 22.5, 54.5)}${zone("D", 22.5, 69.5)}
      ${d(0, -3.6, 45, -3.6, `17.72" (45 cm)`)}
      ${d(57, 0, 57, 75, `29.53" (75 cm)`, "right")}
      ${d(-3, 0, -3, 15, `5.91" (15)`, "left")}
      ${d(17.5, -0.9, 27.5, -0.9, `3.94" (10)`)}
      ${d(32.2, 2.5, 32.2, 7.5, `1.97" (5)`, "right")}
      ${d(-3, 20, -3, 48, `11.02" (28)`, "left")}
      ${d(15, 49.6, 30, 49.6, `5.91" (15)`, "below")}
      ${d(7.5, 62, 37.5, 62, `11.81" (30) C zone`, "below")}
      ${d(-3, 15, -3, 20, `1.97" (5)`, "left")}
      ${d(46.5, 15, 46.5, 60, `17.72" (45)`, "right")}
      <text x="22.5" y="${75 + 3}" text-anchor="middle" font-size="1.55" fill="${MUTED}">0.20" (0.5 cm) non-scoring border · inches (cm)</text>`;
  }
  return svg(vb, `<g font-size="1.55">${body}</g>`, o, "USPSA target with A, C and D scoring zones and dimensions", uspsaTarget.widthIn);
}

// ---------------------------------------------------------------- Drills

/** Dot Torture, on US Letter. Geometry measured from the drawing commands of
    the original target PDF on pistol-training.com (Todd Louis Green, adapted
    from David Blinder): ten 2" dots, light grey with a 1/12" black outline;
    dot 1 alone at top centre; three rows of three below, columns 2.95" apart
    and rows 2.5" apart. Stage text is ours, from the same sheet. Inches. */
export const dotTorture = {
  source: "Dot Torture by David Blinder; target layout by Todd Louis Green, pistol-training.com",
  widthIn: 8.5,
  heightIn: 11,
  dotIn: 2,
  dots: [
    [4.25, 1.556], [1.3, 4], [4.25, 4], [7.2, 4], [1.3, 6.5], [4.25, 6.5], [7.2, 6.5], [1.3, 9], [4.25, 9], [7.2, 9],
  ] as [number, number][],
  /** Under each dot; a pair's text sits under its first dot. Total 50 rounds. */
  stages: [
    "5 shots, slow fire",
    "Draw, 1 shot. Do it 5 times",
    "Draw, 1 on 3, 1 on 4. Do it 4 times",
    "With dot 3",
    "Draw, 5 shots, strong hand only",
    "Draw, 2 on 6, 2 on 7. Do it 4 times",
    "With dot 6",
    "From ready, 5 shots, weak hand only",
    "Draw, 1 on 9, speed reload, 1 on 10. Do it 3 times",
    "With dot 9",
  ],
};

export function dotTortureSvg(o: Opts) {
  const { widthIn: W, heightIn: H, dots, stages } = dotTorture;
  const r = dotTorture.dotIn / 2;
  const label = (x: number, y: number, t: string, size = 0.125, anchor = "middle", weight = 400) =>
    `<text x="${f(x)}" y="${f(y)}" text-anchor="${anchor}" font-size="${size}" font-weight="${weight}" fill="${INK}">${t}</text>`;
  let body = `<rect width="${W}" height="${H}" fill="#fff"/>`;
  body += label(0.4, 0.62, "Dot Torture", 0.36, "start", 800);
  body += `<g font-size="0.12" fill="${MUTED}"><text x="0.4" y="0.9">50 rounds · start at 3 yards</text><text x="0.4" y="1.08">Pass: all 50 in the dots, no time limit</text></g>`;
  body += `<g font-size="0.13" fill="${INK}">${["Date", "Distance", "Score"].map((t, i) => `<text x="5.75" y="${f(0.55 + i * 0.3)}">${t}</text><line x1="6.45" y1="${f(0.58 + i * 0.3)}" x2="${i === 2 ? 7.45 : 8.1}" y2="${f(0.58 + i * 0.3)}" stroke="${INK}" stroke-width="0.01"/>`).join("")}<text x="7.52" y="1.15">/ 50</text></g>`;
  dots.forEach(([x, y], i) => {
    body += `<circle cx="${f(x)}" cy="${f(y)}" r="${r}" fill="#ccc" stroke="${INK}" stroke-width="${f(1 / 12)}"/>`;
    body += `<text x="${f(x)}" y="${f(y + 0.42)}" text-anchor="middle" font-size="1.2" font-weight="800" fill="none" stroke="${INK}" stroke-width="0.012">${i + 1}</text>`;
    body += label(x, y + r + 0.3, stages[i], 0.125);
  });
  body += `<text x="${W / 2}" y="${H - 0.3}" text-anchor="middle" font-size="0.09" fill="${MUTED}">${dotTorture.source}. Dots are 2" across: print at 100% (actual size). Free from zeropointlog.com.</text>`;
  const vb: [number, number, number, number] = [0, 0, W, H];
  return svg(vb, body, o, "Dot Torture target: ten numbered 2-inch dots with the stage for each", W);
}

/** El Presidente, seen from above. Three targets 1 yard apart at 10 yards;
    the shooter starts facing away. Yards. */
export const elPresidente = {
  source: "Jeff Cooper's El Presidente; setup per pistol-training.com and Shooting Illustrated",
  distanceYd: 10,
  spacingYd: 1,
  rounds: 12,
  parSeconds: 10,
};

export function elPresidenteSvg(o: Opts) {
  const { distanceYd: D, spacingYd: S } = elPresidente;
  const tw = 0.5; // target width drawn, yards (an IPSC/USPSA target is about 18")
  const xs = [-(S + tw), 0, S + tw];
  const vb: [number, number, number, number] = [-4.6, -1.1, 9.2, D + 2.9];
  const t = (x: number, y: number, s: string, size = 0.36, anchor = "middle", fill = INK, weight = 400) =>
    `<text x="${f(x)}" y="${f(y)}" text-anchor="${anchor}" font-size="${size}" font-weight="${weight}" fill="${fill}">${s}</text>`;
  const line = (x1: number, y1: number, x2: number, y2: number, w = 0.04, c = INK, dash = "") =>
    `<line x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}" stroke="${c}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ""}/>`;
  /** A small dimension: the line, short end ticks, a label. */
  const dimH = (x1: number, x2: number, y: number, label: string) =>
    line(x1, y, x2, y) + line(x1, y - 0.12, x1, y + 0.12) + line(x2, y - 0.12, x2, y + 0.12) + t((x1 + x2) / 2, y + 0.45, label, 0.3);
  let body = "";
  xs.forEach((x, i) => {
    body += `<rect x="${f(x - tw / 2)}" y="-0.08" width="${tw}" height="0.16" rx="0.03" fill="${CARD}" stroke="${LINE}" stroke-width="0.03"/>`;
    body += t(x, -0.35, `T${i + 1}`, 0.34, "middle", INK, 800);
  });
  body += dimH(xs[0] + tw / 2, xs[1] - tw / 2, 0.45, `${S} yd`);
  body += dimH(xs[1] + tw / 2, xs[2] - tw / 2, 0.45, `${S} yd`);
  // 10-yard dimension on the left
  const dx = -3.2;
  body += line(dx, 0, dx, D) + line(dx - 0.12, 0, dx + 0.12, 0) + line(dx - 0.12, D, dx + 0.12, D);
  body += t(dx - 0.2, D / 2, `${D} yd`, 0.34, "end");
  body += line(-3.2, D, 3.2, D, 0.03, MUTED, "0.15 0.12");
  body += line(-3.2, 0, xs[0] - tw / 2, 0, 0.03, MUTED, "0.15 0.12");
  // the shooter, facing away from the targets
  body += `<circle cx="0" cy="${D}" r="0.3" fill="${INK}"/>`;
  body += `<path d="M0 ${f(D + 0.38)} L0 ${f(D + 1.05)} M-0.2 ${f(D + 0.83)} L0 ${f(D + 1.07)} L0.2 ${f(D + 0.83)}" stroke="${INK}" stroke-width="0.07" fill="none" stroke-linecap="round"/>`;
  body += t(0.5, D - 0.75, "Start here: back to the targets,", 0.3, "start");
  body += t(0.5, D - 0.38, "hands above your shoulders", 0.3, "start");
  body += t(0, D + 1.6, "Turn, draw, 2 on each · reload · 2 on each", 0.3, "middle", MUTED);
  return svg(vb, body, o, "El Presidente setup from above: three targets 1 yard apart, the shooter 10 yards back facing away", 0);
}

// ---------------------------------------------------------------- Web variants
// Drawn for the page, not the PDF: fewer labels, larger type, page palette and
// page font. The printable script keeps using the functions above, unchanged.
// Colours are the site tokens with a hex fallback.

const W_INK = "var(--ink,#161614)";
const W_PAPER = "var(--paper,#f5f4f1)";
const W_WHITE = "var(--surface,#fff)";
const W_LINE = "var(--line,#dcdad4)";
const W_MUTED = "var(--muted,#55564d)";
const W_ORANGE = "var(--orange,#ff5a1f)";

function webSvg(vb: [number, number, number, number], body: string, title: string, fontSize: number) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb.map(f).join(" ")}" width="100%" role="img" aria-label="${title}" font-family="inherit" font-size="${fontSize}" fill="${W_INK}"><title>${title}</title>${body}</svg>`;
}

type WDim = { font: number; tick: number; sw: number; gap: number };

/** Dimension line with end ticks and one label; the label sits outside the line on `side`. */
function wdim(x1: number, y1: number, x2: number, y2: number, label: string, side: "above" | "below" | "left" | "right", o: WDim) {
  const vertical = x1 === x2;
  const ticks = vertical
    ? `<line x1="${f(x1 - o.tick)}" y1="${f(y1)}" x2="${f(x1 + o.tick)}" y2="${f(y1)}"/><line x1="${f(x2 - o.tick)}" y1="${f(y2)}" x2="${f(x2 + o.tick)}" y2="${f(y2)}"/>`
    : `<line x1="${f(x1)}" y1="${f(y1 - o.tick)}" x2="${f(x1)}" y2="${f(y1 + o.tick)}"/><line x1="${f(x2)}" y1="${f(y2 - o.tick)}" x2="${f(x2)}" y2="${f(y2 + o.tick)}"/>`;
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2;
  const text = vertical
    ? `<text x="${f(side === "left" ? x1 - o.gap : x1 + o.gap)}" y="${f(my)}" text-anchor="${side === "left" ? "end" : "start"}" dominant-baseline="central" stroke="none">${label}</text>`
    : `<text x="${f(mx)}" y="${f(side === "below" ? y1 + o.gap + o.font * 0.8 : y1 - o.gap)}" text-anchor="middle" stroke="none">${label}</text>`;
  return `<g stroke="${W_INK}" stroke-width="${o.sw}" fill="${W_INK}"><line x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}"/>${ticks}${text}</g>`;
}

/** IDPA target for the web page. Inches. Only the overall size, the head and
    the body circle are labelled; every other printed dimension is in the table. */
export function idpaTargetWebSvg() {
  const W = idpaTarget.scoringW;
  const cx = W / 2;
  const hx0 = cx - 3;
  const hx1 = cx + 3;
  const b = idpaTarget.border;
  const outline = idpaShape.outline;
  const minusOne = idpaShape.minusOne;
  const d: WDim = { font: 0.95, tick: 0.35, sw: 0.09, gap: 0.5 };
  const zone = (label: string, x: number, y: number) =>
    `<text x="${f(x)}" y="${f(y)}" text-anchor="middle" dominant-baseline="central" font-size="1.4" font-weight="800">${label}</text>`;
  const body = `
    <polygon points="${pts(outline)}" fill="${W_LINE}" stroke="${W_LINE}" stroke-width="${b * 2}" stroke-linejoin="miter"/>
    <polygon points="${pts(outline)}" fill="${W_PAPER}"/>
    <g fill="none" stroke="${W_MUTED}" stroke-width="0.09" stroke-dasharray="0.3 0.2">
      <polygon points="${pts(outline)}"/><polygon points="${pts(minusOne)}"/><line x1="${f(hx0)}" y1="6" x2="${f(hx1)}" y2="6"/>
    </g>
    <g fill="none" stroke="${W_ORANGE}" stroke-width="0.16"><circle cx="${f(cx)}" cy="3" r="2"/><circle cx="${f(cx)}" cy="13" r="4"/></g>
    ${zone("-0", cx, 3)}${zone("-1", hx1 - 1, 5.15)}${zone("-0", cx, 11.2)}${zone("-1", cx, 20.5)}${zone("-3", 1.35, 16)}${zone("-3", W - 1.35, 16)}${zone("-3", cx, 27.2)}
    ${wdim(-b, -1.7, W + b, -1.7, `${inch(idpaTarget.widthIn)} wide`, "above", d)}
    ${wdim(W + 1.2, -b, W + 1.2, 30 + b, `${inch(idpaTarget.heightIn)}`, "right", d)}
    ${wdim(hx0 - 1.2, 0, hx0 - 1.2, 6, `6"`, "left", d)}
    ${wdim(cx - 4, 14.6, cx + 4, 14.6, `8"`, "below", d)}`;
  return webSvg([-0.6, -3.4, W + 0.6 + 5.6, 30 + 3.4 + 0.9], body, "IDPA target with the -0, -1 and -3 zones: 18 1/8 inches wide, 30 3/4 tall, 6 inch head, 8 inch body circle", 0.95);
}

/** USPSA target for the web page. Centimetres, labelled in inches (inches
    govern). Six labels; the full set is in the table. */
export function uspsaTargetWebSvg() {
  const outline = uspsaShape.outline;
  const cZone = uspsaShape.cZone;
  const d: WDim = { font: 2.85, tick: 1, sw: 0.3, gap: 1.2 };
  const zone = (label: string, x: number, y: number) =>
    `<text x="${x}" y="${y}" text-anchor="middle" dominant-baseline="central" font-size="4.6" font-weight="800">${label}</text>`;
  const body = `
    <polygon points="${pts(outline)}" fill="${W_PAPER}" stroke="${W_LINE}" stroke-width="1.2" stroke-linejoin="miter"/>
    <g fill="none" stroke="${W_MUTED}" stroke-width="0.3" stroke-dasharray="1 0.7">
      <polygon points="${pts(cZone)}"/><line x1="15" y1="15" x2="30" y2="15"/>
    </g>
    <g fill="none" stroke="${W_ORANGE}" stroke-width="0.6"><rect x="15" y="20" width="15" height="28"/><rect x="17.5" y="2.5" width="10" height="5"/></g>
    ${zone("A", 22.5, 5)}${zone("C", 22.5, 11.3)}${zone("A", 22.5, 30)}${zone("C", 11.2, 34)}${zone("C", 33.8, 34)}${zone("D", 3.75, 40)}${zone("D", 41.25, 40)}${zone("C", 22.5, 54)}${zone("D", 22.5, 69)}
    ${wdim(15, 42, 30, 42, `5.91"`, "above", d)}
    ${wdim(0, -3.5, 45, -3.5, `17.72" wide`, "above", d)}
    ${wdim(48, 0, 48, 75, `29.53"`, "right", d)}
    ${wdim(11.5, 0, 11.5, 15, `5.91"`, "left", d)}
    ${wdim(-3, 20, -3, 48, `11.02"`, "left", d)}
    ${wdim(7.5, 63, 37.5, 63, `11.81"`, "below", d)}`;
  return webSvg([-12.5, -9, 45 + 12.5 + 14, 75 + 9 + 1.5], body, "USPSA target with A, C and D zones: 17.72 inches wide, 29.53 tall, 5.91 inch head, 5.91 by 11.02 inch body A zone, 11.81 inch C zone", 2.85);
}

/** Both targets side by side at one scale, standing on the same line, for
    the IDPA vs USPSA guide. Inches; the USPSA shape is scaled from cm. */
export function idpaVsUspsaWebSvg() {
  const b = idpaTarget.border;
  const cx = idpaTarget.scoringW / 2;
  const right = idpaTarget.widthIn + 3.5;
  const foot = idpaTarget.heightIn;
  const zone = (label: string, x: number, y: number) =>
    `<text x="${f(x)}" y="${f(y)}" text-anchor="middle" dominant-baseline="central" font-size="2" font-weight="800">${label}</text>`;
  const name = (label: string, size: string, x: number) =>
    `<g text-anchor="middle"><text x="${f(x)}" y="-2" font-size="2.6" font-weight="800">${label}</text><text x="${f(x)}" y="${f(foot + 2.7)}" font-size="1.6" fill="${W_MUTED}">${size}</text></g>`;
  const idpa = `<g transform="translate(${b} ${b})">
    <polygon points="${pts(idpaShape.outline)}" fill="${W_LINE}" stroke="${W_LINE}" stroke-width="${b * 2}" stroke-linejoin="miter"/>
    <polygon points="${pts(idpaShape.outline)}" fill="${W_PAPER}"/>
    <g fill="none" stroke="${W_MUTED}" stroke-width="0.12" stroke-dasharray="0.4 0.28"><polygon points="${pts(idpaShape.minusOne)}"/><line x1="${f(cx - 3)}" y1="6" x2="${f(cx + 3)}" y2="6"/></g>
    <g fill="none" stroke="${W_ORANGE}" stroke-width="0.24"><circle cx="${f(cx)}" cy="3" r="2"/><circle cx="${f(cx)}" cy="13" r="4"/></g>
    ${zone("-0", cx, 3)}${zone("-0", cx, 13)}${zone("-1", cx, 20.4)}${zone("-3", cx, 27.1)}
  </g>`;
  const uspsa = `<g transform="translate(${f(right)} ${f(foot - uspsaTarget.heightIn)})"><g transform="scale(${f(1 / 2.54)})">
    <polygon points="${pts(uspsaShape.outline)}" fill="${W_PAPER}" stroke="${W_LINE}" stroke-width="1.2" stroke-linejoin="miter"/>
    <g fill="none" stroke="${W_MUTED}" stroke-width="0.3" stroke-dasharray="1 0.7"><polygon points="${pts(uspsaShape.cZone)}"/><line x1="15" y1="15" x2="30" y2="15"/></g>
    <g fill="none" stroke="${W_ORANGE}" stroke-width="0.6"><rect x="15" y="20" width="15" height="28"/><rect x="17.5" y="2.5" width="10" height="5"/></g></g>
    ${zone("A", 8.86, 1.97)}${zone("A", 8.86, 13.4)}${zone("C", 8.86, 21.3)}${zone("D", 8.86, 26.6)}
  </g>`;
  const w = right + uspsaTarget.widthIn;
  return webSvg([-0.4, -4.6, w + 0.8, foot + 8], `${idpa}${uspsa}
    ${name("IDPA", `${inch(idpaTarget.widthIn)} × ${inch(idpaTarget.heightIn)}`, idpaTarget.widthIn / 2)}
    ${name("USPSA", `${uspsaTarget.widthIn}" × ${uspsaTarget.heightIn}"`, right + uspsaTarget.widthIn / 2)}`,
    "The IDPA target, 18 1/8 by 30 3/4 inches with -0, -1 and -3 zones, beside the USPSA target, 17.72 by 29.53 inches with A, C and D zones, at the same scale", 1.6);
}

/** Dot Torture dot grid only, at the exact positions of the printed target.
    The instructions are real text on the page, not in the drawing. Inches. */
export function dotTortureGridSvg() {
  const { widthIn: W, dots, dotIn } = dotTorture;
  const r = dotIn / 2;
  let body = `<rect x="0" y="0.2" width="${W}" height="10.2" rx="0.15" fill="${W_WHITE}" stroke="${W_LINE}" stroke-width="0.04"/>`;
  dots.forEach(([x, y], i) => {
    body += `<circle cx="${f(x)}" cy="${f(y)}" r="${r}" fill="${W_LINE}" stroke="${W_INK}" stroke-width="${f(1 / 12)}"/>`;
    body += `<text x="${f(x)}" y="${f(y)}" text-anchor="middle" dominant-baseline="central" font-size="1.1" font-weight="800">${i + 1}</text>`;
  });
  return webSvg([0, 0.2, W, 10.2], body, "Dot Torture target: ten numbered 2-inch dots, dot 1 at top centre and three rows of three below", 1.1);
}

/** El Presidente seen from above, turned so the 10 yards run left to right.
    The shooter stands at the left facing away; the three targets are the bars
    on the right, 1 yard apart. Yards. */
export function elPresidenteWebSvg() {
  const { distanceYd: D, spacingYd: S } = elPresidente;
  const tw = 0.5; // target width, yards (an IPSC/USPSA target is about 18")
  const ys = [-(S + tw), 0, S + tw];
  const fs = 0.6;
  const t = (x: number, y: number, s: string, anchor = "start", weight = 400) =>
    `<text x="${f(x)}" y="${f(y)}" text-anchor="${anchor}" dominant-baseline="central" font-weight="${weight}">${s}</text>`;
  const ln = (x1: number, y1: number, x2: number, y2: number, w = 0.05, c = W_INK, dash = "") =>
    `<line x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}" stroke="${c}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ""}/>`;
  let body = ln(0.7, 0, D - 1.2, 0, 0.05, W_MUTED, "0.2 0.15");
  ys.forEach((y, i) => {
    body += `<rect x="${D - 0.15}" y="${f(y - tw / 2)}" width="0.3" height="${tw}" rx="0.04" fill="${W_ORANGE}" stroke="${W_INK}" stroke-width="0.04"/>`;
    body += t(D - 0.5, y, `T${i + 1}`, "end", 800);
  });
  // 1 yard gaps between targets
  [[ys[0] + tw / 2, ys[1] - tw / 2], [ys[1] + tw / 2, ys[2] - tw / 2]].forEach(([a, c]) => {
    body += ln(D + 0.8, a, D + 0.8, c) + ln(D + 0.65, a, D + 0.95, a) + ln(D + 0.65, c, D + 0.95, c) + t(D + 1.15, (a + c) / 2, `${S} yd`);
  });
  // 10 yards, shooter to targets
  const my = 2.5;
  body += ln(0, my, D, my) + ln(0, my - 0.2, 0, my + 0.2) + ln(D, my - 0.2, D, my + 0.2) + t(D / 2, my + 0.75, `${D} yd`, "middle");
  // the shooter, with an arrow away from the targets
  body += `<circle cx="0" cy="0" r="0.38" fill="${W_INK}"/>`;
  body += `<path d="M-0.65 0 L-1.55 0 M-1.2 -0.3 L-1.55 0 L-1.2 0.3" stroke="${W_INK}" stroke-width="0.09" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  body += t(-1.6, -1.8, "Start: back to the targets", "start", 800) + t(-1.6, -1.1, "hands above shoulders");
  return webSvg([-2, -2.5, D + 2 + 2.6 + 0.1, 2.5 + 2.5 + 1.5], body, "El Presidente setup from above: the shooter 10 yards from three targets 1 yard apart, back to the targets", fs);
}

// ---------------------------------------------------------------- B-27, FBI Q, B-8, zeroing grid
// Shapes only, so the page, the one-third size sheet, the six taped sheets and
// the poster all show the same drawing. Inches, centred on x = 0.

/** NRA B-8 ring diameters: NRA Precision Pistol Rules 4.7 and 4.8. Black to the 9 ring. */
export const b8Rings: [string, number][] = [["X", 1.695], ["10", 3.36], ["9", 5.54], ["8", 8], ["7", 11], ["6", 14.8], ["5", 19.68]];

/** B-27 rings, width × height. Measured from printed targets: the NRA gives
    no ring sizes we could find, so the pages say "about". */
export const b27Rings: [string, number, number][] = [["X", 2.2, 3.1], ["10", 4, 6], ["9", 7.9, 11.8], ["8", 11.8, 17.7], ["7", 15.7, 23.6]];

/** The FBI Q "bottle". Maker figures; printed ones differ by up to an inch. */
export const fbiQ = { widthIn: 12, heightIn: 26, headIn: 6, taperIn: 6, bodyIn: 14 };

type Shape = { ink: string; fill: string; sw: number };
const PRINT: Shape = { ink: INK, fill: "#e4e2dc", sw: 0.07 };
const WEB: Shape = { ink: W_INK, fill: W_PAPER, sw: 0.12 };

/** Rings centred on 0,0; with the silhouette (a sketch, not to a spec) or without. */
function b27Shape(s: Shape, silhouette: boolean) {
  const body = silhouette
    ? `<path d="M-2.4 -13.6 C-4.2 -15 -4.2 -21 0 -21 C4.2 -21 4.2 -15 2.4 -13.6 C2.6 -12.4 8.6 -11.6 9.6 -9.6 C10.4 -8 10.6 -2 10.4 4 L9.4 24 L-9.4 24 L-10.4 4 C-10.6 -2 -10.4 -8 -9.6 -9.6 C-8.6 -11.6 -2.6 -12.4 -2.4 -13.6 Z" fill="${s.fill}" stroke="${s.ink}" stroke-width="${s.sw}"/>`
    : "";
  const rings = [...b27Rings].reverse().map(([k, w, h]) =>
    `<ellipse rx="${f(w / 2)}" ry="${f(h / 2)}" fill="${k === "10" ? W_WHITE_HEX : "none"}" stroke="${s.ink}" stroke-width="${k === "X" ? s.sw * 0.7 : s.sw}"/>`).join("");
  const label = (t: string, y: number, size = 1) => `<text y="${f(y)}" text-anchor="middle" dominant-baseline="central" font-size="${size}" font-weight="800" fill="${s.ink}">${t}</text>`;
  return body + rings + label("X", 0, 0.9) + label("10", 2.25, 0.8) + label("9", 4.4) + label("8", 7.3) + label("7", 10.3);
}

/** The bottle, centred on x = 0 with its top at y = 0. */
function fbiQShape(s: Shape) {
  const { widthIn: w, heightIn: h, headIn: head, taperIn: t } = fbiQ;
  const p: [number, number][] = [[-head / 2, 0], [head / 2, 0], [head / 2, head], [w / 2, head + t], [w / 2, h], [-w / 2, h], [-w / 2, head + t], [-head / 2, head]];
  return `<polygon points="${pts(p)}" fill="${s.fill}" stroke="${s.ink}" stroke-width="${s.sw}" stroke-linejoin="round"/>`;
}

/** Our own plain silhouette: head, shoulders, two chest circles and a head
    oval. Centred on x = 0, top at y = 0. */
export const silhouette = { widthIn: 15, heightIn: 26, chestIn: 8, centerIn: 4, chestY: 15 };
function silhouetteShape(s: Shape) {
  const { heightIn: h, chestIn, centerIn, chestY } = silhouette;
  const line = `fill="${W_WHITE_HEX}" stroke="${s.ink}" stroke-width="${s.sw}"`;
  return `<path d="M-1.9 7.6 C-3.9 6.2 -3.6 0 0 0 C3.6 0 3.9 6.2 1.9 7.6 C2 9 6.6 9 7.1 11.4 C7.5 13.2 7.5 15.5 7.5 17.5 L6.7 ${h} L-6.7 ${h} L-7.5 17.5 C-7.5 15.5 -7.5 13.2 -7.1 11.4 C-6.6 9 -2 9 -1.9 7.6 Z" fill="${s.fill}" stroke="${s.ink}" stroke-width="${s.sw}" stroke-linejoin="round"/>
    <ellipse cy="3.9" rx="1.5" ry="2" ${line}/><circle cy="${chestY}" r="${chestIn / 2}" ${line}/><circle cy="${chestY}" r="${centerIn / 2}" ${line}/>`;
}

const W_WHITE_HEX = "#fff";
const shapeSvg = (vb: [number, number, number, number], width: string, height: string, body: string, title: string) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb.map(f).join(" ")}" width="${width}" height="${height}" role="img" aria-label="${title}" font-family="-apple-system, Helvetica, Arial, sans-serif"><title>${title}</title>${body}</svg>`;

/** A silhouette target that is bigger than a sheet of paper, for the PDFs. */
export const bigTargets = {
  "b27-target": {
    name: "B-27",
    source: "Ring sizes measured from printed B-27 targets, so treat them as close, not exact",
    notice: "Not affiliated with the NRA",
    note: "Scoring rings only.",
    shape: () => b27Shape(PRINT, false),
    poster: () => b27Shape(PRINT, true),
    /** Where the middle of the target sits, down from its own top. */
    widthIn: 15.7,
    heightIn: 23.6,
    midY: 0,
    posterMidY: -3.6,
  },
  "fbi-q-target": {
    name: "FBI Q",
    source: "Sizes from target makers; printed ones differ by up to an inch",
    notice: "Not affiliated with the FBI",
    note: "A hit inside the line counts.",
    shape: () => fbiQShape(PRINT),
    poster: () => fbiQShape(PRINT),
    widthIn: fbiQ.widthIn,
    heightIn: fbiQ.heightIn,
    midY: fbiQ.heightIn / 2,
    posterMidY: fbiQ.heightIn / 2,
  },
  "silhouette-target": {
    name: "Silhouette",
    source: "ZeroPoint's own drawing, not a copy of any maker's target",
    notice: "Practice target",
    note: "Aim for the middle circle.",
    shape: () => silhouetteShape(PRINT),
    poster: () => silhouetteShape(PRINT),
    widthIn: silhouette.widthIn,
    heightIn: silhouette.heightIn,
    midY: silhouette.heightIn / 2,
    posterMidY: silhouette.heightIn / 2,
  },
};
export type BigTarget = keyof typeof bigTargets;

/** One third size: a distance in yards becomes the same number of feet. */
export function thirdSizeSvg(key: BigTarget) {
  const t = bigTargets[key];
  const w = t.widthIn + 0.4;
  const h = t.heightIn + 0.4;
  return shapeSvg([-w / 2, t.midY - h / 2, w, h], `${f(w / 3)}in`, `${f(h / 3)}in`, t.shape(), `${t.name} target, one third size`);
}

/** One of six 8" × 10" tiles, two across and three down, that make the full size. */
export const tile = { w: 8, h: 10, cols: 2, rows: 3 };
export function tileSvg(key: BigTarget, col: number, row: number) {
  const t = bigTargets[key];
  const x = -tile.w * (tile.cols / 2) + col * tile.w;
  const y = t.midY - (tile.h * tile.rows) / 2 + row * tile.h;
  return shapeSvg([x, y, tile.w, tile.h], `${tile.w}in`, `${tile.h}in`, t.shape(), `${t.name} target, part ${row * tile.cols + col + 1} of 6`);
}

/** Full size on one 24" × 36" sheet. */
export const posterSize = { w: 24, h: 36 };
export function posterSvg(key: BigTarget) {
  const t = bigTargets[key];
  return shapeSvg([-posterSize.w / 2, t.posterMidY - posterSize.h / 2, posterSize.w, posterSize.h], `${posterSize.w}in`, `${posterSize.h}in`, t.poster(), `${t.name} target, full size`);
}

/** The B-8 middle, rings X to 8, at full size on one Letter sheet. Centre at 4.25, 4.75. */
export function b8Svg() {
  const ring = (d: number, fill: string, stroke: string) => `<circle cx="4.25" cy="4.75" r="${f(d / 2)}" fill="${fill}" stroke="${stroke}" stroke-width="0.02"/>`;
  const [x, ten, nine, eight] = b8Rings.map((r) => r[1]);
  const label = (t: string, r: number, fill: string) => [-1, 1].map((s) => `<text x="${f(4.25 + s * r)}" y="4.75" text-anchor="middle" dominant-baseline="central" font-size="0.3" fill="${fill}">${t}</text>`).join("");
  return shapeSvg([0, 0, 8.5, 9], "8.5in", "9in", ring(eight, "#fff", INK) + ring(nine, "#111", "#111") + ring(ten, "none", "#fff") + ring(x, "none", "#fff") + label("8", 3.4, INK) + label("9", 2.22, "#fff") + label("10", 1.26, "#fff") + `<text x="4.25" y="4.75" text-anchor="middle" dominant-baseline="central" font-size="0.3" fill="#fff">X</text>`, "B-8 target middle, rings X to 8, full size");
}

/** A 1" grid, 7" × 7", with a 1" aiming square: count squares to count inches. */
export function zeroGridSvg(web = false) {
  const ink = web ? W_INK : INK;
  const line = web ? W_LINE : "#b9b6ad";
  let body = "";
  for (let i = -3.5; i <= 3.5; i++) body += `<path d="M${i} -3.5V3.5M-3.5 ${i}H3.5" stroke="${line}" stroke-width="0.02" fill="none"/>`;
  body += `<path d="M0 -3.5V-0.5M0 0.5V3.5M-3.5 0H-0.5M0.5 0H3.5" stroke="${ink}" stroke-width="0.03" fill="none"/><rect x="-0.5" y="-0.5" width="1" height="1" fill="${web ? W_ORANGE : ink}"/>`;
  if (web) return webSvg([-3.6, -3.6, 7.2, 7.2], body, "Zeroing target: a grid of 1 inch squares with a 1 inch square to aim at", 0.4);
  return shapeSvg([-3.55, -3.55, 7.1, 7.1], "7.1in", "7.1in", body, "Zeroing target: a grid of 1 inch squares with a 1 inch square to aim at");
}

export function b27WebSvg() {
  const d: WDim = { font: 1.5, tick: 0.5, sw: 0.12, gap: 0.6 };
  return webSvg([-12.6, -23, 33.4, 51], b27Shape(WEB, true) + wdim(11.8, -11.8, 11.8, 11.8, `23.6" 7 ring`, "right", d) + wdim(-7.85, 25.6, 7.85, 25.6, `15.7"`, "below", d), "B-27 target: a silhouette with oval X, 10, 9, 8 and 7 rings", 1.5);
}

export function fbiQWebSvg() {
  const d: WDim = { font: 1.3, tick: 0.45, sw: 0.1, gap: 0.5 };
  return webSvg([-9.4, -2.8, 20.4, 31.6], fbiQShape(WEB) + wdim(-3, -0.9, 3, -0.9, `6"`, "above", d) + wdim(7.2, 0, 7.2, 26, `26"`, "right", d) + wdim(-6, 26.9, 6, 26.9, `12"`, "below", d) + wdim(-4.2, 0, -4.2, 6, `6"`, "left", d), "FBI Q target: a bottle outline about 26 inches tall and 12 inches wide, with a 6 inch head", 1.3);
}

export function b8WebSvg() {
  const r = (k: string) => b8Rings.find((x) => x[0] === k)![1] / 2;
  const c = (k: string, fill: string, stroke: string) => `<circle r="${f(r(k))}" fill="${fill}" stroke="${stroke}" stroke-width="0.04"/>`;
  const t = (k: string, y: number, fill: string) => `<text y="${f(y)}" text-anchor="middle" dominant-baseline="central" font-weight="800" fill="${fill}">${k}</text>`;
  const d: WDim = { font: 0.44, tick: 0.15, sw: 0.035, gap: 0.18 };
  return webSvg([-4.2, -4.2, 8.4, 9.5], c("8", W_WHITE, W_INK) + c("9", W_INK, W_INK) + c("10", "none", W_WHITE) + c("X", "none", W_WHITE) + t("X", 0, W_WHITE) + t("10", 1.27, W_WHITE) + t("9", 2.22, W_WHITE) + t("8", 3.38, W_INK) + wdim(-4, 4.4, 4, 4.4, `8" across the 8 ring`, "below", d), "B-8 target middle: X, 10 and 9 rings in black, 8 ring in white, 8 inches across", 0.44);
}

export function silhouetteWebSvg() {
  const d: WDim = { font: 1.3, tick: 0.45, sw: 0.1, gap: 0.5 };
  const { widthIn: w, heightIn: h } = silhouette;
  return webSvg([-10, -1, 24, 31], silhouetteShape(WEB) + wdim(9, 0, 9, h, `${h}"`, "right", d) + wdim(-w / 2, h + 1.2, w / 2, h + 1.2, `${w}"`, "below", d), `Silhouette practice target, ${h} inches tall and ${w} wide, with 8 inch and 4 inch circles on the chest`, 1.3);
}

// ---------------------------------------------------------------- One-sheet targets
// Each prints at real size on one Letter sheet and fits a 7.5" wide box. The
// gallery shows the same drawing, scaled down. Inches.

type Sheet = { w: number; h: number; title: string; body: () => string };
const txt = (x: number, y: number, t: string, size: number, fill = INK, weight = 700) =>
  `<text x="${f(x)}" y="${f(y)}" text-anchor="middle" dominant-baseline="central" font-size="${size}" font-weight="${weight}" fill="${fill}">${t}</text>`;
const grid = (w: number, h: number) => {
  let g = "";
  for (let x = 0; x <= w; x++) g += `M${x} 0V${h}`;
  for (let y = 0; y <= h; y++) g += `M0 ${y}H${w}`;
  return `<path d="${g}" stroke="#b9b6ad" stroke-width="0.015" fill="none"/>`;
};
const disc = (x: number, y: number, d: number, fill: string, stroke = INK, sw = 0.02) => `<circle cx="${f(x)}" cy="${f(y)}" r="${f(d / 2)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`;

/** Ring diameters of our bullseye, 10 to 6. Black to the 8 ring. */
export const bullseyeRings: [number, number][] = [[10, 1.5], [9, 3], [8, 4.5], [7, 6], [6, 7.5]];

/** Where a 25-yard group should land, inches under the aiming point. 50, 100
    and 200: Shooting Illustrated's table. 36: our own calculation. */
export const zeroAt25: [zero: number, low: number][] = [[36, 0.7], [50, 1.2], [100, 1.6], [200, 1.4]];

export const sheets = {
  "bullseye-target": {
    w: 7.5, h: 7.5, title: "Bullseye target: rings 10 to 6, black in the middle",
    body: () => {
      const black = 4.5;
      const rings = [...bullseyeRings].reverse().map(([, d]) => disc(3.75, 3.75, d, d === black ? "#111" : d > black ? "#fff" : "none", d < black ? "#fff" : INK)).join("");
      return rings + bullseyeRings.map(([k, d]) => txt(3.75, 3.75 + (k === 10 ? 0 : d / 2 - 0.375), String(k), 0.26, d <= black ? "#fff" : INK)).join("");
    },
  },
  "five-bullseye-target": {
    w: 7.5, h: 7.7, title: "Five small bullseyes on one sheet",
    body: () => [[1.3, 1.3], [6.2, 1.3], [3.75, 3.85], [1.3, 6.4], [6.2, 6.4]].map(([x, y], i) =>
      disc(x, y, 2.5, "#fff") + disc(x, y, 1.75, "#fff") + disc(x, y, 1, "#111", "#111") + txt(x, y, String(i + 1), 0.36, "#fff")).join(""),
  },
  "rifle-sight-in-target": {
    w: 7, h: 8, title: "Sight-in target: a grid of 1 inch squares with a 2 inch diamond",
    body: () => grid(7, 8) + `<path d="M3.5 0V3M3.5 5V8M0 4H2.5M4.5 4H7" stroke="${INK}" stroke-width="0.03"/><path d="M3.5 3L4.5 4L3.5 5L2.5 4Z" fill="#111"/><path d="M3.5 3.6L3.9 4L3.5 4.4L3.1 4Z" fill="#fff"/>`,
  },
  "rifle-25-yard-zero-target": {
    w: 7.4, h: 7.4, title: "25 yard zero target: four aiming squares, each with a circle where the group should land",
    body: () => zeroAt25.map(([z, low], i) => {
      const cx = 1.85 + (i % 2) * 3.7;
      const cy = 1.35 + Math.floor(i / 2) * 3.7;
      return `<rect x="${f(cx - 1.75)}" y="${f(cy - 1.25)}" width="3.5" height="3.5" rx="0.08" fill="#fff" stroke="#b9b6ad" stroke-width="0.015"/><path d="M${f(cx - 1.2)} ${f(cy)}H${f(cx + 1.2)}M${f(cx)} ${f(cy - 0.7)}V${f(cy)}" stroke="${INK}" stroke-width="0.015"/><rect x="${f(cx - 0.25)}" y="${f(cy - 0.25)}" width="0.5" height="0.5" fill="#111"/>${disc(cx, cy + low, 0.8, "none", INK, 0.03)}<circle cx="${f(cx)}" cy="${f(cy + low)}" r="0.03" fill="${INK}"/>${txt(cx, cy - 0.98, `${z}-yard zero`, 0.22)}${txt(cx + 1.08, cy + low, `${low}" low`, 0.16, MUTED, 400)}`;
    }).join(""),
  },
  "tic-tac-toe-target": {
    w: 7.2, h: 7.2, title: "Tic-tac-toe target: nine squares with a circle in each",
    body: () => Array.from({ length: 9 }, (_, i) => disc(1.2 + (i % 3) * 2.4, 1.2 + Math.floor(i / 3) * 2.4, 1.6, "#fff") + disc(1.2 + (i % 3) * 2.4, 1.2 + Math.floor(i / 3) * 2.4, 0.45, "#de5412", "#de5412")).join("") + `<path d="M2.4 0V7.2M4.8 0V7.2M0 2.4H7.2M0 4.8H7.2" stroke="${INK}" stroke-width="0.08" stroke-linecap="round"/>`,
  },
} satisfies Record<string, Sheet>;
export type SheetTarget = keyof typeof sheets;

/** A one-sheet target at real size, or `thumb` for the page. */
export function sheetSvg(key: SheetTarget, thumb = false) {
  const t: Sheet = sheets[key];
  const pad = 0.03;
  return shapeSvg([-pad, -pad, t.w + 2 * pad, t.h + 2 * pad], thumb ? "100%" : `${f(t.w + 2 * pad)}in`, thumb ? "100%" : `${f(t.h + 2 * pad)}in`, t.body(), t.title);
}
