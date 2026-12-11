import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** What sits in the right column. */
export type Art =
  /** One real app screen (a file in assets/og) in a straight phone. For app pages. */
  | { phone: string }
  /** The page's own hero art (a JPEG copy in assets/og/art). For guides and drills. */
  | { picture: string }
  /** A worked example on a white card, drawn in code. For the tools. */
  | { rows: [string, string][]; result: [string, string] }
  /** A plain list on a white card, drawn in code. For a hub without art. */
  | { list: string[] };

type Card = {
  eyebrow: string;
  /** The headline, a line each (at most three). A line that is still too wide wraps inside the title column. */
  lines: string[];
  art: Art;
};

// Two columns that never meet: the title column ends at TEXT_RIGHT, the art starts at ART_LEFT.
const PAD = 72;
const TEXT_W = 548;
const ART_LEFT = 676;
const ART_W = 1200 - PAD - ART_LEFT; // 452
const TEXT = { small: 22, body: 26, title: 66 };

const C = { bone: "#f5f4f1", ink: "#161614", muted: "#5c5a54", line: "#e7e5df", white: "#ffffff", orange: "#ff5a1f", orangeText: "#ad3a00", orangeLarge: "#e64a14" };

const asset = (file: string) => readFile(path.join(process.cwd(), "assets/og", file));
const dataUrl = async (file: string) =>
  `data:image/${file.endsWith("png") ? "png" : "jpeg"};base64,${(await asset(file)).toString("base64")}`;

const card: React.CSSProperties = {
  display: "flex",
  position: "absolute",
  left: ART_LEFT,
  top: (630 - ART_W) / 2,
  width: ART_W,
  height: ART_W,
  borderRadius: 28,
  background: C.white,
  boxShadow: "0 1px 2px #16161412, 0 18px 40px #16161414",
  overflow: "hidden",
};

/** The landing hero's phone: straight, with the faint orange rings behind it. */
function PhoneArt({ src }: { src: string }) {
  const cx = ART_LEFT + ART_W / 2;
  const width = 272;
  const inner = width - 12;
  return (
    <div style={{ display: "flex", position: "absolute", inset: 0 }}>
      {[600, 460, 320].map((d, i) => (
        <div key={d} style={{ display: "flex", position: "absolute", left: cx - d / 2, top: 345 - d / 2, width: d, height: d, borderRadius: 999, border: `2px solid ${C.orange}`, opacity: 0.14 + i * 0.04, background: i === 2 ? "#ff5a1f0f" : "transparent" }} />
      ))}
      <div style={{ display: "flex", position: "absolute", left: cx - width / 2, top: 52, padding: 6, borderRadius: 42, background: "#1b1b19", boxShadow: "0 0 0 2px #8d8a80, 0 24px 48px #16161433" }}>
        <img src={src} width={inner} height={Math.round(inner * 2.17)} style={{ borderRadius: 36, objectFit: "cover", objectPosition: "top" }} />
      </div>
    </div>
  );
}

function Example({ rows, result }: { rows: [string, string][]; result: [string, string] }) {
  return (
    <div style={{ ...card, flexDirection: "column", padding: "40px 40px 44px" }}>
      <div style={{ color: C.orangeText, fontSize: TEXT.small, fontWeight: 800, letterSpacing: 3 }}>EXAMPLE</div>
      <div style={{ display: "flex", flexDirection: "column", marginTop: 14 }}>
        {rows.map(([label, value]) => (
          <div key={label} style={{ display: "flex", justifyContent: "space-between", padding: "16px 0", borderBottom: `2px solid ${C.line}`, fontSize: TEXT.body }}>
            <span style={{ color: C.muted }}>{label}</span>
            <span style={{ color: C.ink, fontWeight: 800 }}>{value}</span>
          </div>
        ))}
      </div>
      <div style={{ display: "flex", flexDirection: "column", marginTop: "auto" }}>
        <span style={{ color: C.muted, fontSize: TEXT.body }}>{result[0]}</span>
        <span style={{ marginTop: 4, color: C.orangeLarge, fontSize: TEXT.title, fontWeight: 800, letterSpacing: -2, lineHeight: 1.05 }}>{result[1]}</span>
      </div>
    </div>
  );
}

function List({ items }: { items: string[] }) {
  return (
    <div style={{ ...card, flexDirection: "column", justifyContent: "center", padding: "24px 40px" }}>
      {items.map((item, i) => (
        <div key={item} style={{ display: "flex", alignItems: "center", padding: "15px 0", borderTop: i ? `2px solid ${C.line}` : "none", color: C.ink, fontSize: TEXT.body, fontWeight: 800 }}>
          <div style={{ display: "flex", width: 14, height: 14, marginRight: 18, borderRadius: 99, border: `3px solid ${C.orange}` }} />
          {item}
        </div>
      ))}
    </div>
  );
}

/** The share card: the page's headline on Bone, left, and on the right one
    straight app screen (app pages), the page's hero art (guides, drills) or a
    worked example (tools). Rendered at build time. */
export async function shareCard({ eyebrow, lines, art }: Card) {
  const image = "phone" in art ? art.phone : "picture" in art ? `art/${art.picture}.jpg` : null;
  const [bold, regular, logo, src] = await Promise.all([
    asset("jakarta-extrabold.ttf"),
    asset("jakarta-regular.ttf"),
    dataUrl("wordmark-ink.png"),
    image ? dataUrl(image) : Promise.resolve(""),
  ]);

  return new ImageResponse(
    (
      <div style={{ display: "flex", position: "relative", width: "100%", height: "100%", background: C.bone, fontFamily: "Jakarta", overflow: "hidden" }}>
        {"phone" in art && <PhoneArt src={src} />}
        {"picture" in art && (
          <div style={card}>
            <img src={src} width={ART_W} height={ART_W} style={{ objectFit: "cover" }} />
          </div>
        )}
        {"rows" in art && <Example rows={art.rows} result={art.result} />}
        {"list" in art && <List items={art.list} />}

        <div style={{ display: "flex", flexDirection: "column", position: "absolute", left: PAD, top: 64, bottom: 56, width: TEXT_W }}>
          <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", flexGrow: 1 }}>
            <div style={{ color: C.orangeText, fontSize: TEXT.small, fontWeight: 800, letterSpacing: 3 }}>{eyebrow.toUpperCase()}</div>
            <div style={{ display: "flex", flexDirection: "column", marginTop: 18, color: C.ink, fontSize: TEXT.title, fontWeight: 800, letterSpacing: -2.5, lineHeight: 1.06 }}>
              {lines.slice(0, 3).map((line) => (
                <span key={line}>{line}</span>
              ))}
            </div>
          </div>
          <div style={{ display: "flex", alignItems: "center" }}>
            <img src={logo} width={104} height={60} />
            <div style={{ marginLeft: 22, color: C.muted, fontSize: TEXT.body }}>Free on iPhone and Android</div>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Jakarta", data: bold, weight: 800, style: "normal" },
        { name: "Jakarta", data: regular, weight: 400, style: "normal" },
      ],
    },
  );
}
