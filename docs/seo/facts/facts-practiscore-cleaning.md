# Facts: PractiScore guide + gun-cleaning guide

Researched 2026-12-10. Every fact has its source beside it.

Confidence tags used below:
- **[PRIMARY]** = read directly from the organisation's own page, rulebook or manual.
- **[INDEX]** = from a search engine's indexed copy/snippet of a practiscore.com or community.practiscore.com page. I could not open the page itself (see access note). Treat labels as likely but re-check by eye before publishing.
- **[THIRD-PARTY]** = club tutorial or NRA/other publication, not the vendor.
- **NOT CONFIRMED** = could not be verified from a primary source.

## Access note (important)

practiscore.com, community.practiscore.com and support.practiscore.com all returned HTTP 403 with a "Performing security verification" bot wall, both to the fetch tool and to the in-app browser. I did not try to get past it. blog.practiscore.com does not resolve. So nothing in Part A was read off a live PractiScore page; PractiScore-side facts are [INDEX] or [THIRD-PARTY]. Someone should open the pages in a normal browser and confirm labels before the guide ships. The USPSA and IDPA rule facts are [PRIMARY].

---

# PART A — Finding a match and reading results on PractiScore

## A1. Finding upcoming matches / registration

| Fact | Tag | Source |
|---|---|---|
| Match search page is `https://practiscore.com/search/matches`, page title "Matches Search". | INDEX | https://practiscore.com/search/matches |
| An older URL `https://practiscore.com/upcomingmatches` is indexed with the same "Matches Search" title. | INDEX | https://practiscore.com/upcomingmatches |
| There is also an events search at `https://practiscore.com/search/events` ("Events Search"). | INDEX / THIRD-PARTY | https://www.pistolshootingsports.com/blog/practiscore |
| Filters are carried in the URL as `refinementList[type]` (match type, e.g. `USPSA`, `Steel Challenge: Blank`) and `refinementList[state]` (e.g. `Washington`, `North Carolina`), plus a free-text `query`. So a match-type filter and a state filter exist. | INDEX | https://practiscore.com/search/matches?refinementList%5Btype%5D%5B0%5D=USPSA |
| Location: an indexed copy of the page says to set a new search location by clicking an "Update" button and then clicking on the map. Users report results are ordered by straight-line distance from that location. | INDEX | https://practiscore.com/search/matches ; https://community.practiscore.com/t/various-issues-and-missing-functionality/13455 |
| Date filter: NOT CONFIRMED. A community thread is titled "Why can't we search matches by date?", and users have asked for date sorting; a third-party blog says you can filter by date. Conflicting, so do not claim a date filter. | INDEX | https://community.practiscore.com/t/why-cant-we-search-matches-by-date/6413 |
| Distance-radius filter (e.g. "within 50 miles"): NOT CONFIRMED. | — | — |
| Users report the filter options appear only after a search has returned results. | INDEX | https://community.practiscore.com/t/various-issues-and-missing-functionality/13455 |
| Search pagination is capped ("max pagination is 50 pages" in an indexed copy). | INDEX | https://practiscore.com/search/matches |
| Club pages live at `https://practiscore.com/clubs/<club-slug>`; a club's past matches at `/clubs/<slug>/matches?filter=completed`. | INDEX | https://practiscore.com/clubs/okc-gun-club/matches?filter=completed |
| Top-left site menu has a "Matches" link and a "Scores" link; there is also a "Clubs" link at the top. | THIRD-PARTY | https://www.shongumuspsa.org/registering-for-a-match-on-practiscore/ ; https://www.shongumuspsa.org/viewing-match-results/ |
| Registration, high level (one club's walkthrough): free account → "Matches" → type the club/match name in "Search" (results update as you type) → click the match name → fill the form (Name and Email prefill from profile; Member Number; Division; Power Factor; Class; Categories; waiver) → click "Register" → then pick a squad at the bottom of the page ("Yes! Squad Me!" / "Squad Me"). Form fields vary by match. | THIRD-PARTY | https://www.shongumuspsa.org/registering-for-a-match-on-practiscore/ |
| Each club sets its own registration open/close times; some take payment online, others at the range. | THIRD-PARTY | https://www.shongumuspsa.org/registering-for-a-match-on-practiscore/ ; https://www.pistolshootingsports.com/blog/practiscore |
| When a match is full and the match director has "Allow Waitlist" on, new registrants are waitlisted; waitlisted shooters cannot squad; release from the waitlist is done by the match director, not automatically. | INDEX | https://community.practiscore.com/t/best-way-to-set-up-and-use-the-waitlist/9423 ; https://community.practiscore.com/t/squads-can-waitlist-behavior/1434 |
| To squad later: sign in, go to the Dashboard, open the match you registered for. | INDEX | https://community.practiscore.com/t/how-do-i-squad-in-my-match/87 |
| An official FAQ page exists at `https://practiscore.com/tutorials/faqs` (covers how people register, downloading results to a spreadsheet, uploading to USPSA). Content not read. | INDEX | https://practiscore.com/tutorials/faqs |

## A2. Where results live, Dashboard, Competitor app

| Fact | Tag | Source |
|---|---|---|
| Results index/search is `https://practiscore.com/results` (the "Scores" link). It accepts a search term in the URL: `https://practiscore.com/results?query=shongum` (also seen as `?search=ppps`). Most recent match shows first. | THIRD-PARTY / INDEX | https://www.shongumuspsa.org/viewing-match-results/ ; https://practiscore.com/clubs/pikes-peak-practical-shooters-uspsa-club |
| Individual results URL patterns seen in the wild: `practiscore.com/results/new/<id>` where id is a number (e.g. `/results/new/228509`) or a UUID (e.g. `/results/new/1c78e165-c8b1-4ea4-8883-b1d89d56e3b2`); `practiscore.com/results/all/<id>` (optionally `?q_division=5`); and `practiscore.com/results/html/<id>`. | INDEX / THIRD-PARTY | https://austinpracticalshooting.com/match-results-tutorial/ ; https://practiscore.com/results/new/1c78e165-c8b1-4ea4-8883-b1d89d56e3b2 ; https://practiscore.com/results/all/95319?q_division=5 |
| What differs between `/results/new/`, `/results/all/` and `/results/html/`: NOT CONFIRMED. | — | — |
| Results are posted by the match director, typically within hours of the match (one club's statement). | THIRD-PARTY | https://www.shongumuspsa.org/viewing-match-results/ |
| Dashboard: signed-in users have a Dashboard that lists "Recent Events" (matches you shot) and has a "Find Events" tab showing upcoming matches from clubs you follow; a "calendar" tab is also mentioned by users. Exact current tab names: NOT CONFIRMED (forum posts, some years old). | INDEX | https://community.practiscore.com/t/problems-with-recent-events/3446 ; https://community.practiscore.com/t/is-there-a-way-to-favorite-or-watch-a-match/5758 |
| You follow a club from "Clubs" (search, then follow); followed clubs feed "Find Events". | INDEX (forum user post) | https://forums.brianenos.com/topic/303273-pro-tip-searching-for-matches-on-practiscore/ |
| Why a match can be missing from your Dashboard: a match links to your account through the email on your registration. If you registered at the range, or the email on the scoring tablet differs from your account email, it will not link. The results are still findable under "Scores". Staff say linking works most of the time but is not guaranteed. | INDEX | https://community.practiscore.com/t/match-not-showing-in-dashboard/3483 ; https://community.practiscore.com/t/why-are-my-matches-not-in-my-dashboard/90 ; https://community.practiscore.com/t/adding-match-thats-missing-from-profile-dashboard/7777 |
| PractiScore Competitor app (iOS; Android package `com.niftybytes.practiscore.comp`): a results viewer, not a scoring app. App Store listing says it searches results posted on practiscore.com by match or competitor name, downloads results for offline viewing, syncs over WiFi from scoring devices during a match, compares competitors side by side, and shows detailed performance data. Sports named include IPSC, USPSA, IDPA, Steel Challenge. | PRIMARY (App Store listing) | https://apps.apple.com/us/app/practiscore-competitor/id1191380081 |
| App Store listing at time of research: price $9.99, in-app "Pro" subscription $1.99/month or $14.99/year, version 2.2.32, developer Eugene Kuleshov. Prices change; re-check before quoting. | PRIMARY | https://apps.apple.com/us/app/practiscore-competitor/id1191380081 |
| In the app, match search is under the main menu (three dots, top right); you can search by competitor name, email or member number (the last two only if the match director entered them); hidden results do not appear; you can also open a results link shared from a browser; "Change Match" switches between loaded matches. | INDEX | https://community.practiscore.com/t/search-and-load-match-results-using-practiscore-competitor-app/3318 |

## A3. USPSA / hit-factor results page layout

Could not open a live results page, so the exact column header text is **NOT CONFIRMED**. What is supported:

| Fact | Tag | Source |
|---|---|---|
| The results page opens on an "Overall" view (all divisions together; PractiScore's own wording elsewhere is "Combined"). A drop-down at the top of the page switches "Overall" to a division (e.g. Production, Carry Optics). Two more drop-downs to the right narrow by classification and category. Results can also be viewed per stage. | THIRD-PARTY | https://austinpracticalshooting.com/match-results-tutorial/ ; https://www.shongumuspsa.org/viewing-match-results/ |
| Percentages and points differ between the combined view and a division view, because each view scores against the best hit factor in that group. Official USPSA ranking is by division. | INDEX + PRIMARY | https://community.practiscore.com/t/differences-in-the-scoring-between-combined-and-by-division/2206 ; https://rules.uspsa.org/uspsa/section/9.2 (9.2.5, 9.2.6) |
| Column labels described by a club tutorial (from PractiScore screenshots): a rank number and name on the left; "%"; "Points"; "PF" (power factor, Major/Minor); "HF" (hit factor); "Stg Points" (stage points); hit counts "A", "C", "D"; "M" (miss); "NPM" (no-penalty miss); "NS" (no-shoot). | THIRD-PARTY | https://enps.us/shooter-info/match-result-tutorial |
| A stage row also shows time (seconds) and a penalty figure. | THIRD-PARTY | https://austinpracticalshooting.com/match-results-tutorial/ |
| A column labelled "Apen" (additional penalties) can appear on results. | INDEX (thread title) | https://community.practiscore.com/t/apen-column-shown-on-results/1505 |
| Exact labels "Place", "Match Pts", "Match %", "Stage Pts", "Stage %", "Proc": NOT CONFIRMED as the literal headers. Also no "B" column was confirmed (USPSA cardboard targets score A/C/D). | — | — |

Meanings (rule-backed, safe to state):

| Term | Meaning | Source |
|---|---|---|
| Hit factor | Points from the stipulated best hits, minus penalties, divided by time (time to two decimals). | PRIMARY: https://rules.uspsa.org/uspsa/section/9.2 (9.2.2.1) |
| Miss (M) | Penalised twice the value of the best hit on that target (−10 on a 5-point target). | PRIMARY: https://rules.uspsa.org/uspsa/section/9.4 (9.4.4) |
| No-shoot (NS) | Each hit penalised twice the value of a maximum hit (−10). | PRIMARY: https://rules.uspsa.org/uspsa/section/9.4 (9.4.2, 9.4.3) |
| Procedural | Twice the value of a maximum hit on a cardboard target (−10 when max is 5). | PRIMARY: https://rules.uspsa.org/uspsa/section/10.1 (10.1.2) |
| Hit values | 9.4.1 points to Appendix B for zone values. Club tutorial gives Major A5/C4/D2, Minor A5/C3/D1; I did not open Appendix B. | PRIMARY pointer + THIRD-PARTY values: https://rules.uspsa.org/uspsa/section/9.4 ; https://austinpracticalshooting.com/match-results-tutorial/ |
| Minimum stage score | Zero (a stage score cannot go negative). | PRIMARY: https://rules.uspsa.org/uspsa/section/9.5 (9.5.6) |

## A4. IDPA / time-plus results page layout

| Fact | Tag | Source |
|---|---|---|
| Column headers on a PractiScore IDPA results table (from the indexed text of two results pages): "Name", "Final", "PD", "Pen", "Raw", "Div", "Class", "Cats", "Mem #", then penalty counts "Hits on Non-Threat", "Procedural Error", "Failure to Do Right", "Flagrant", "Finger PE". One match also showed a "Bon" column between PD and Pen. Columns vary by match. | INDEX | https://practiscore.com/results/all/d979f1c3-7a3c-47c5-bc94-ccaacc44effd ; https://practiscore.com/results/new/1c78e165-c8b1-4ea4-8883-b1d89d56e3b2 |
| So the page spells the penalties out; the abbreviations HNT / PE / FTDR / FP are the rulebook's, not confirmed as the page's header text. | INDEX | same |
| What "Bon" and "Finger PE" mean on the page: NOT CONFIRMED. | — | — |
| IDPA score = raw time + (points down × 1 second) + penalties. Lowest time wins. Short quote: "Each point down adds 1 second to the time for the stage." | PRIMARY: IDPA Rulebook, amended 1/10/26, intro to ch. 4 and 4.1.3 | https://idpa.com/rules |
| Hit on Non-Threat (HNT): 5 seconds each (4.11.2). | PRIMARY | https://idpa.com/rules |
| Procedural Error (PE): 3 seconds per infraction (5.1.1). | PRIMARY | https://idpa.com/rules |
| Flagrant Penalty (FP): 10 seconds (5.2.1). | PRIMARY | https://idpa.com/rules |
| Failure To Do Right (FTDR): 20 seconds (5.3.1). | PRIMARY | https://idpa.com/rules |

(`https://idpa.com/rules` downloads the file "2026-IDPA-Rulebook.pdf".)

## A5. How stage points and match % are computed (hit factor)

All from USPSA Competition Rules, online edition shown as 2026-09 on the page: https://rules.uspsa.org/uspsa/section/9.2

- 9.2.2.1 (Comstock): score minus penalties, divided by time, gives the hit factor. The competitor with the highest hit factor gets the stage's maximum points; everyone else is ranked relative to that. [PRIMARY, paraphrased by the fetch tool]
- 9.2.3.1: Virginia Count is scored the same way. [PRIMARY]
- 9.2.4.1: Fixed Time stages are not factored; ranking is by net points. [PRIMARY]
- 9.2.5, short quote: stage results rank competitors "within the relevant Division in descending order of individual stage points". Calculated to 4 decimal places. [PRIMARY]
- 9.2.6: match results rank competitors within the division by the combined total of stage points. [PRIMARY]
- Working formula: stage points = (your HF ÷ highest HF in your division on that stage) × stage maximum points. Consistent with 9.2.2.1 and with the club worked example (top HF earns 80 on an 80-point stage; others earn the same percentage). The exact proportional wording of 9.2.2.1 was paraphrased to me, not quoted in full; read the rule once before quoting it. Source: https://rules.uspsa.org/uspsa/section/9.2 ; https://austinpracticalshooting.com/match-results-tutorial/
- Match % = your total match points ÷ the division winner's total. This is the convention PractiScore displays; the rulebook itself only requires ranking by total stage points (9.2.6). Tag: THIRD-PARTY for the % display. Source: https://enps.us/shooter-info/match-result-tutorial
- The equivalent section in the Multigun rules carries the same heading idea ("Traditional USPSA Hit Factor Scoring"): https://rules.uspsa.org/multigun/section/9.2

## A6. Export / share

| Fact | Tag | Source |
|---|---|---|
| Every posted match has a public web URL (patterns in A2) that can be shared as a link. | INDEX | https://practiscore.com/results/new/1c78e165-c8b1-4ea4-8883-b1d89d56e3b2 |
| Match directors post from the scoring app: "View Results" → "Share Results" → "Post to PractiScore.com"; a "Share posted match" option gives the link. | INDEX | https://community.practiscore.com/t/how-do-i-get-a-link-to-a-practiscore-match-to-post-on-our-website/22032 ; https://community.practiscore.com/t/uploading-results-to-practiscore-com/753 |
| The scoring app (PractiScore 2) can email results and export to WinMSS and other formats. | PRIMARY (App Store listing, via search summary; not opened directly) | https://apps.apple.com/us/app/practiscore-2/id1615649444 |
| PractiScore's FAQ covers "downloading results to a spreadsheet" (a match-director function). | INDEX | https://practiscore.com/tutorials/faqs |
| The Competitor app can open a shared results link and keeps results offline. | PRIMARY + INDEX | https://apps.apple.com/us/app/practiscore-competitor/id1191380081 |
| A competitor-facing "export my results" (CSV/PDF) button on the website: NOT CONFIRMED. | — | — |
| A page `https://practiscore.com/clubs/api` exists in the index; what it offers: NOT CONFIRMED. | INDEX | https://practiscore.com/clubs/api |

---

# PART B — How often should you clean your gun

## B1. Manufacturer statements (all read from the manufacturer's own manual or page)

| Maker / document | Stated interval or trigger | Short quote (<15 words) | Source |
|---|---|---|---|
| **Glock** — Instructions for Use, Safe Action Pistols, EN edition marked 10-25, p. 22 | (1) when new, before first firing; (2) after each time it is fired; (3) as required after exposure to rain, snow, sweat, salt water, dirt, dust, lint, or if dropped / malfunctioning; (4) at least once a year | "after each time it is fired" | https://eu-assets.contentstack.com/v3/assets/bltf7171cc1cfc1a31f/blt20f0aed102bfffd5/69f4e966d8e9145f380aab42/51959_Instructions-for-use_Relaunch_Standard_Gen6_14102025-EN-low.pdf |
| **Glock** — US web page "Caring for your pistol" | Same list, but the idle-gun line is monthly, not yearly | "At least once a month, if it hasn't been used in that time" | https://us.glock.com/owners-resources/education/caring-for-your-pistol |
| **Glock** — same manual, p. 31 (inspection, not cleaning) | Duty / heavy-use pistols: armorer inspection about once a year as a rule of thumb | "should be inspected by a GLOCK-Certified Armorer once a year" | same PDF as row 1 |
| **SIG Sauer** — P320 Operator's Manual, P/N 8501909-01 REV 15, section 10.2 Cleaning and Lubricating | Before or after every day of firing, or at least every 500 rounds (normal conditions). This is the only manufacturer round count for cleaning I found. | "at a minimum of every 500 rounds" | https://www.sigsauer.com/media/sigsauer/resources/OPERATORS_MANUAL_P320_8501909-01_REV15_WEB.pdf |
| **SIG Sauer** — same manual, stoppage-prevention notes | After each range session; after extreme weather; inspect periodically in long storage | "after each range session will reduce the chances of a stoppage" | same PDF |
| **Smith & Wesson** — M&P M2.0 Pistols Safety & Instruction Manual (© 2021), pp. 36–38 | Before first use; after firing as "routine maintenance"; whenever exposed to sand, dust, humidity, water; before use after storage. No round count, no calendar interval. | "Before using your firearm for the first time, it should be cleaned." | https://cdn.shopify.com/s/files/1/0015/1856/7494/files/M_26P_M2pt0_Manual_3006363_093021_nc.pdf (S&W-authored manual on a Shopify CDN; I could not verify the store is S&W's own) |
| **Ruger** — Ruger American Pistol instruction manual, "Care and Cleaning", p. 29 | "At regular intervals" or after exposure to sand, dust, humidity, condensation, water. No number given. | "At regular intervals, or whenever the pistol has been exposed to sand" | https://ruger.com/dataProcess/manual/fetch.php/dl/19/manual.pdf (redirects to https://ruger-docs.s3.amazonaws.com/_manuals/RugerAmericanPistol-Pro.pdf) |
| **Springfield Armory** — Hellcat Operation & Safety Manual | General instruction only; no interval for the pistol. Magazines: every 3–4 months. Also "Have your firearm serviced regularly by a qualified pistolsmith." | "KEEP YOUR FIREARM CLEAN AT ALL TIMES" ; "cleaning magazines every 3-4 months is normally sufficient" | https://s3.us-east-2.amazonaws.com/s3.support.springfield-armory.com/downloads/manuals/production/preview-hellcat-manual/hellcat-manual-44d8fd1a4f36ba012d74a3d706f0d28e.pdf |
| **CZ** — CZ P-10 Instruction Manual, 03/2026 edition, "Cleaning the Pistol" | Each time you use it; if it gets wet; as soon as possible after shooting; at least once a year in a temperate climate; up to monthly in tropical or demanding conditions | "At least once a year in a temperate climate" | https://czubpimstorage.blob.core.windows.net/strapi-pim/assets/735342000431_CZ_P_10_03_2026_en_es_cs_de_fr_c63694f080.pdf |

Note the Glock discrepancy: the printed manual (10-25 edition) says "at least once a year"; the US website says at least once a month if unused. Cite whichever you quote by its own URL. The web-page wording was read through a summarising fetch tool; confirm by eye.

## B2. NSSF and NRA publications

| Source | What it says | Short quote | URL |
|---|---|---|---|
| **NSSF**, Firearm Safety rules | No cleaning schedule. Says to clean the bore and check for obstructions right before shooting, and that a firearm needs periodic inspection and service. | "it requires periodic inspection, adjustment and service" | https://www.nssf.org/safety/rules-firearms-safety/ |
| **NRA Shooting Illustrated**, Sheriff Jim Wilson, "How Often Should You Clean Your Concealed-Carry Guns?", 29 Dec 2017 | Carry gun: field-stripped, cleaned and lubricated after every range trip; full teardown about once a year (with a new recoil spring); carry ammo shot and replaced about every two months. No round counts. | "field stripped, cleaned and lubricated" | https://www.shootingillustrated.com/content/how-often-should-you-clean-your-concealed-carry-guns |
| **NRA American Rifleman**, "How To Clean A Handgun" | Says the industry agrees cleaning matters but disagrees on frequency; need depends on the gun and how much it is shot. (From search summary; article not opened.) | — | https://www.americanrifleman.org/articles/properly-clean-handgun/ |
| **NRA Shooting Sports USA**, "How Often Should You Clean Your Smallbore Rifle?" (reprint of a 1984 NRA seminar) | A panelist suggests cleaning a smallbore rifle after a box of ammunition. Rifle-specific; from search summary, not opened. | — | https://ssusa.org/articles/2019/12/11/how-often-should-you-clean-your-smallbore-rifle |

## B3. Recoil spring replacement intervals

| Source | Statement | Tag | URL |
|---|---|---|---|
| **CZ** P-10 manual, 03/2026 | Only when used solely with a suppressor and reflex sight: replace the return spring assembly every 2,000 rounds. No general interval given. Quote: "after every 2,000 rounds". | PRIMARY | https://czubpimstorage.blob.core.windows.net/strapi-pim/assets/735342000431_CZ_P_10_03_2026_en_es_cs_de_fr_c63694f080.pdf |
| **Glock** IFU (10-25) | No recoil-spring round count anywhere in the manual. | PRIMARY (absence) | Glock PDF above |
| **SIG Sauer** P320 manual REV 15 | No recoil-spring round count in the manual. Says the recoil spring and guide are serviced as one assembly. Forum posts cite 5,000 rounds (P320) and 2,500 (P365) as SIG figures: NOT CONFIRMED. | PRIMARY (absence) | SIG PDF above |
| **Smith & Wesson** M&P M2.0 manual | No recoil-spring interval. | PRIMARY (absence) | S&W PDF above |
| **Ruger** American Pistol manual | No recoil-spring interval. | PRIMARY (absence) | Ruger PDF above |
| **Springfield Armory** Hellcat manual | No recoil-spring interval. Forum claims of 2,500 rounds: NOT CONFIRMED. | PRIMARY (absence) | Springfield PDF above |
| **NRA American Rifleman** Q&A, John W. Treakle (Oct 2005 issue, posted 15 Jul 2022) | Quality springs should manage a minimum of 3,000–5,000 cycles; function changes (ejection pattern, failures to feed/chamber) are the better signal. Quote: "minimum of 3,000 to 5,000 firing cycles before changing". | THIRD-PARTY (NRA) | https://www.americanrifleman.org/content/rifleman-q-a-when-to-replace-recoil-springs |
| **NRA Family**, NRA Staff, 23 Jun 2018 | Springs in modern striker-fired pistols "should be good up to about 5,000 rounds"; check the owner's manual. | THIRD-PARTY (NRA) | https://www.nrafamily.org/content/when-should-i-replace-my-gun-s-springs |

## B4. Honest consensus

- There is **no single official round-count rule**. Of six manufacturers checked, only SIG gives a number for cleaning (every 500 rounds at minimum, or every day the gun is fired). The rest give triggers, not counts.
- The common trigger across makers: clean after shooting. Glock ("after each time it is fired"), CZ ("Each time you use it"), SIG ("every day the pistol is fired"), S&W (routine maintenance after firing). Ruger says only "at regular intervals".
- Everyone adds: clean after rain, sweat, dust, sand, salt water or a drop.
- Idle guns: Glock says at least monthly (website) or yearly (manual); CZ says yearly in a temperate climate, up to monthly in harsh ones.
- Carry / defensive guns: after every range trip, per NRA Shooting Illustrated (Wilson), which matches the maker manuals.
- Competition round counts between cleanings (e.g. "every 1,000–2,000 rounds"): I found **no reputable source** stating one, so nothing is included. If the guide wants a range, label it "common practice, not a manufacturer rule" and source it separately.
- Recoil springs: no checked manufacturer manual gives a general round count. The only numbers come from NRA publications (3,000–5,000 cycles; about 5,000 rounds for striker-fired pistols) and CZ's suppressor-only 2,000 rounds. Present these as rules of thumb.

---

# Could not confirm

1. Anything read directly off practiscore.com, community.practiscore.com or support.practiscore.com (all bot-walled, HTTP 403). All PractiScore UI facts are from search-index snippets or club tutorials.
2. Exact USPSA results column headers on PractiScore ("Place", "Match Pts", "Match %", "Stage Pts", "Stage %", "Proc", "Time", "Hit Factor") and whether the default view is labelled "Overall" or "Combined".
3. Whether match search has a date filter or a distance-radius filter; exact filter labels.
4. Current Dashboard tab names ("Recent Events", "Find Events", calendar) and what a signed-in user sees today.
5. The difference between `/results/new/`, `/results/all/` and `/results/html/` URLs.
6. Meaning of "Bon" and "Finger PE" columns on IDPA results pages.
7. Any competitor-facing export (CSV/PDF) on the website; contents of practiscore.com/tutorials/faqs and practiscore.com/clubs/api.
8. Whether support.practiscore.com has help articles at all (403).
9. USPSA Appendix B hit values (A/C/D by power factor): taken from a club tutorial, appendix not opened. Full verbatim text of rule 9.2.2.1.
10. Year of the Competitor app's "Nov 14" update; Android price.
11. SIG 5,000-round / 2,500-round and Springfield 2,500-round recoil-spring figures (forum claims only).
12. Any reputable source for competition-shooter round counts between cleanings.
13. That the cdn.shopify.com host of the S&W manual belongs to Smith & Wesson (the document itself is S&W's, © 2021).
14. Exact wording of the Glock US web page (read via a summarising tool); the two NRA articles in B2 marked "not opened".
15. Manuals checked are one model per maker (Glock Gen6 IFU, SIG P320, S&W M&P M2.0, Ruger American Pistol, Springfield Hellcat, CZ P-10); other models may differ.
