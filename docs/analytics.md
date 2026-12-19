# Website analytics

The site sends cookieless events straight to PostHog (project key in
`lib/analytics.ts`). No SDK, no cookies, no recordings; a visit is one browser
tab. Only production hosts (`*.zeropointlog.com`) send; localhost and Vercel
previews log to the console.

## Events

| Event | When | Useful properties |
|---|---|---|
| `$pageview` | Every page and route change | `$pathname`, `channel`, `landing_page`, `landing_referring_domain`, `utm_*`, `platform` |
| `$pageleave` | The page is closed, hidden or left | `$prev_pageview_duration` (s), `$prev_pageview_max_scroll_percentage` |
| `scroll_depth` | 25, 50, 75, 100 % of the page, once each | `depth` |
| `section_view` | A `[data-track-view]` block reaches mid-screen | `section`: home sections; `tool_result_card` (app card under a calculator result) and `tool_handoff` (end of the tool page); `guide_card` (app card mid-guide) and `guide_handoff` (end of the guide); `guide:<heading>`; `qr` |
| `tool_used` | First input in a calculator, or a practice test starts | `tool` (slug) |
| `quiz_start`, `quiz_finish` | FSC practice test: a run starts; its last question is answered and the score opens | `quiz`, `mode` (`full`, `topic`, `missed`), `topic`; on finish also `right`, `total` and, for a full test, `passed` |
| `printable_download` | A `/printables/*.pdf` link is clicked | `file`, `placement` |
| `link_click` | Any other link | `placement` (header, menu, footer, body or a `data-placement`), `target`, `external`, `text` |
| `store_click` | App Store / Google Play button | `store`, `placement` (`tool_result_card`, `guide_card`, `tool_<slug>`, `guide_<slug>`, `hero`, …), `campaign` |
| `web_app_click` | A link to app.zeropointlog.com | `placement`, `target` |
| `store_redirect`, `qr_open` | `/dl` redirect (server); `qr_open` when it came from a QR code | see `app/dl/route.ts` |

`channel` is one value per visit: organic_search, ai_search, social, referral,
email, paid, qr or direct (`lib/channel.ts`).

## Set up once in PostHog

1. **Web analytics** (left menu › Web analytics). Works from `$pageview` and
   `$pageleave`: visitors, views, bounce rate, time on page, top pages,
   referrers, countries and devices. Add a filter `$host = www.zeropointlog.com`.
2. **Dashboard "Website"**, with these insights:
   - Trends: unique visitors per day, broken down by `channel`.
   - Trends: `$pageview` per day for `$pathname` starting with `/guides` and `/tools`.
   - Table: top `landing_page` by visitors, with store_click count beside it.
   - Funnel **Visit → app store**: `$pageview` → `store_click` (conversion window 30 min), broken down by `landing_page`. This is the main "where do we lose them" view.
   - Funnel **Guide reader**: `$pageview` (pathname starts with `/guides/`) → `section_view` = `guide_card` → `scroll_depth` = 75 → `store_click` (by `placement`: `guide_card` vs `guide_<slug>`).
   - Funnel **Calculator**: `$pageview` (`/tools/…`) → `tool_used` → `section_view` = `tool_result_card` → `store_click`. Break down `store_click` by `placement` to compare the result card with the end-of-page hand-off.
   - Funnel **Home**: `$pageview` (`/`) → `section_view` features → matches → pro → `store_click`.
   - Trends: `printable_download` by `file`.
   - Paths: starting at `/guides` or `/tools`, to see where readers go next (`link_click.target`).
3. **Actions** (optional): name `store_click OR web_app_click` "Converted" so funnels read cleanly.

## Elsewhere

- **Search Console and Bing Webmaster Tools**: the searches people typed, impressions, clicks and position per page. PostHog can't see these.
- **App Store Connect › App Analytics › Sources › Campaigns**: installs by the `ct` campaign the store buttons add, with the provider token `pt=128412466` and `mt=8` (App Analytics only counts a `ct` with its `pt`). Guides, calculators and drills set their own campaign (`guide-<slug>`, `tool-<slug>`, `drill-<slug>`, `drills`); landing pages use the page name (`idpa`, `uspsa`); anything else gets the page name when clicked. A visit that arrived with its own `utm_campaign` (an ad or email) keeps that campaign instead.
- **Google Play Console › Acquisition**: installs by the `utm_*` referrer: source `zeropointlog.com`, medium `guide`, `tool`, `drill` or `website`, and the same campaign as the App Store.
- **Custom product pages**: competition pages (`/uspsa`, USPSA, Steel Challenge and both-sport guides, every calculator but the IDPA ones, drills) open the Competition page; `/idpa` and the IDPA guides and calculators open the IDPA page (`appStorePpids` in `content/site.ts`).

## QR codes

Desktop QR codes open `/dl?c=<campaign>`, which sends the phone to its store and logs `qr_open` (server). Campaigns: `home`, `tool-<slug>`, `guide-<slug>`, `drill-<slug>`, `drills`, and `printable_<file>` for the codes printed on the PDFs. Codes on pages with a custom product page also send its `ppid`.
