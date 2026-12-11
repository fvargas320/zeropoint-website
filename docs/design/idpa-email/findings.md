# /idpa before the IDPA email blast: findings

Captured 2026-12-10 from production (`main` at 21af01d) with an iPhone user
agent at 375 and 390 px, a 375x667 first screen, and 1440 px desktop. Checked
against `design-critique`, `screen-rules`, `app-copy` and `customer-lens`
(the customer: an IDPA club shooter who taps a link in an email on their
phone). Screenshots: `before-*.png` in this folder.

Ranked by what costs installs first.

| # | Finding (in the shooter's words) | Rule | Fix | Effort |
|---|---|---|---|---|
| 1 | "I see a headline and a button, but not the app." At 375x667 the store button fits, but the phone art starts at y=600 and shows only the top of a photo. No proof of what I'd get. | customer-lens "payoff", screen-rules 4 | Phones: shorter h1 (38–52 px), 8-word lede, phone art cropped to the top of the real match screen (106.91 s, 13th of 30, 23.2 s behind the winner) right under the button. | S |
| 2 | "Two 'get the app' buttons follow me, and the bottom one covers what I'm reading." Header (sticky, *Get the app*) plus the bottom store bar on every scroll; the bar sits over section text (scoring table). | screen-rules 2 (one primary), "nothing covers content" | Header scrolls away with the hero on phones (`landing`), and the slim top store bar takes its place once the hero button is gone. One sticky action at a time, nothing over the content. | S |
| 3 | "It's long." 12,764 px at 375 (≈16 screens). 106.91 appears three times (hero timer, hero board, 02), and 03 "score, place and gap" (2,292 px) repeats 02 and the swipe row. | screen-rules 1, customer-lens "same fact twice" | Phones: drop the hero timer card and flip board (desktop keeps them), hide 03 (its figures move into 02 as a fourth chip), steps become three rows under the film. | M |
| 4 | Nine body text sizes (11–19 px). | design-critique typography | Collapse to 13 (caps labels) / 15 (small) / 17 (body) on phones. | S |
| 5 | Copy runs long: lede 18 words, step bodies 10–11 words, penalty notes 9–10 words, class-times lede 22 words. | app-copy (subtitle 8 words) | Lede "Import from PractiScore. See where every second went." Steps, penalty notes, class-times lede and note cut to ≤8 words; titles shortened ("IDPA 5x5 classifier times.", "Free to start. Pro for more."). | S |
| 6 | No in-body links to the IDPA tools and guides; they are only in menus. | SEO | Links from scoring (score calculator, target zones), 5x5 (classifier calculator, divisions and classes guide), steps (PractiScore results guide). | S |
| 7 | Schema: the app is only nested inside `WebPage.about`, so crawlers report "FAQPage only". Tool pages carry a `WebApplication` with no rating or reviews, which validators flag as an error at `@graph/0`. | SEO | Top-level `MobileApplication` (a SoftwareApplication) with the real 5.0 / 5 ratings and free offer, plus `WebPage` and `BreadcrumbList`; `FAQPage` kept. Tool pages: `WebPage` + `BreadcrumbList`. | S |
| 8 | Desktop: the 01 section repeats the app identity and both store buttons just below the hero's. | screen-rules 2 | Removed; the hero, the QR dock and the closing keep the stores. | S |
| 9 | The hero LCD "Match time" card reads like a shot timer, and the 1.5 app has none. | owner rule: released screens only | Removed on every screen size (owner, 2026-12-10). | S |
| 10 | On the phone first screen only the result line of the match screen shows; the "where the time went" payoff sits below the fold. | customer-lens "payoff" | The phone sits 27% of its width higher (the photo top is cut, with a fade), so "Where the time went" shows at y≈622 of 667 while the h1, line, button and Open in the app stay put. | S |

Desktop pass (1280, 1440, 1920, 2000): no text crosses the right edge and nothing is clipped except the screen-reader-only labels; every section sits in the centred 1440 px column, so there are no empty half-screens. Pairs: `before|after-first-{1280,1440,1920,2000}.jpg` and `before|after-full-*.jpg` (full pages scaled to 1200 px wide).

Checked and fine as is:

- Email tracking. `utm_medium=email` gives `channel=email` (`lib/channel.ts`). On a
  store tap, the App Store link gets `ct=<utm_campaign>&pt=128412466` and the Play
  link gets `referrer=utm_source=email&utm_medium=email&utm_campaign=<campaign>`
  (`lib/analytics.ts`), so the email shows as `idpa_launch` in App Store Connect
  campaigns and in the Play Console.
- No horizontal overflow at 320/360/375/390/440 before or after.
- The desktop QR dock never shows on phones (hidden by platform and under 960 px).
- Meta: title 46 characters + " — ZeroPoint"; description now leads with the
  email's promise, 148 characters.
- The hero phone is the LCP image: `priority`, sized `min(70vw, 300px)` on phones;
  the explainer video below loads lazily.
