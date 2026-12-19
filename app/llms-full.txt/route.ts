import { drills, drillsHub } from "@/content/drills";
import { guidePath, guides } from "@/content/guides";
import { idpaRules, powerFactorRules, scsaRules, uspsaRules } from "@/content/rules";
import { site } from "@/content/site";
import { tools } from "@/content/tools";

// Key facts from every guide and tool, for AI answer engines. Built from the
// same content the pages render, so it never drifts from them.
export const dynamic = "force-static";

const text = (a: unknown) => (typeof a === "string" ? a : "");

export function GET() {
  const out: string[] = [];
  out.push("# ZeroPoint: guides and tools, full facts", "");
  out.push(`> ZeroPoint is a shooting log app for iPhone and Android (${site.url}) for range days and USPSA, IDPA and Steel Challenge match shooters. These are the facts from its free guides, drill pages and calculators, each checked against the source named with it. Not affiliated with USPSA, IDPA, SCSA or PractiScore.`, "");

  out.push("## Guides", "");
  for (const g of guides) {
    out.push(`### ${g.h1}`, `URL: ${site.url}/guides/${g.slug}`, `Rules as of: ${g.rules}. Updated ${g.updated}.`, "", g.answer, "", ...g.points.map((x) => `- ${x}`), "");
    for (const f of g.faq) out.push(`- Q: ${f.q}`, `  A: ${text(f.a)}`);
    if (g.download) out.push(`- Printable: ${site.url}${g.download.href}`);
    out.push("");
  }

  out.push("## Pistol drills", "");
  for (const g of [drillsHub, ...drills]) {
    out.push(`### ${g.h1}`, `URL: ${site.url}${guidePath(g)}`, `Sources as of: ${g.rules}. Updated ${g.updated}.`, "", g.answer, "", ...g.points.map((x) => `- ${x}`), "");
    for (const f of g.faq) out.push(`- Q: ${f.q}`, `  A: ${text(f.a)}`);
    if (g.download) out.push(`- Printable: ${site.url}${g.download.href}`);
    out.push("");
  }

  out.push("## Tools", "");
  for (const t of tools) {
    out.push(`### ${t.h1}`, `URL: ${site.url}/tools/${t.slug}`, "");
    for (const e of t.explain) out.push(`- ${e.q} ${e.a}`);
    for (const f of t.faq) out.push(`- ${f.q} ${text(f.a)}`);
    out.push("");
  }

  out.push("## Reference data", "");
  out.push("### USPSA class bands (classifier average)");
  uspsaRules.classBands.forEach(([c, min], i) => out.push(`- ${uspsaRules.classNames[c]}: ${i === 0 ? `${min}% and up` : `${min}% to under ${uspsaRules.classBands[i - 1][1]}%`}`));
  out.push("", "### USPSA power factor by division (Competition Rules 2026-09)");
  for (const d of powerFactorRules.uspsa.divisions) out.push(`- ${d.name}: minor ${d.minor}; ${d.major ? `major ${d.major} (${d.majorNote})` : "minor only"}`);
  out.push("", "### IDPA minimum power factor by division (Rulebook 2026.2)");
  for (const d of powerFactorRules.idpa.divisions) out.push(`- ${d.name}: ${d.floor}`);
  out.push("", `### IDPA 5x5 classifier class times (effective ${idpaRules.classifiers.fiveByFive.effective}); at or under the time earns the class`);
  for (const d of idpaRules.divisions) out.push(`- ${d.code}: ${(idpaRules.classifiers.fiveByFive.thresholds[d.code] ?? []).map(([c, s]) => `${idpaRules.classNames[c]} ${s.toFixed(2)} s`).join(", ")}`);
  out.push("", `### Steel Challenge peak times in seconds (${scsaRules.peaksEffective})`);
  out.push(`Stages: ${scsaRules.stages.map((s) => `${s.code} ${s.name}`).join(", ")}`);
  for (const d of scsaRules.divisions) out.push(`- ${d.code} (${d.name}): ${scsaRules.stages.map((s) => scsaRules.peaks[d.code]?.[s.code]?.toFixed(2) ?? "—").join(", ")}`);
  out.push("", "### SCSA class bands");
  scsaRules.classBands.forEach(([c, min]) => out.push(`- ${scsaRules.classNames[c]}: ${min}% and up`));
  out.push("", "### Targets");
  out.push("- USPSA target (Appendix B1): 45 × 75 cm (17.72\" × 29.53\"); head 15 × 15 cm; head A 10 × 5 cm, 2.5 cm in from top and sides; lower A 15 × 28 cm, 5 cm below the shoulder line; C zone 30 cm wide; 0.5 cm non-scoring border. A 5, C 4/3, D 2/1 (major/minor); B scores as C.");
  out.push("- IDPA target (Rulebook 2026.2, p. 20): 18 1/8\" × 30 3/4\" overall, 17 3/8\" × 30\" scoring area, 3/8\" border; head 6\" × 6\" with a 4\" -0 circle; body 8\" -0 circle; -1 zone 12\" wide. -0, -1, -3; miss = 5 down; 1 s per point down.");
  out.push("");

  return new Response(out.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
