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

export function idpaTargetSvg(o: Opts) {
  const W = idpaTarget.scoringW;
  const cx = W / 2;
  const hx0 = cx - 3;
  const hx1 = cx + 3;
  // Scoring outline (perforation): head, shoulders (2" × 3" bevel), sides, 5" bottom bevel.
  const outline: [number, number][] = [
    [hx0, 0], [hx1, 0], [hx1, 6], [W - 2, 6], [W, 9], [W, 25], [cx + 6, 30], [cx - 6, 30], [0, 25], [0, 9], [2, 6], [hx0, 6],
  ];
  // -1 zone: 12" wide, 10" straight sides, 5" lower bevel, 6" bottom.
  const minusOne: [number, number][] = [
    [hx0, 6], [hx1, 6], [cx + 6, 9], [cx + 6, 19], [cx + 3, 24], [cx - 3, 24], [cx - 6, 19], [cx - 6, 9],
  ];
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

export function uspsaTargetSvg(o: Opts) {
  const outline: [number, number][] = [[15, 0], [30, 0], [30, 15], [40, 15], [45, 20], [45, 60], [37.5, 75], [7.5, 75], [0, 60], [0, 20], [5, 15], [15, 15]];
  const cZone: [number, number][] = [[15, 15], [7.5, 20], [7.5, 48], [12.5, 60], [32.5, 60], [37.5, 48], [37.5, 20], [30, 15]];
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
      ${d(46.5, 20, 46.5, 60, `17.72" (45)`, "right")}
      <text x="22.5" y="${75 + 3}" text-anchor="middle" font-size="1.55" fill="${MUTED}">0.20" (0.5 cm) non-scoring border · inches (cm)</text>`;
  }
  return svg(vb, `<g font-size="1.55">${body}</g>`, o, "USPSA target with A, C and D scoring zones and dimensions", uspsaTarget.widthIn);
}
