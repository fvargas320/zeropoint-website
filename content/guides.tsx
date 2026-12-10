import type { Faq } from "./faq";

// The /guides pages: plain answers to what shooters search, each leading to
// the app page that does the job. Facts were checked on 2026-11-19 against
// rangeai master: USPSA scoring and classes (assets/competition/rules/uspsa.json,
// uspsa_classification_projection.dart), IDPA scoring (docs/research/competition/
// idpa-steel-bullseye.md §2) and the import flow (docs/competition-import-share.md,
// zeropoint-web-app lib/import/files.ts). PractiScore is a separate company:
// describe its results pages as a shooter sees them, never imply a partnership.

export type GuideSection = { id: string; h2: string; body: React.ReactNode };

export type Guide = {
  slug: string;
  /** The <title>, under 60 characters with " — ZeroPoint". */
  title: string;
  /** Under 155 characters. */
  description: string;
  eyebrow: string;
  h1: string;
  /** The direct answer, first thing under the heading. */
  lede: string;
  updated: string;
  sections: GuideSection[];
  faq: Faq[];
  /** The page that does this job in the app. */
  next: { href: string; label: string };
  related: string[];
};

const practiscore: Guide = {
  slug: "practiscore-results-export",
  title: "Export your match results from PractiScore",
  description:
    "Get your USPSA or IDPA match results out of PractiScore: the HTML results page, .psc files, copying to a spreadsheet, and sharing them into a match log.",
  eyebrow: "Match results",
  h1: "How to get your match results out of PractiScore.",
  lede:
    "Open your match on practiscore.com, then use the results page, the Html Results version, or the .psc file your match director sends. Each one holds your stage times and hits, and each can go into a spreadsheet or a match log.",
  updated: "2026-11-19",
  sections: [
    {
      id: "where",
      h2: "Where are my results on PractiScore?",
      body: (
        <>
          <p>
            Once the match director uploads scores, your match appears on practiscore.com with a results page. It
            shows overall results and each stage, by division or combined. The same scores are in the PractiScore
            Competitor app.
          </p>
          <p>
            On the results page, look for <strong>Html Results</strong>. It opens a plain version of the same
            results with one page for the overall standings and one for each stage. That version is the easiest to
            save, copy or share.
          </p>
        </>
      ),
    },
    {
      id: "formats",
      h2: "Which formats can I get?",
      body: (
        <>
          <ul>
            <li>
              <strong>The results web page.</strong> Anyone can open it. You can save it from your browser or share
              it from your phone.
            </li>
            <li>
              <strong>The Html Results pages.</strong> The overall page and each stage page, as plain tables.
            </li>
            <li>
              <strong>A .psc match file.</strong> This is the whole match exported from the scoring app. Shooters
              usually get it from the match director, not from the website. It is the most detailed: every shooter,
              stage and hit.
            </li>
            <li>
              <strong>A PDF of the results</strong>, if your club posts one.
            </li>
          </ul>
          <p>
            There is no one-click spreadsheet of a single shooter&rsquo;s results. If you want a spreadsheet,
            copy the table instead (below).
          </p>
        </>
      ),
    },
    {
      id: "spreadsheet",
      h2: "How do I get my results into Excel or Google Sheets?",
      body: (
        <ol>
          <li>Open your match on practiscore.com and choose Html Results.</li>
          <li>Open the page you want: the overall results or one stage.</li>
          <li>Select the table, copy it, and paste it into Excel or Google Sheets.</li>
          <li>Repeat for each stage you want. Each stage is its own page.</li>
        </ol>
      ),
    },
    {
      id: "iphone",
      h2: "How do I share my results into ZeroPoint on iPhone?",
      body: (
        <>
          <ol>
            <li>Open your match results in <strong>Safari</strong>.</li>
            <li>Tap Share, then <strong>ZeroPoint</strong>. A small card shows what it read and which match it goes to. Tap <strong>Add to match</strong>.</li>
            <li>You stay in Safari. Share each stage page the same way.</li>
            <li>In ZeroPoint, the match shows the pages that came in. Tap Review, find yourself in the list, and add it.</li>
          </ol>
          <p>
            Use Safari for this. Chrome on iPhone shares only the link, not the page, so ZeroPoint asks you to open
            it in Safari.
          </p>
        </>
      ),
    },
    {
      id: "android",
      h2: "How do I share my results on Android?",
      body: (
        <p>
          Open the results page, tap Share and choose ZeroPoint. The app opens on the pages it received. Review them,
          find yourself, and add the match.
        </p>
      ),
    },
    {
      id: "files",
      h2: "What if I have a .psc file, a saved page or a PDF?",
      body: (
        <p>
          On a phone, open the file and share it to ZeroPoint, or use Open With. On a computer, Pro members can drop
          .psc, saved HTML results pages and PDFs on the import page of the{" "}
          <a href="https://app.zeropointlog.com">web app</a>. Files stay on your computer until you add them.
        </p>
      ),
    },
    {
      id: "corrections",
      h2: "What happens when scores are corrected after the match?",
      body: (
        <p>
          Scores often change after review. Share the updated page again. ZeroPoint recognizes the match and shows
          what changed instead of adding it twice.
        </p>
      ),
    },
  ],
  faq: [
    {
      q: "Can I download my PractiScore results as a CSV?",
      a: "Not as a single shooter's file. The easiest way is to open Html Results, copy the table and paste it into a spreadsheet, one page per stage.",
    },
    {
      q: "Do I need a PractiScore account to see results?",
      a: "Posted match results can be opened on practiscore.com without signing in. Some reports and older files need an account.",
    },
    {
      q: "Is ZeroPoint part of PractiScore?",
      a: "No. ZeroPoint is a separate shooting log app. It reads the results pages and files you share with it.",
    },
    {
      q: "Is importing a match free in ZeroPoint?",
      a: "Yes. Importing matches, your match page and head to head are free. Pro adds the deeper analysis.",
    },
  ],
  next: { href: "/uspsa", label: "See what ZeroPoint shows for a USPSA match" },
  related: ["uspsa-hit-factor", "idpa-scoring"],
};

const hitFactor: Guide = {
  slug: "uspsa-hit-factor",
  title: "USPSA hit factor explained, with examples",
  description:
    "Hit factor is your points divided by your time. How USPSA hit factor is calculated, what A, C and D hits are worth, penalties, and how stage points work.",
  eyebrow: "USPSA scoring",
  h1: "What is hit factor in USPSA?",
  lede:
    "Hit factor is your points on a stage divided by your time in seconds. 153 points in 21.34 seconds is a hit factor of 7.17. The shooter with the highest hit factor wins the stage, and everyone else gets stage points in proportion to it.",
  updated: "2026-11-19",
  sections: [
    {
      id: "formula",
      h2: "How do you calculate hit factor?",
      body: (
        <>
          <p>
            Add up the points from your hits, subtract penalties, then divide by your time. Take a 175-point stage
            (35 hits, all A) shot major: four C hits drop 1 point each, one D drops 3, and one miss drops the 5 that
            A would have scored plus a 10-point penalty.
          </p>
          <p>
            <strong>175 &minus; 4 &minus; 3 &minus; 15 = 153 points. 153 &divide; 21.34 s = 7.17 hit factor.</strong>
          </p>
          <p>A stage score can&rsquo;t go below zero.</p>
        </>
      ),
    },
    {
      id: "points",
      h2: "What are A, C and D hits worth?",
      body: (
        <>
          <table>
            <thead>
              <tr><th>Hit</th><th>Major</th><th>Minor</th></tr>
            </thead>
            <tbody>
              <tr><td>A</td><td>5</td><td>5</td></tr>
              <tr><td>C</td><td>4</td><td>3</td></tr>
              <tr><td>D</td><td>2</td><td>1</td></tr>
              <tr><td>Steel</td><td>5</td><td>5</td></tr>
            </tbody>
          </table>
          <p>
            Major or minor depends on your power factor, and it only changes C and D hits. That&rsquo;s why
            accuracy costs a minor shooter more.
          </p>
        </>
      ),
    },
    {
      id: "penalties",
      h2: "What do penalties cost?",
      body: (
        <ul>
          <li>Miss: &minus;10</li>
          <li>Hit on a no-shoot: &minus;10</li>
          <li>Procedural: &minus;10 each</li>
          <li>Overtime shot on a fixed-time course: &minus;5</li>
        </ul>
      ),
    },
    {
      id: "stage-points",
      h2: "How does hit factor turn into stage points?",
      body: (
        <>
          <p>
            The highest hit factor in your division gets the stage&rsquo;s full points. Everyone else gets the same
            share of them as their hit factor is of the winner&rsquo;s. With the winner on 8.00 and you on 7.17 on
            a 175-point stage:
          </p>
          <p><strong>7.17 &divide; 8.00 &times; 175 = 156.8 stage points.</strong></p>
          <p>Your match percentage is your stage points over the match winner&rsquo;s.</p>
        </>
      ),
    },
    {
      id: "good",
      h2: "What is a good hit factor?",
      body: (
        <p>
          It depends on the stage. Short close stages score high, long stages with far targets score low, so a 4 can
          win one stage and a 10 can lose another. Compare yourself with the stage winner in your division, or use
          classifiers, which compare you with a fixed high hit factor. See{" "}
          <a href="/guides/uspsa-classification">how USPSA classification works</a>.
        </p>
      ),
    },
    {
      id: "speed-or-points",
      h2: "Should I shoot faster or more accurately?",
      body: (
        <p>
          Work it out from your own stage. At a hit factor of 6, one second is worth about 6 points, so a C instead of
          an A (1 point for major) costs less than a sixth of a second. A miss (15 points against an A) costs about 2.5
          seconds. Pushing speed pays until the misses start. ZeroPoint splits each match into seconds lost to time
          and points lost to hits, so you can see which one cost you more.
        </p>
      ),
    },
  ],
  faq: [
    {
      q: "Is a higher hit factor better?",
      a: "Yes. More points in less time gives a higher hit factor, and the highest hit factor wins the stage.",
    },
    {
      q: "Do misses count if I'm fast?",
      a: "Yes. A miss costs 10 points plus the 5 an A would have scored, which is usually more than the time you saved.",
    },
    {
      q: "Where do I find my hit factor?",
      a: "On the stage results for your match. ZeroPoint shows it for every stage after you import the match.",
    },
  ],
  next: { href: "/uspsa", label: "See where you lost points, stage by stage" },
  related: ["uspsa-classification", "practiscore-results-export"],
};

const classification: Guide = {
  slug: "uspsa-classification",
  title: "USPSA classification explained: D to GM",
  description:
    "How USPSA classifier percentages are calculated, the class bands from D to GM, and how your best 6 of the last 8 classifiers set your class.",
  eyebrow: "USPSA classification",
  h1: "How does USPSA classification work?",
  lede:
    "Each classifier you shoot gets a percentage: your hit factor divided by that classifier's high hit factor. Your class comes from the average of your best 6 of your most recent 8 classifier scores. 95% and up is Grand Master, 85% Master, 75% A, 60% B, 40% C, and below that D.",
  updated: "2026-11-19",
  sections: [
    {
      id: "percent",
      h2: "How is a classifier percentage calculated?",
      body: (
        <>
          <p>
            USPSA sets a high hit factor (HHF) for each classifier in each division. Your score is your hit factor
            divided by it, times 100. In Carry Optics, an HHF of 8.24 and your 6.60 give about 80%.
          </p>
          <p>Scores are capped, so one great run can&rsquo;t carry the whole average.</p>
        </>
      ),
    },
    {
      id: "bands",
      h2: "What percentage do I need for each class?",
      body: (
        <table>
          <thead>
            <tr><th>Class</th><th>Average</th></tr>
          </thead>
          <tbody>
            <tr><td>GM, Grand Master</td><td>95% and up</td></tr>
            <tr><td>M, Master</td><td>85% to 95%</td></tr>
            <tr><td>A</td><td>75% to 85%</td></tr>
            <tr><td>B</td><td>60% to 75%</td></tr>
            <tr><td>C</td><td>40% to 60%</td></tr>
            <tr><td>D</td><td>Below 40%</td></tr>
          </tbody>
        </table>
      ),
    },
    {
      id: "how-many",
      h2: "How many classifiers do I need?",
      body: (
        <p>
          Four different classifiers give you your first class: the first four, or the best four of your most recent
          six. After that, your class is the average of your best 6 of your most recent 8 scores. Several runs of the same
          classifier on one day are averaged into one score.
        </p>
      ),
    },
    {
      id: "down",
      h2: "Can my class go down?",
      body: (
        <p>
          No. Once you earn a class in a division, you keep it even if your average drops. You hold a separate class
          in each division you shoot.
        </p>
      ),
    },
    {
      id: "track",
      h2: "How can I see my class coming before USPSA updates it?",
      body: (
        <p>
          Only scores a club uploads from a sanctioned match count, and USPSA updates classifications on its own
          schedule. To see where you are heading, log your classifier runs in ZeroPoint. After four different
          classifiers it projects your class in that division, shows how far you are from the next one, and which
          runs would get you there. It&rsquo;s a projection from your own runs; your posted class is the one that
          counts.
        </p>
      ),
    },
  ],
  faq: [
    {
      q: "What is HHF in USPSA?",
      a: "The high hit factor: the reference score USPSA sets for each classifier in each division. A score equal to the HHF is 100%.",
    },
    {
      q: "How long does it take to get classified in USPSA?",
      a: "You need scores on four different classifiers, usually from club matches that run one. Then your class appears after USPSA processes the uploads.",
    },
    {
      q: "Does a bad classifier hurt my class?",
      a: "It can lower your average, but your class never goes down, and only your best 6 of your most recent 8 count.",
    },
  ],
  next: { href: "/uspsa", label: "Track your projected class in ZeroPoint" },
  related: ["uspsa-hit-factor", "practiscore-results-export"],
};

const idpaScoring: Guide = {
  slug: "idpa-scoring",
  title: "IDPA scoring: points down and penalties",
  description:
    "How IDPA scoring works: raw time plus 1 second per point down, plus PE, HNT, flagrant and FTDR penalties. A worked example and the classes NV to DM.",
  eyebrow: "IDPA scoring",
  h1: "How does IDPA scoring work?",
  lede:
    "In IDPA your score is time, and the lowest time wins. Each stage is your raw time, plus 1 second for every point down, plus penalties. 18.40 seconds with 3 points down and one procedural error scores 24.40 seconds.",
  updated: "2026-11-19",
  sections: [
    {
      id: "points-down",
      h2: "What does points down mean?",
      body: (
        <>
          <p>
            Every hit loses points by where it lands: 0 in the center zone, 1 in the next ring, 3 in the outer zone.
            A miss is 5 down. Each point down adds 1 second to your time.
          </p>
          <p>Older guides say half a second per point. That rule changed; it is 1 second now.</p>
        </>
      ),
    },
    {
      id: "penalties",
      h2: "What do IDPA penalties cost?",
      body: (
        <table>
          <thead>
            <tr><th>Penalty</th><th>Cost</th></tr>
          </thead>
          <tbody>
            <tr><td>PE, procedural error</td><td>3 s</td></tr>
            <tr><td>HNT, hit on a non-threat</td><td>5 s per hit</td></tr>
            <tr><td>FP, flagrant penalty</td><td>10 s</td></tr>
            <tr><td>FTDR, failure to do right</td><td>20 s</td></tr>
          </tbody>
        </table>
      ),
    },
    {
      id: "example",
      h2: "What does a scored stage look like?",
      body: (
        <p>
          Raw time 18.40 s, 3 points down, one PE: <strong>18.40 + 3 + 3 = 24.40 s</strong>. Your match score is all
          your stage scores added up.
        </p>
      ),
    },
    {
      id: "classes",
      h2: "What are the IDPA classes?",
      body: (
        <>
          <p>
            Novice (NV), Marksman (MM), Sharpshooter (SS), Expert (EX), Master (MA) and Distinguished Master (DM).
            You hold one class per division, and it doesn&rsquo;t go down.
          </p>
          <p>
            You get classified by shooting a classifier: the full Standard classifier, or the shorter 5x5, a single
            target at 10 yards, 25 rounds in four strings. Your total time sets your class in the division you shot.
          </p>
        </>
      ),
    },
    {
      id: "improve",
      h2: "Where do most shooters lose time?",
      body: (
        <p>
          Split each stage into shooting time, points down and penalties. One PE costs as much as 3 points down, and
          a single HNT more than most reloads. ZeroPoint adds up every stage this way and calls out the one that cost
          you the most.
        </p>
      ),
    },
  ],
  faq: [
    {
      q: "Is a lower score better in IDPA?",
      a: "Yes. Your score is time with points down and penalties added, so the lowest total wins.",
    },
    {
      q: "How many seconds is a miss in IDPA?",
      a: "A miss is 5 points down, so 5 seconds.",
    },
    {
      q: "How often do I need to shoot an IDPA classifier?",
      a: "IDPA asks members to shoot one at least every 12 months, except Masters and Distinguished Masters. A sanctioned match in the last 12 months also counts.",
    },
  ],
  next: { href: "/idpa", label: "See where your seconds went" },
  related: ["practiscore-results-export", "shooting-log"],
};

const shootingLog: Guide = {
  slug: "shooting-log",
  title: "Shooting log template: what to write",
  description:
    "What to record after every range session: firearm, ammo, rounds, distance, drills and scores, target photos and notes. A simple shooting log template.",
  eyebrow: "Shooting log",
  h1: "What should you write in a shooting log?",
  lede:
    "Write down what you shot, how much, how well, and what to work on next: date and range, firearm and ammo, rounds fired, distance, the drill and your score, a photo of the target, and one line of notes. Five minutes after each session is enough.",
  updated: "2026-11-19",
  sections: [
    {
      id: "template",
      h2: "A simple shooting log template",
      body: (
        <table>
          <thead>
            <tr><th>Field</th><th>Example</th></tr>
          </thead>
          <tbody>
            <tr><td>Date and range</td><td>Oct 7, indoor range</td></tr>
            <tr><td>Firearm</td><td>Your carry pistol</td></tr>
            <tr><td>Ammo</td><td>9mm 124 gr, lot from the case you opened</td></tr>
            <tr><td>Rounds fired</td><td>200</td></tr>
            <tr><td>Distance and position</td><td>7 and 15 yd, standing</td></tr>
            <tr><td>Drill and score</td><td>Dot Torture, 47/50</td></tr>
            <tr><td>Target photo</td><td>One per drill</td></tr>
            <tr><td>Cost</td><td>Lane fee and ammo</td></tr>
            <tr><td>Notes</td><td>Low left on strong hand only. Next: grip.</td></tr>
          </tbody>
        </table>
      ),
    },
    {
      id: "why",
      h2: "Why keep a shooting log?",
      body: (
        <ul>
          <li><strong>To see progress.</strong> The same drill scored every month shows if you are getting better.</li>
          <li><strong>To know your round count.</strong> Springs and parts wear by rounds fired, not by time.</li>
          <li><strong>To track ammo.</strong> You know what you used and what is left before a match or a sale.</li>
          <li><strong>To spot patterns.</strong> A note like &ldquo;low left again&rdquo; is easy to miss without the last five sessions in front of you.</li>
        </ul>
      ),
    },
    {
      id: "drills",
      h2: "Which drills are worth logging?",
      body: (
        <p>
          Pick a few you can repeat and score the same way each time. Dot Torture (50 rounds, scored by hits), the
          Bill Drill (six shots from the holster, scored by time) and 5x5 drills are common choices. Log the score,
          not just that you did it.
        </p>
      ),
    },
    {
      id: "paper-or-app",
      h2: "Paper notebook or an app?",
      body: (
        <p>
          Paper works if you&rsquo;ll keep it up. An app adds what paper can&rsquo;t: round counts that add up
          themselves, ammo that comes off your inventory as you log, target photos next to the notes, and personal
          bests that update. ZeroPoint does this on iPhone and Android, works with no signal at the range, and is
          free to start.
        </p>
      ),
    },
  ],
  faq: [
    {
      q: "How do I track round count on a gun?",
      a: "Log rounds fired with each session and add them up per firearm. A shooting log app does the adding for you.",
    },
    {
      q: "Is there a free shooting log app?",
      a: "Yes. ZeroPoint is free to start with unlimited sessions and target photos on iPhone and Android.",
    },
  ],
  next: { href: "/shooting-log-app", label: "Try the ZeroPoint shooting log" },
  related: ["idpa-scoring", "uspsa-hit-factor"],
};

export const guides: Guide[] = [practiscore, hitFactor, classification, idpaScoring, shootingLog];

export const guideBySlug = (slug: string) => guides.find((g) => g.slug === slug);
