import { GuidePage, GuideSection, GuideTable, guideMetadata } from "@/components/guides/guide-page";
import styles from "@/components/guides/guides.module.css";
import { ItemListJsonLd } from "@/components/seo/app-json-ld";
import { carryGuides, drills, drillsHub as guide } from "@/content/drills";
import { guidePath } from "@/content/guides";

export const metadata = guideMetadata(guide);

export default function DrillsHub() {
  return (
    <GuidePage guide={guide}>
      <GuideSection title="The standard pistol drills">
        <GuideTable
          caption="Rounds, distance, target and standard"
          head={["Drill", "Rounds", "Distance", "Target", "Standard"]}
          rows={[
            [<a key="b" href="/drills/bill-drill">Bill Drill</a>, "6", "7 yd", "1 IPSC/USPSA, A zone", "About 2 s is the common goal; 3 s is reasonable"],
            ["5x5", "5", "5 yd", "5\" circle", "All 5 hits in 5 s"],
            ["Blake Drill", "6", "7 yd", "3 targets, 1 yd apart", "2.0 s goal (Ben Stoeger)"],
            [<a key="e" href="/drills/el-presidente">El Presidente</a>, "12", "10 yd", "3 targets, 1 yd apart", "All A hits under 10 s"],
            [<a key="d" href="/drills/dot-torture">Dot Torture</a>, "50", "3 yd", "Ten 2\" dots", "50 of 50, no time limit"],
            [<a key="m" href="/drills/mozambique-drill">Mozambique</a>, "3", "No standard", "Body, then head", "No official par"],
          ]}
          note="From each drill's originator or a published account; sources are on each drill's page. The Bill Drill, Blake Drill and El Presidente start from the holster."
        />
      </GuideSection>

      <GuideSection title="Drill guides">
        <ul className={styles.hub}>
          {drills.filter((d) => !carryGuides.includes(d)).map((d) => (
            <li key={d.slug}>
              <a href={guidePath(d)}>
                <small>{d.eyebrow}</small>
                <h3>{d.h1}</h3>
                <span>{d.card}</span>
              </a>
            </li>
          ))}
        </ul>
      </GuideSection>

      <GuideSection id="carry-tests" title="Carry permit shooting tests">
        <ul className={styles.hub}>
          {carryGuides.map((d) => (
            <li key={d.slug}>
              <a href={guidePath(d)}>
                <small>{d.eyebrow}</small>
                <h3>{d.h1}</h3>
                <span>{d.card}</span>
              </a>
            </li>
          ))}
        </ul>
      </GuideSection>

      <GuideSection id="blake-drill" title="What is the Blake Drill?">
        <ul>
          <li>Three targets, 1 yard apart, at 7 yards.</li>
          <li>Draw and fire two on each: six rounds.</li>
          <li>Goal: 2.0 seconds, from Ben Stoeger&apos;s book <cite>Skills and Drills</cite>.</li>
        </ul>
      </GuideSection>

      <GuideSection id="5x5-drill" title="What is the 5x5 drill?">
        <ul>
          <li>Five shots into a 5-inch circle at 5 yards, in 5 seconds.</li>
          <li>From Gila Hayes&apos;s book <cite>Personal Defense for Women</cite>.</li>
          <li>Harder version: shoot it clean five times in a row.</li>
        </ul>
        <p>It&apos;s not the <a href="/guides/idpa-divisions-and-classes">IDPA 5x5 classifier</a>, which is a different course.</p>
      </GuideSection>

      <GuideSection id="doubles" title="What is a doubles drill?">
        <ul>
          <li>Two quick shots at one spot, a pause, then the next pair.</li>
          <li>It trains you to see the sights come back for the second shot.</li>
          <li>There&apos;s no set distance or time. Pick yours and keep it.</li>
        </ul>
      </GuideSection>

      <GuideSection title="How to run a drill so the times mean something">
        <ul>
          <li><b>Keep it the same:</b> distance, target, start position and holster.</li>
          <li><b>Only count clean runs.</b> Fast with a miss is a miss.</li>
          <li><b>Write it down:</b> date, gun, time and hits.</li>
          <li><b>Ask your range</b> before you draw from a holster or turn.</li>
        </ul>
      </GuideSection>
      <ItemListJsonLd path="/drills" name={guide.title} items={drills.map((d) => ({ name: d.h1, path: guidePath(d), description: d.card }))} />
    </GuidePage>
  );
}
