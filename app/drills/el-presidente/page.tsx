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
          <figcaption>Seen from above. The <a href="/printables/el-presidente-setup.pdf" download>setup sheet (PDF)</a> has this, the steps and a log.</figcaption>
        </figure>
      </GuideSection>

      <GuideSection title="How to run El Presidente">
        <ol>
          <li><b>Set up.</b> Three targets, 1 yard apart, 10 yards away.</li>
          <li><b>Face away.</b> Gun holstered, hands above your shoulders.</li>
          <li><b>Turn, then draw.</b> Two shots on each target.</li>
          <li><b>Reload.</b> Two more on each.</li>
          <li><b>Check every hit.</b> 12 A hits under 10 seconds is the goal.</li>
        </ol>
      </GuideSection>

      <GuideSection title="Common mistakes">
        <ul>
          <li><b>Drawing while you turn.</b> Turn first, then draw.</li>
          <li><b>Fumbling the reload.</b> Practice it on its own.</li>
          <li><b>Missing the first shot on each target.</b> Let the sights settle.</li>
          <li><b>Racing with C hits.</b> The standard is all A.</li>
        </ul>
      </GuideSection>

      <GuideSection title="Where El Presidente comes from">
        <p>Jeff Cooper built it. Most accounts say it was to test a Latin American president&apos;s bodyguards.</p>
      </GuideSection>
    </GuidePage>
  );
}
