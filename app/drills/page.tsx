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
        <p>The Blake Drill is three targets 1 yard apart at 7 yards: draw and fire two rounds on each, six in all. It's from Ben Stoeger&apos;s book <cite>Skills and Drills</cite>, and the goal is 2.0 seconds, the same as the Bill Drill.</p>
        <p>It&apos;s named for Blake Miguez, who didn&apos;t invent it; it was built to copy his fast transitions. Stoeger advises against shooting it farther than about 15 yards.</p>
      </GuideSection>

      <GuideSection id="5x5-drill" title="What is the 5x5 drill?">
        <p>Five shots into a 5-inch circle at 5 yards in 5 seconds. It comes from Gila Hayes&apos;s book <cite>Personal Defense for Women</cite>, as a test of basic competence.</p>
        <p>Claude Werner&apos;s harder version: shoot it clean five times in a row, 25 rounds. Don&apos;t confuse it with the IDPA 5x5 classifier, which is a different, 25-round course; see <a href="/guides/idpa-divisions-and-classes">IDPA divisions and classes</a>.</p>
      </GuideSection>

      <GuideSection id="doubles" title="What is a doubles drill?">
        <p>Two shots fired as one quick pair at one spot, then a pause before the next pair. There&apos;s no single published standard for distance or par, so we don&apos;t give one.</p>
        <p>What it trains: seeing the sights lift and return so the second shot lands with the first. Pick a distance and a target, keep them the same, and check both holes after every pair.</p>
      </GuideSection>

      <GuideSection title="How to run a drill so the times mean something">
        <ul>
          <li>Keep everything the same: distance, target, start position and holster.</li>
          <li>Count a run only if every hit is in the zone. A fast run with a miss is a miss.</li>
          <li>Write it down every time: date, gun, time and hits. Progress shows over weeks, not one session.</li>
          <li>Follow your range&apos;s rules. Many ranges don&apos;t allow drawing from the holster or turning.</li>
        </ul>
      </GuideSection>
      <ItemListJsonLd path="/drills" name={guide.title} items={drills.map((d) => ({ name: d.h1, path: guidePath(d), description: d.card }))} />
    </GuidePage>
  );
}
