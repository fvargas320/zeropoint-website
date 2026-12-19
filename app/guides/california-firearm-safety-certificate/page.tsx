import { GuidePage, GuideSection, GuideTable, guideMetadata } from "@/components/guides/guide-page";
import { fscGuideUrl } from "@/content/fsc";
import { fscGuide as guide } from "@/content/guides";

export const metadata = guideMetadata(guide);

// Sources (read 2026-12-18): California DOJ FSC Study Guide (2025), FSC Manual
// (June 2025) and FSC FAQ; CalMatters on SB 948. See docs/seo/fact-sources.md.

export default function Page() {
  return (
    <GuidePage guide={guide}>
      <GuideSection title="How do you get an FSC?">
        <ol>
          <li><b>Read the study guide.</b> The <a href={fscGuideUrl}>California DOJ guide (PDF)</a> is free.</li>
          <li><b>Practice.</b> Take our <a href="/tools/fsc-practice-test">free FSC practice test</a> until you score well above 23.</li>
          <li><b>Find an instructor.</b> Look for a DOJ Certified Instructor, usually at a gun shop. Call first.</li>
          <li><b>Bring your ID and $25.</b> A California driver license or DMV ID card. You must be 18.</li>
          <li><b>Pass the test.</b> Get 23 of 30 right and the instructor issues your certificate.</li>
        </ol>
      </GuideSection>

      <GuideSection title="How much does an FSC cost, and how long does it last?">
        <GuideTable
          caption="The FSC at a glance"
          head={["", "California FSC"]}
          rows={[
            ["Cost", "$25, which covers two tries"],
            ["Questions", "30: 10 true or false and 20 multiple choice"],
            ["To pass", "23 right (at least 75%)"],
            ["If you fail", "Try a different version after 24 hours, with the same instructor, at no extra cost"],
            ["Age", "18 to take the test; generally 21 to buy a gun"],
            ["Languages", "English, Spanish, Traditional and Simplified Chinese, Tagalog, Vietnamese, Korean, Dari and Armenian"],
            ["Valid for", "5 years"],
            ["Lost card", "$5, from the instructor who issued it"],
          ]}
        />
      </GuideSection>

      <GuideSection title="What is on the FSC test?">
        <ul>
          <li>Safe gun handling</li>
          <li>Children and guns</li>
          <li>Storage</li>
          <li>How guns and ammunition work</li>
          <li>Buying, selling and carrying a gun in California</li>
          <li>Self-defense and restraining orders</li>
          <li>Who can&apos;t own a gun</li>
        </ul>
        <p>The safe handling demonstration is separate. You do it at the dealer.</p>
      </GuideSection>

      <GuideSection title="What happens after you pass?">
        <ol>
          <li><b>Choose a gun at a licensed dealer.</b> For a handgun, bring proof of address, like a recent utility bill.</li>
          <li><b>Wait 10 days.</b> The state runs a background check.</li>
          <li><b>Show you can handle it.</b> You do a short safe handling demonstration before you take it home.</li>
          <li><b>Lock it up.</b> Use a DOJ-approved lock, and keep the gun in a locked box or safe.</li>
        </ol>
        <p>An FSC doesn&apos;t let you carry in public. That takes a separate license from your sheriff or police chief.</p>
      </GuideSection>

      <GuideSection title="Who doesn't need an FSC?">
        <ul>
          <li>Active, reserve and honorably retired military</li>
          <li>People with a license to carry a concealed weapon (CCW)</li>
          <li>People who finished California peace officer (POST) firearms training</li>
          <li>Licensed hunters, for rifles and shotguns only</li>
        </ul>
        <p>You show the dealer proof each time you get a gun. The <a href="https://oag.ca.gov/firearms/hscfaqs">DOJ's FSC questions page</a> has the full list.</p>
      </GuideSection>

      <GuideSection title="Is the FSC changing?">
        <p>Yes, but not yet.</p>
        <ul>
          <li><b>Now:</b> the written test is all you need.</li>
          <li><b>From 2029:</b> new certificates also need a class of at least four hours (SB 948), <a href="https://calmatters.org/justice/2026/09/new-gun-laws-safety-class/">CalMatters reports</a>.</li>
        </ul>
      </GuideSection>
    </GuidePage>
  );
}
