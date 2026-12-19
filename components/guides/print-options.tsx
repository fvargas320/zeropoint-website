import type { BigTarget } from "@/lib/diagrams";
import { GuideSection, GuideTable } from "./guide-page";

/** How to print a target that is bigger than a sheet of paper. */
export function PrintOptions({ target, title }: { target: BigTarget; title: string }) {
  const pdf = (version: string, label: string) => <a key={version} href={`/printables/${target}-${version}.pdf`} download>{label}</a>;
  return (
    <GuideSection id="print" title={title}>
      <p>It&apos;s bigger than a normal sheet of paper, so pick one of these.</p>
      <GuideTable
        caption="Free PDFs"
        head={["Print it", "Paper", "Best for"]}
        rows={[
          [pdf("six-sheets", "Six sheets, taped"), "6 × Letter", "Full size, from a home printer"],
          [pdf("poster", "One big sheet"), "24\" × 36\"", "Full size, from a print shop"],
          [pdf("one-sheet", "One small sheet"), "1 × Letter", "Dry practice at home, one third size"],
        ]}
        note="Going through a lot of targets? A pack of ready-made ones saves the taping. Ours are drawn light to save ink."
      />
      <ol>
        <li><b>Print at 100%.</b> Turn off “fit to page”, or it comes out small.</li>
        <li><b>Check the 2-inch line.</b> It&apos;s on sheet 1. Measure it with a ruler.</li>
        <li><b>Cut and tape.</b> Cut on the dashed lines and tape the edges together.</li>
        <li><b>Back it with cardboard.</b> Paper alone tears.</li>
      </ol>
      <p><b>The small sheet:</b> stand at feet instead of yards. At 5 feet it looks like the full one at 5 yards. Use an empty gun, with no ammo in the room.</p>
    </GuideSection>
  );
}

/** How to print a target that fits one sheet. */
export function PrintSteps() {
  return (
    <GuideSection id="print" title="How do you print them?">
      <ol>
        <li><b>Print at 100%.</b> Turn off “fit to page”, so the sizes stay right.</li>
        <li><b>Use normal paper.</b> On a phone, open the PDF and tap Share, then Print.</li>
        <li><b>Back it with cardboard.</b> Paper alone tears.</li>
      </ol>
    </GuideSection>
  );
}
