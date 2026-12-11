# Builds index.html (the before/after review page) from pairs/*-before.jpg and *-after.jpg.
# python3 docs/design/graphics-pass/build-review.py
import os, html
here = os.path.dirname(os.path.abspath(__file__))
notes = {
 "idpa-stats-1440": ("/idpa · stats at a glance (desktop)", "Rotated crops with a clipped 'Raw 75.67', floating chips and arcs became three straight code-drawn cards. '19 points down' now sits in the You row, and the sum adds up."),
 "idpa-stats-390": ("/idpa · stats at a glance (phone)", "The cut-off crop and the 2×2 figures became the same three cards; each card's headline carries one figure."),
 "idpa-steps-1440": ("/idpa · import steps", "The steps reuse the results and 'where the time went' cards instead of the clipped crops."),
 "idpa-hero-1440": ("/idpa · hero phone", "Phone straightened, so the screen text is sharp."),
 "idpa-screens-1440": ("/idpa · five real screens", "The fan keeps its stagger without the ±3–6° tilt; captions are straight."),
 "idpa-features-1440": ("/idpa · score, place and gap", "Phones straightened."),
 "idpa-close-1440": ("/idpa · closing", "Side phones straightened."),
 "home-hero-1440": ("Home · hero devices", "Laptop and phone straightened. The chips on leader lines are an open owner decision."),
 "home-pro-1440": ("Home · What Pro gets you", "Phones straightened."),
 "uspsa-row-1440": ("/uspsa · feature row", "The screen phone is straight; the props keep their tilt."),
 "log-row-1440": ("/shooting-log-app · feature row", "The screen phone is straight."),
 "get-hero-1440": ("/get · hero fan (desktop)", "Side phones straightened."),
 "get-hero-390": ("/get · hero fan (phone)", "Side phones straightened."),
 "diagram-idpa-target-1440": ("IDPA target diagram (desktop)", "Full column width, labels at 12 px or more, top label no longer clipped."),
 "diagram-idpa-target-390": ("IDPA target diagram (phone)", "Readable labels on phone."),
 "diagram-uspsa-target-1440": ("USPSA target diagram (desktop)", "Full column width, labels at 12 px or more."),
 "diagram-uspsa-target-390": ("USPSA target diagram (phone)", "Readable labels on phone."),
 "diagram-dot-torture-1440": ("Dot Torture (desktop)", "The instructions are real text, not 6 px SVG captions."),
 "diagram-dot-torture-390": ("Dot Torture (phone)", "The instructions are readable on phone."),
 "diagram-el-presidente-1440": ("El Presidente setup (desktop)", "Redrawn so the setup fills the frame; labels readable."),
 "diagram-el-presidente-390": ("El Presidente setup (phone)", "Readable on phone."),
}
og = {"og-home": "Home", "og-idpa": "/idpa", "og-uspsa": "/uspsa", "og-guides": "/guides", "og-guides_best-shooting-log-apps": "Best shooting log apps", "og-guides_steel-challenge": "Steel Challenge guide", "og-drills_mozambique-drill": "Mozambique drill", "og-tools": "/tools", "og-tools_hit-factor-calculator": "Hit factor calculator"}
for k, v in og.items(): notes[k] = (f"Share image · {v}", "One straight real phone or the page's own art; the title is clear of the art; no tape chips or second font. Owner choice: the new Bone card versus the old orange band.")
pairs = sorted({f.rsplit("-", 1)[0] for f in os.listdir(os.path.join(here, "pairs")) if f.endswith("-after.jpg")}, key=lambda k: list(notes).index(k) if k in notes else 999)
cards = []
for k in pairs:
    t, d = notes.get(k, (k, ""))
    b = f"pairs/{k}-before.jpg"
    before = f'<img src="{b}" alt="Before: {html.escape(t)}" loading="lazy">' if os.path.exists(os.path.join(here, b)) else "<p class=none>No before (new)</p>"
    cards.append(f'''<section class="pair" data-key="{k}"><header><h2>{html.escape(t)}</h2><p>{html.escape(d)}</p>
<label><input type="checkbox" class="keep"> keep the before</label></header>
<div class="grid"><figure><figcaption>Before</figcaption>{before}</figure><figure><figcaption>After</figcaption><img src="pairs/{k}-after.jpg" alt="After: {html.escape(t)}" loading="lazy"></figure></div></section>''')
page = f'''<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Graphics pass: before and after</title><style>
:root{{--paper:#f5f4f1;--ink:#161614;--muted:#55564d;--line:#dcdad4;--orange:#ff5a1f}}
*{{box-sizing:border-box}}body{{margin:0;background:var(--paper);color:var(--ink);font:16px/1.5 system-ui,-apple-system,sans-serif}}
main{{width:min(100% - 40px,1600px);margin:40px auto}}h1{{font-size:36px;letter-spacing:-.02em;margin:0}}.lede{{color:var(--muted);max-width:70ch}}
.bar{{position:sticky;top:0;z-index:2;display:flex;gap:12px;align-items:center;padding:12px 0;background:var(--paper);border-bottom:1px solid var(--line)}}
button{{font:inherit;font-weight:700;padding:8px 16px;border-radius:999px;border:0;background:var(--ink);color:var(--paper);cursor:pointer}}
.pair{{margin:36px 0;padding:20px;border-radius:18px;background:#fff;box-shadow:0 1px 0 var(--line)}}.pair h2{{margin:0;font-size:20px}}.pair p{{margin:4px 0 8px;color:var(--muted)}}
.grid{{display:grid;grid-template-columns:1fr 1fr;gap:16px;align-items:start}}@media(max-width:800px){{.grid{{grid-template-columns:1fr}}}}
figure{{margin:0}}figcaption{{font-size:13px;font-weight:800;color:var(--muted);margin-bottom:6px}}img{{display:block;width:100%;height:auto;border-radius:10px;border:1px solid var(--line)}}
.pair:has(.keep:checked) figure:last-child{{opacity:.35}}.none{{color:var(--muted)}}
</style></head><body><main>
<h1>Graphics pass: before and after</h1>
<p class="lede">Every graphic fixed in this pass, before on the left and after on the right, captured from the same pages at the same width. Tick "keep the before" on any you'd rather not ship, then copy your picks back to the chat. No fal.ai variants: nothing in the audit needed new illustration (see findings.md).</p>
<div class="bar"><button id="copy">Copy picks</button><span id="out" class="lede"></span></div>
{"".join(cards)}
</main><script>
document.getElementById("copy").onclick=()=>{{const keep=[...document.querySelectorAll(".pair")].filter(p=>p.querySelector(".keep").checked).map(p=>p.dataset.key);const t=keep.length?"Keep the before for: "+keep.join(", "):"Ship all afters.";navigator.clipboard.writeText(t);document.getElementById("out").textContent=t;}};
</script></body></html>'''
open(os.path.join(here, "index.html"), "w").write(page)
print(len(pairs), "pairs")
