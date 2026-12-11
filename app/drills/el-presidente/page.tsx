import { GuidePage, GuideSection, GuideTable, guideMetadata } from "@/components/guides/guide-page";
import styles from "@/components/guides/guides.module.css";
import { elPresidenteDrill as guide } from "@/content/drills";
import { elPresidenteWebSvg } from "@/lib/diagrams";
import local from "./diagram.module.css";

export const metadata = guideMetadata(guide);

export default function Page() {
  return (
    <GuidePage guide={guide}>
      <GuideSection title="El Presidente setup">
        <GuideTable
          caption="The standard El Presidente"
          head={["Part", "Standard"]}
          rows={[
            ["Targets", "3 IPSC or USPSA targets, 1 yard apart"],
            ["Distance", "10 yards"],
            ["Start", "Back to the targets, hands above your shoulders, gun holstered"],
            ["Rounds", "12, with one reload"],
            ["Par", "10 seconds, all hits in the A zone"],
            ["Par, revolver", "12 seconds"],
          ]}
          note="pistol-training.com, Shooting Illustrated (2017) and Handguns. Some accounts of Cooper's original give 1 meter apart at 10 meters."
        />
      </GuideSection>

      <GuideSection title="El Presidente diagram">
        <figure className={`${styles.diagram} ${local.fig}`}>
          <div className={local.art} dangerouslySetInnerHTML={{ __html: elPresidenteWebSvg() }} />
          <figcaption>Seen from above, turned so the 10 yards run left to right. On the beep: turn, draw, 2 on each target, reload, 2 more on each. The <a href="/printables/el-presidente-setup.pdf" download>setup sheet PDF</a> has this diagram, the steps and a log for your runs.</figcaption>
        </figure>
      </GuideSection>

      <GuideSection title="How to run El Presidente">
        <ol>
          <li>Set three targets 1 yard apart. Stand 10 yards back, facing away from them.</li>
          <li>Gun holstered, a spare magazine on your belt, hands above your shoulders.</li>
          <li>On the beep, turn, draw, and fire two shots on each target.</li>
          <li>Reload, then fire two more on each target.</li>
          <li>Stop the clock on the 12th shot and check every hit.</li>
        </ol>
        <p>A clean run is 12 A hits under 10 seconds. Log your time and hits every run, clean or not.</p>
      </GuideSection>

      <GuideSection title="Common mistakes">
        <ul>
          <li>Turning and drawing at the same time before you&apos;re facing the targets. Turn, then draw, safely.</li>
          <li>Fumbling the reload. Practice it on its own until it&apos;s smooth.</li>
          <li>Snapping between targets and missing the first shot on each.</li>
          <li>Racing the clock with C hits. The standard is all A hits.</li>
        </ul>
      </GuideSection>

      <GuideSection title="Where El Presidente comes from">
        <p>Jeff Cooper built it, by most accounts to test the bodyguards of a Latin American president, which gave it the name. Shooting Illustrated and Handguns both give the 10-second par.</p>
      </GuideSection>
    </GuidePage>
  );
}
