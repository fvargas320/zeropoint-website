# zeropointlog.com SEO plan

UX7, 2026-12-07. Goal: organic installs from IDPA and USPSA shooters, from
Google and from AI answers (ChatGPT, Perplexity, Google AI Overviews).

## Where the site stands (audit, live site 2026-12-07)

| Check | State |
|---|---|
| Pages | 10 indexable: `/`, `/get`, `/shooting-log-app`, `/ammo-inventory-app`, `/uspsa`, `/idpa`, `/support`, legal. `/get/<variant>` is `noindex` (right: ad copies). |
| Titles, descriptions, canonicals | Present and unique on every page. Good. |
| Structured data | Home (Organization, WebSite, MobileApplication, FAQPage), `/idpa` (WebPage, Breadcrumb, FAQPage), `/support` (FAQPage). **Missing on `/uspsa`, `/shooting-log-app`, `/ammo-inventory-app`** even though they show FAQs. |
| Sitemap | Generated, but no `lastmod`, and new pages must be added by hand. |
| robots.txt | Fine (blocks `/r/`, `/g/`, `/i/`). |
| AI crawlers | No `llms.txt`. robots allows GPTBot, PerplexityBot, ClaudeBot (no rule blocks them). |
| Apex domain | `zeropointlog.com` → `www` is a **307 (temporary)**. Should be 308/301 so links to the apex pass full weight. Vercel domain setting. |
| Content depth | Every page is a product pitch. Nothing answers the questions shooters actually type ("what hit factor do I need for B class", "IDPA 5x5 times", "how is USPSA classification calculated"). That is the gap. |
| Speed | Static Next.js, about 650 KB first load. Fine. |
| Search Console | Unknown: owner to confirm it is verified (see questions). |

## Keyword clusters

No paid keyword tool is connected, so priority is set by intent, how well we
can answer it with data we already own, and how weak the current results
are (forum threads, PDFs, old calculators). Confirm with Search Console
impressions 4–6 weeks after each batch.

| # | Cluster | Example searches | Intent | Our edge | Priority |
|---|---|---|---|---|---|
| 1 | USPSA hit factor and classifiers | hit factor calculator, uspsa hit factor, cm 99-11 hhf, uspsa classifier 03-03, what hit factor for b class | Tool / reference | The app ships the 2025 Classifier Committee HHFs for every active classifier and division (`rangeai/assets/competition/rules/uspsa.json`) | **1** |
| 2 | USPSA classification | uspsa classification calculator, how is uspsa classification calculated, uspsa class percentages | Tool / explainer | Same file: best 6 of the last 8, class bands, 110 % ceiling | **1** |
| 3 | IDPA scoring and 5x5 | idpa score calculator, idpa points down, idpa 5x5 classifier times, idpa classifier class times | Tool / reference | `idpa.json` edition 2026.2: seconds per point down, penalties, 5x5 thresholds by division | **1** |
| 4 | Match results analysis | practiscore results analysis, idpa match results app, uspsa match analysis app | Product | `/idpa`, `/uspsa` exist; strengthen schema and internal links | 2 |
| 5 | Shot timer / dry fire | shot timer app, dry fire par timer app, free shot timer iphone | Product | Mic shot timer and dry-fire par timer are in app 1.6.0, **not live yet**. Page ships release-gated ("coming in the next update" until the App Store shows 1.6.0) | 2 |
| 6 | Range / shooting log | range log app, shooting log book, shooting journal app, round count tracker | Product | `/shooting-log-app` exists; add synonyms, schema | 3 |
| 7 | Ammo inventory | ammo tracker app, ammo inventory app | Product | `/ammo-inventory-app` exists; add schema | 3 |

Not targeted: searches for PractiScore itself (navigational to their site,
and we must not read as affiliated). Never write "official" (IDPA, USPSA).

## Page list, ranked by impact

| Batch | Page | Type | Cluster |
|---|---|---|---|
| 1 | Technical fixes (below) | — | all |
| 1 | `/tools/hit-factor-calculator` | Calculator: A/C/D/M/NS/procedurals, power factor, time → hit factor, and % of HHF for a chosen classifier and division | 1 |
| 1 | `/tools/idpa-score-calculator` | Calculator: time + points down + PE/HNT/FTN/FP → final time | 3 |
| 1 | `/tools/idpa-classifier-calculator` | 5x5 and three-stage class times by division (tables) and a "which class is my time" box | 3 |
| 2 | `/uspsa/classification-calculator` | Best 6 of last 8 → class, with the rules explained | 2 |
| 2 | `/uspsa/classifiers` + `/uspsa/classifiers/[code]` | Programmatic: one page per active classifier with official HHFs per division and the hit factor needed for each class. Only HHFs whose source is the public Classifier Committee report; skip the ones USPSA publishes members-only | 1 |
| 2 | `/tools` hub | Lists the tools; linked from header Features menu and footer | all |
| 3 | `/shot-timer-app` | Release-gated product page (1.6.0) | 5 |
| 3 | `/learn/how-uspsa-classification-works`, `/learn/idpa-scoring-explained` | Short explainers written for AI answers (question headings, one-sentence answers first, tables) | 2, 3 |
| 4 | Refresh `/shooting-log-app` title and copy for "range log" | Copy | 6 |

Every tool page ends with one soft hand-off: "ZeroPoint does this for every
stage of your match" + store buttons (`StoreButtons` with its own
`placement`, so clicks show per tool).

## Internal linking

- Header Features menu gets "Tools" (calculator hub). Footer gets the tools.
- `/uspsa` links to the classification calculator and classifier list;
  `/idpa` links to the score calculator and 5x5 page (needs MK's OK:
  `/idpa` is the idpa.com ad page; a footer-only link if they prefer).
- Each classifier page links to its neighbours and to the calculator; each
  tool links to the matching sport page.
- Breadcrumb JSON-LD on every new page.

## Schema

| Page | Types |
|---|---|
| Home | as today |
| `/uspsa`, `/shooting-log-app`, `/ammo-inventory-app` | WebPage + BreadcrumbList + MobileApplication (existing `LandingJsonLd`) + FAQPage |
| Calculators | WebApplication (`applicationCategory: SportsApplication`, free) + BreadcrumbList + FAQPage for the short Q&A under each tool |
| Classifier pages | WebPage + BreadcrumbList + Dataset-free table (plain HTML table; no invented types) |

## Technical fixes (batch 1)

1. JSON-LD on `/uspsa`, `/shooting-log-app`, `/ammo-inventory-app`.
2. Sitemap from one list with `lastmod`, including new pages.
3. `/llms.txt`: what ZeroPoint is, the pages and tools, plain facts.
4. Apex → www as 308 (Vercel domain redirect setting).
5. Search Console + Bing Webmaster verified and the sitemap submitted (owner).

## Measuring

- PostHog: `$pageview` by `channel` = `organic_search` / `ai_search` and
  `landing_page` (see the analytics section of the UX7 hand-over).
- Search Console: impressions and clicks per new page, 4 and 8 weeks out.
- Success at 8 weeks: tool pages in the top 10 for their head term;
  organic search a visible channel in the acquisition dashboard.
