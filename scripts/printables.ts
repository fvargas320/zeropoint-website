// Builds the free printable PDFs in public/printables/ from the same SVG and
// rules data the guide pages use, so the page and the PDF never disagree.
//
//   node scripts/printables.ts            (all)
//   node scripts/printables.ts dot-torture-target   (just that one)
//
// Needs Google Chrome (headless print to PDF). Re-run when a target
// dimension, class band or peak time changes, and commit the PDFs.
import { execFileSync } from "node:child_process";
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import QRCode from "qrcode";
import { idpaTargetSvg, uspsaTargetSvg, idpaTarget, uspsaTarget, dotTorture, dotTortureSvg, elPresidente, elPresidenteSvg, b8Svg, bigTargets, posterSize, posterSvg, thirdSizeSvg, tile, tileSvg, zeroGridSvg, sheetSvg, type BigTarget, type SheetTarget } from "../lib/diagrams.ts";
import { funTargets } from "../content/targets.ts";
import { scsaRules, uspsaRules } from "../content/rules.ts";
import { clicksPerInch, zeroDistances } from "../content/red-dot.ts";
import { hitsToPass, illinois, newJersey, totalRounds } from "../content/carry-tests.ts";

const CHROME = process.env.CHROME ?? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const OUT = path.join(process.cwd(), "public/printables");
const SITE = "zeropointlog.com";

const css = `
  * { box-sizing: border-box; margin: 0; }
  body { font-family: -apple-system, "Helvetica Neue", Arial, sans-serif; color: #161614; }
  .sheet { position: relative; display: flex; flex-direction: column; break-after: page; }
  .sheet:last-child { break-after: auto; }
  h1 { font-size: 22pt; letter-spacing: -0.02em; }
  h2 { font-size: 13pt; margin-top: 14pt; }
  p, li, td, th { font-size: 10pt; line-height: 1.4; }
  .muted { color: #55564d; }
  .foot { position: absolute; left: 0.5in; right: 0.5in; bottom: 0.3in; display: flex; align-items: flex-end; justify-content: space-between; gap: 18pt; font-size: 7.5pt; color: #55564d; }
  .foot .app { display: flex; align-items: center; gap: 8pt; color: #161614; font-size: 8.5pt; line-height: 1.35; }
  .foot .app b { font-size: 9.5pt; }
  .corner-app { position: absolute; top: 1.45in; left: 0.4in; display: flex; align-items: center; gap: 6pt; font-size: 7.5pt; line-height: 1.3; color: #161614; }
  .foot .credit { display: flex; flex-direction: column; align-items: flex-end; gap: 2pt; text-align: right; }
  table { border-collapse: collapse; width: 100%; margin-top: 8pt; font-variant-numeric: tabular-nums; }
  th, td { border-bottom: 0.75pt solid #dcdad4; padding: 4pt 5pt; text-align: left; }
  thead th { color: #55564d; }
  svg { display: block; }
  .scan { position: absolute; display: grid; justify-items: end; gap: 2pt; text-align: right; font-size: 7.5pt; line-height: 1.25; }
  .tight th, .tight td { padding: 2pt 4pt; font-size: 8pt; }
`;

function html(pages: string[], pageSize: string) {
  return `<!doctype html><html><head><meta charset="utf-8"><style>@page { size: ${pageSize}; margin: 0; } ${css}</style></head><body>${pages.join("")}</body></html>`;
}

/** Names given on the command line print only those PDFs. */
const only = process.argv.slice(2);

function print(name: string, doc: string) {
  if (only.length && !only.includes(name)) return;
  const dir = mkdtempSync(path.join(tmpdir(), "zp-printables-"));
  const file = path.join(dir, `${name}.html`);
  writeFileSync(file, doc);
  // Headless Chrome now and then exits non-zero on a good page; try again.
  for (let attempt = 1; ; attempt++) {
    try {
      execFileSync(CHROME, ["--headless=new", "--disable-gpu", `--user-data-dir=${path.join(dir, `profile-${attempt}`)}`, "--no-pdf-header-footer", `--print-to-pdf=${path.join(OUT, `${name}.pdf`)}`, `file://${file}`], { stdio: "ignore" });
      break;
    } catch (e) {
      if (attempt >= 4) throw e;
    }
  }
  rmSync(dir, { recursive: true, force: true });
  console.log(`public/printables/${name}.pdf`);
}

/** A QR code to the app (/dl keeps the printable as the campaign). */
const qr = (campaign: string) =>
  QRCode.toString(`https://www.${SITE}/dl?c=${encodeURIComponent(`printable_${campaign}`)}`, { type: "svg", margin: 1, errorCorrectionLevel: "M", color: { dark: "#161614", light: "#fff" } });

/** Footer: the app QR and line on the left of the source and site credit. */
const foot = async (source: string, campaign: string, notice = "Not affiliated with USPSA, IDPA, SCSA or PractiScore") =>
  `<div class="foot">
    <div class="app">${(await qr(campaign)).replace("<svg", '<svg width="0.75in" height="0.75in"')}<div><b>Track your scores in ZeroPoint</b><br>Free on iPhone and Android. Scan to get the app.</div></div>
    <div class="credit"><span>${source}</span><span>Free from ${SITE} · ${notice}</span></div>
  </div>`;

/** Page 1: the dimensioned diagram on Letter. Page 2: the target at full
    size on a page cut to the target (print shops and plotters). Chrome
    prints each named @page at its own size. */
async function targetPdf(name: string, title: string, intro: string, source: string, diagram: string, full: string, w: number, h: number) {
  const doc = `<!doctype html><html><head><meta charset="utf-8"><style>
    @page letter { size: 8.5in 11in; margin: 0; }
    @page full { size: ${w}in ${h}in; margin: 0; }
    ${css}
  </style></head><body>
    <section class="sheet" style="page:letter;width:8.5in;height:11in;padding:0.5in 0.55in 1.35in">
      <h1>${title}</h1>
      <p class="muted" style="margin-top:4pt">${intro} Page 2 is the target at full size.</p>
      <div style="flex:1;display:flex;align-items:center;justify-content:center;margin-top:10pt">${diagram}</div>
      ${await foot(source, name)}
    </section>
    <section class="sheet" style="page:full;width:${w}in;height:${h}in">${full}</section>
  </body></html>`;
  print(name, doc);
}

mkdirSync(OUT, { recursive: true });

await targetPdf(
  "uspsa-target-dimensions",
  "USPSA target: scoring zones and dimensions",
  `Drawn to scale from the USPSA Competition Rules, ${uspsaTarget.edition}, Appendix B. Measurements in inches (cm).`,
  uspsaTarget.source,
  uspsaTargetSvg({ width: "7.2in", labels: true }),
  uspsaTargetSvg({ width: `${uspsaTarget.widthIn}in`, labels: false, actualSize: true }),
  uspsaTarget.widthIn,
  uspsaTarget.heightIn,
);

await targetPdf(
  "idpa-target-dimensions",
  "IDPA target: scoring zones and dimensions",
  `Drawn to scale from the IDPA Rulebook ${idpaTarget.edition}. Measurements in inches.`,
  idpaTarget.source,
  idpaTargetSvg({ width: "6.6in", labels: true }),
  idpaTargetSvg({ width: `${idpaTarget.widthIn}in`, labels: false, actualSize: true }),
  idpaTarget.widthIn,
  idpaTarget.heightIn,
);

// USPSA classification chart: class bands and how the average is worked out.
{
  const bands = uspsaRules.classBands;
  const c = uspsaRules.classification;
  const rows = bands
    .map(([k, min], i) => `<tr><td><b>${uspsaRules.classNames[k]}</b></td><td>${i === 0 ? `${min}% and up` : `${min}% to under ${bands[i - 1][1]}%`}</td></tr>`)
    .join("");
  print(
    "uspsa-classification-chart",
    html(
      [
        `<section class="sheet" style="width:8.5in;height:11in;padding:0.6in 0.6in 1.4in">
          <h1>USPSA classification chart</h1>
          <p class="muted" style="margin-top:4pt">Classes and classifier percentages, ${uspsaRules.classificationSource.edition}.</p>
          <table style="margin-top:16pt"><thead><tr><th>Class</th><th>Classifier average</th></tr></thead><tbody>${rows}</tbody></table>
          <h2>How your class is worked out</h2>
          <ul style="margin-top:6pt;padding-left:14pt">
            <li>Your class is the average of your best ${c.bestOf} classifier percentages out of your most recent ${c.mostRecent}.</li>
            <li>Your first class uses the best ${c.initialBestOf} of your most recent ${c.initialMostRecent}. You need at least ${c.minValid} classifiers.</li>
            <li>A single score counts at most ${c.ceiling}%.</li>
            <li>A score more than ${c.flagMargin}% above your current class is held for review.</li>
            <li>Your class never goes down.</li>
          </ul>
          <h2>Your classifiers</h2>
          <table><thead><tr><th style="width:18%">Date</th><th style="width:22%">Classifier</th><th>Division</th><th style="width:16%">Hit factor</th><th style="width:16%">Percent</th></tr></thead>
          <tbody>${Array.from({ length: 10 }, () => "<tr><td>&nbsp;</td><td></td><td></td><td></td><td></td></tr>").join("")}</tbody></table>
          ${await foot(uspsaRules.classificationSource.url, "uspsa-classification-chart")}
        </section>`,
      ],
      "8.5in 11in",
    ),
  );
}

// Steel Challenge classification chart: peak times per division and stage.
{
  const head = scsaRules.stages.map((s) => `<th>${s.code.replace("SC-", "")}<br><span class="muted" style="font-weight:400">${s.name}</span></th>`).join("");
  const rows = scsaRules.divisions
    .map((d) => `<tr><td><b>${d.code}</b></td>${scsaRules.stages.map((s) => `<td>${scsaRules.peaks[d.code]?.[s.code]?.toFixed(2) ?? "—"}</td>`).join("")}</tr>`)
    .join("");
  const bands = scsaRules.classBands
    .map(([k, min], i) => `<tr><td><b>${scsaRules.classNames[k]}</b></td><td>${i === 0 ? `${min}% and up` : `${min}% to under ${scsaRules.classBands[i - 1][1]}%`}</td></tr>`)
    .join("");
  print(
    "steel-challenge-classification-chart",
    html(
      [
        `<section class="sheet" style="width:11in;height:8.5in;padding:0.4in 0.45in 1.2in;font-size:8pt">
          <h1>Steel Challenge classification chart</h1>
          <p class="muted" style="margin-top:4pt">Peak times in seconds, effective ${scsaRules.peaksEffective}. Classification % = sum of the peak times for the stages you shot ÷ sum of your best times on those stages × 100.</p>
          <table class="tight" style="margin-top:8pt"><thead><tr><th>Division</th>${head}</tr></thead><tbody>${rows}</tbody></table>
          <div style="display:flex;gap:24pt;margin-top:8pt">
            <table class="tight" style="width:40%"><thead><tr><th>Class</th><th>Classification %</th></tr></thead><tbody>${bands}</tbody></table>
            <p class="muted" style="flex:1;font-size:8.5pt">${scsaRules.classification.summary}</p>
          </div>
          ${await foot(scsaRules.source, "steel-challenge-classification-chart")}
        </section>`,
      ],
      "11in 8.5in",
    ),
  );
}

// Dot Torture: the target itself, one US Letter page at actual size (dots 2").
print(
  "dot-torture-target",
  html([`<section class="sheet" style="width:${dotTorture.widthIn}in;height:${dotTorture.heightIn}in">${dotTortureSvg({ width: `${dotTorture.widthIn}in`, labels: true, actualSize: true })}<div class="corner-app">${(await qr("dot-torture-target")).replace("<svg", '<svg width="0.6in" height="0.6in"')}<div><b>Track your scores in ZeroPoint</b><br>Scan to get the app.</div></div></section>`], "8.5in 11in"),
);

// El Presidente: the setup from above, the steps, and a log for runs.
{
  const e = elPresidente;
  print(
    "el-presidente-setup",
    html(
      [
        `<section class="sheet" style="width:8.5in;height:11in;padding:0.5in 0.6in 1.35in">
          <h1>El Presidente: setup sheet</h1>
          <p class="muted" style="margin-top:4pt">${e.rounds} rounds · 3 targets ${e.spacingYd} yd apart at ${e.distanceYd} yd · par ${e.parSeconds} s with every hit in the A zone (12 s revolver).</p>
          <div style="display:flex;justify-content:center;margin-top:10pt">${elPresidenteSvg({ width: "3.3in", labels: true })}</div>
          <h2>Steps</h2>
          <ol style="margin-top:4pt;padding-left:14pt">
            <li>Stand ${e.distanceYd} yards from the targets, facing away. Gun holstered, hands above your shoulders.</li>
            <li>On the beep, turn, draw, and fire 2 shots on each target.</li>
            <li>Reload, then fire 2 more on each target. Stop the time on the 12th shot.</li>
            <li>Clean run: all ${e.rounds} hits in the A zone, under ${e.parSeconds} seconds.</li>
          </ol>
          <h2>Your runs</h2>
          <table><thead><tr><th style="width:18%">Date</th><th style="width:16%">Time (s)</th><th style="width:16%">A hits / 12</th><th style="width:14%">Clean?</th><th>Notes</th></tr></thead>
          <tbody>${Array.from({ length: 6 }, () => "<tr><td>&nbsp;</td><td></td><td></td><td></td><td></td></tr>").join("")}</tbody></table>
          ${await foot(e.source, "el-presidente-setup")}
        </section>`,
      ],
      "8.5in 11in",
    ),
  );
}

// Carry permit shooting tests: the course, then a score sheet for practice runs.
for (const t of [newJersey, illinois]) {
  const total = totalRounds(t);
  const name = `${t.key}-carry-test-score-sheet`;
  print(
    name,
    html(
      [
        `<section class="sheet" style="width:8.5in;height:11in;padding:0.5in 0.6in 1.35in">
          <h1>${t.state} carry permit: practice score sheet</h1>
          <p class="muted" style="margin-top:4pt">${total} rounds on the ${t.target}. You need ${hitsToPass(t)} hits (${t.passPercent}%) to pass.</p>
          <h2>The test</h2>
          <table><thead><tr><th>Distance</th><th>Rounds</th></tr></thead>
          <tbody>${t.stages.map((s) => `<tr><td><b>${s.yards} yards</b></td><td>${s.rounds}</td></tr>`).join("")}</tbody></table>
          <h2>Your practice runs</h2>
          <table><thead><tr><th style="width:17%">Date</th>${t.stages.map((s) => `<th>${s.yards} yd<br><span class="muted" style="font-weight:400">of ${s.rounds}</span></th>`).join("")}<th style="width:13%">Total<br><span class="muted" style="font-weight:400">of ${total}</span></th><th style="width:13%">Pass?<br><span class="muted" style="font-weight:400">${hitsToPass(t)} or more</span></th></tr></thead>
          <tbody>${Array.from({ length: 12 }, () => `<tr><td style="height:24pt">&nbsp;</td>${t.stages.map(() => "<td></td>").join("")}<td></td><td></td></tr>`).join("")}</tbody></table>
          <p class="muted" style="margin-top:10pt">For practice only. Your instructor runs and scores the real test. Rules change, so check with the state first.</p>
          ${await foot(`${SITE}/drills/${t.page}`, name, `Not affiliated with the State of ${t.state}`)}
        </section>`,
      ],
      "8.5in 11in",
    ),
  );
}

// B-27 and FBI Q: too big for one sheet, so three versions each. One third size
// on one sheet, full size on six taped sheets, and full size on one 24" × 36".
for (const key of Object.keys(bigTargets) as BigTarget[]) {
  const t = bigTargets[key];
  print(
    `${key}-one-sheet`,
    html(
      [
        `<section class="sheet" style="width:8.5in;height:11in;padding:0.4in 0.5in 1.1in;align-items:center">
          <div style="align-self:stretch"><h1 style="font-size:18pt">${t.name} target, one third size</h1>
          <p class="muted" style="margin-top:2pt">For dry practice, with an empty gun. Stand at feet instead of yards: 5 feet looks like 5 yards. ${t.note}</p></div>
          <div style="flex:1;display:flex;align-items:center;justify-content:center">${thirdSizeSvg(key)}</div>
          ${await foot(t.source, `${key}-one-sheet`, t.notice)}
        </section>`,
      ],
      "8.5in 11in",
    ),
  );
  const corner = `${(await qr(`${key}-full`)).replace("<svg", '<svg width="0.8in" height="0.8in"')}<b>Save your target<br>in ZeroPoint</b>`;
  const tiles = Array.from({ length: tile.rows * tile.cols }, (_, i) => {
    const col = i % tile.cols;
    const row = Math.floor(i / tile.cols);
    return `<section class="sheet" style="width:8.5in;height:11in">
      <div style="position:absolute;left:0.25in;top:0.5in;width:8in;height:10in;outline:0.75pt dashed #8a8880">${tileSvg(key, col, row)}</div>
      ${i === 5 ? `<div class="scan" style="right:0.35in;bottom:1.15in">${corner}</div>` : ""}
      <p class="muted" style="position:absolute;${col ? "right" : "left"}:0.35in;${row === 2 ? "bottom:0.58in" : "top:0.58in"};font-size:8pt;text-align:${col ? "right" : "left"}"><b>${t.name}, sheet ${i + 1} of 6</b><br>${["Top", "Middle", "Bottom"][row]} ${col ? "right" : "left"}${i === 0 ? `<br>Cut on the dashed line and tape.<span style="display:block;width:2in;margin-top:5pt;border-top:1.5pt solid #161614"></span>This line is 2 inches. If not,<br>print again at 100%.` : i === 5 ? `<br>Free from ${SITE}` : ""}</p>
    </section>`;
  });
  print(`${key}-six-sheets`, html(tiles, "8.5in 11in"));
  print(
    `${key}-poster`,
    html(
      [`<section class="sheet" style="width:${posterSize.w}in;height:${posterSize.h}in">${posterSvg(key)}<p class="muted" style="position:absolute;left:0.4in;top:0.4in;width:6.2in;font-size:12pt">${t.name} target, full size. Print on 24 × 36 inch paper at 100%. ${t.source}. Free from ${SITE}.</p><div class="scan" style="right:0.3in;bottom:0.3in;font-size:8pt">${corner.replace(/0\.8in/g, "1.1in")}</div></section>`],
      `${posterSize.w}in ${posterSize.h}in`,
    ),
  );
}

// B-8: the middle of the target, X to the 8 ring, fits one sheet at full size.
print(
  "b8-target",
  html(
    [
      `<section class="sheet" style="width:8.5in;height:11in">${b8Svg()}
        <p class="muted" style="position:absolute;left:0.5in;right:0.5in;top:9.02in;text-align:center;font-size:9pt">Date ____________ &nbsp; Distance ____________ &nbsp; Score ______ / 100</p>
        ${await foot("Ring sizes: NRA Precision Pistol Rules 4.8. Print at 100%: the outer ring is 8 inches", "b8-target", "Not affiliated with the NRA")}
      </section>`,
    ],
    "8.5in 11in",
  ),
);

// Red dot zeroing: a 1" grid and the clicks to turn.
print(
  "red-dot-zero-target",
  html(
    [
      `<section class="sheet" style="width:8.5in;height:11in;padding:0.4in 0.5in 1.15in;align-items:center">
        <div style="align-self:stretch"><h1 style="font-size:18pt">Red dot zeroing target</h1>
        <p class="muted" style="margin-top:2pt">Every square is 1 inch. Shoot 5, find the middle of the group, count squares to the center.</p></div>
        <div style="margin-top:8pt">${zeroGridSvg()}</div>
        <p style="margin-top:8pt"><b>Clicks per inch</b>, for a sight that moves 1 MOA a click: ${zeroDistances.map((y) => `<b>${clicksPerInch(y)}</b> at ${y} yd`).join(" &nbsp;·&nbsp; ")}</p>
        ${await foot("Print at 100%", "red-dot-zero-target", "Check your sight's manual")}
      </section>`,
    ],
    "8.5in 11in",
  ),
);

// One-sheet targets: a title, one line, the target at real size, the app QR.
const oneSheets: [key: SheetTarget, title: string, line: string, extra?: string][] = [
  ["bullseye-target", "Bullseye target", "Add up your rings. Ten shots make 100.", "Date ____________ &nbsp; Distance ____________ &nbsp; Score ______ / 100"],
  ["five-bullseye-target", "Five bullseyes", "Five shots on each. Compare guns, ammo or distances.", "Date ____________ &nbsp; Distance ____________ &nbsp; Gun ____________________"],
  ["rifle-sight-in-target", "Rifle sight-in target", "Every square is 1 inch. Shoot 3, find the middle of the group, count squares to the center.", "At 100 yards, 1 square is about 1 MOA: <b>4 clicks</b> on a ¼ MOA scope, <b>2 clicks</b> on a ½ MOA red dot."],
  ["rifle-25-yard-zero-target", "AR-15 zero target, for 25 yards", "Pick your zero. Aim at the square. Turn your sight until the group lands in the circle.", "To move a hit 1 inch at 25 yards: <b>8 clicks</b> at ½ MOA, <b>15 clicks</b> at ¼ MOA. Then confirm at the real distance."],
  ["tic-tac-toe-target", "Tic-tac-toe", "Two players, one shot a turn. First to hit three circles in a row wins.", "Take turns on one lane, and mark your hits with your initial."],
  ["battleship-target", "Battleship", "Hit every black dot to sink all five ships. Fewest shots wins.", "Player 1 ______ shots &nbsp;&nbsp; Player 2 ______ shots"],
];
const games: string[] = [];
for (const [key, title, line, extra] of oneSheets) {
  const zero = key === "rifle-25-yard-zero-target";
  const sheet = `<section class="sheet" style="width:8.5in;height:11in;padding:0.45in 0.5in 1.1in;align-items:center">
          <div style="align-self:stretch"><h1 style="font-size:18pt">${title}</h1><p class="muted" style="margin-top:2pt">${line}</p></div>
          <div style="margin-top:10pt">${sheetSvg(key)}</div>
          ${extra ? `<p style="margin-top:9pt;text-align:center">${extra}</p>` : ""}
          ${await foot(zero ? "For .223/5.56, 55 to 62 gr, 16 inch barrel, sight 2.5 to 3 inches over the bore" : "Print at 100%, not “fit to page”", key, "Follow your range's rules")}
        </section>`;
  if (key === "tic-tac-toe-target" || key === "battleship-target") games.push(sheet);
  print(key, html([sheet], "8.5in 11in"));
}

// Drawn targets: our own art on one sheet, with a one-line game.
const drawn: string[] = [];
for (const t of funTargets) {
  const art = readFileSync(`assets/print/fun/${t.slug}.jpg`).toString("base64");
  const key = `${t.slug}-target`;
  const sheet = `<section class="sheet" style="width:8.5in;height:11in;padding:0.45in 0.5in 1.1in;align-items:center">
          <div style="align-self:stretch"><h1 style="font-size:18pt">${t.name}</h1><p style="margin-top:2pt">${t.rule}</p></div>
          <img src="data:image/jpeg;base64,${art}" alt="" style="margin-top:6pt;width:6.88in;height:8.6in">
          ${await foot("Any paper size works", key, "Follow your range's rules")}
        </section>`;
  drawn.push(sheet);
  print(key, html([sheet], "8.5in 11in"));
}
print("fun-targets-pack", html([...drawn, ...games], "8.5in 11in"));
