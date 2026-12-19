import { GuidePage, GuideSection, GuideTable, HeroDiagram, guideMetadata } from "@/components/guides/guide-page";
import { TargetGallery } from "@/components/guides/target-gallery";
import { zeroTargets } from "@/content/targets";
import { sheetSvg } from "@/lib/diagrams";
import { rifleZeroGuide as guide } from "@/content/guides";

export const metadata = guideMetadata(guide);

export default function Page() {
  return (
    <GuidePage guide={guide} hero={<HeroDiagram svg={sheetSvg("rifle-25-yard-zero-target", true)} />}>
      <GuideSection title="Which zero should you pick?">
        <p>Not sure? 50 yards is a simple choice: you stay within about 2 inches of your aim out to 200 yards.</p>
        <GuideTable
          fit
          caption="Where an AR-15 hits"
          head={["Zero", "At 25 yd", "At 100 yd", "At 200 yd"]}
          rows={[
            ["36 yards", "0.7\" low", "3\" high", "4\" high"],
            ["50 yards", "1.2\" low", "1.6\" high", "1.1\" high"],
            ["100 yards", "1.6\" low", "0", "2.1\" low"],
            ["200 yards", "1.4\" low", "1.1\" high", "0"],
          ]}
          note="For .223 and 5.56, 55 to 62 grain, 16-inch barrel. The 36-yard row is our own calculation, rounded. Your ammo will differ a little."
        />
      </GuideSection>

      <GuideSection title="How do you zero at 25 yards?">
        <ol>
          <li><b>Set up.</b> Put the target at 25 yards and rest the rifle on a bag.</li>
          <li><b>Aim at the black square.</b> Use the box for the zero you want.</li>
          <li><b>Shoot three.</b> Find the middle of the group.</li>
          <li><b>Turn the sight.</b> Move the group into the circle, not onto the square.</li>
          <li><b>Confirm.</b> Shoot three more at the real distance.</li>
        </ol>
      </GuideSection>

      <GuideSection title="How many clicks move you 1 inch?">
        <GuideTable
          fit
          caption="Clicks for 1 inch"
          head={["Distance", "¼ MOA", "½ MOA", "1 MOA"]}
          rows={[25, 36, 50, 100].map((yd) => [`${yd} yards`, ...[0.25, 0.5, 1].map((moa) => String(Math.round(100 / (1.047 * yd * moa))))])}
          note="Most scopes are ¼ MOA a click. Most red dots are ½ or 1. It's printed on the turret or in the manual."
        />
      </GuideSection>

      <GuideSection title="Pick your zero target">
        <TargetGallery items={zeroTargets.map((t) => (t.guide?.endsWith(`/${guide.slug}`) ? { ...t, guide: undefined } : t))} />
      </GuideSection>
    </GuidePage>
  );
}
