// Every free printable target, for the gallery (components/guides/target-gallery)
// and the PDF script. No imports: scripts/printables.ts runs this with Node.

export type FunTarget = { slug: string; name: string; rule: string; alt: string };

/** The drawn targets: our own art (fal.ai GPT Image 2.5 flare, sources in
    assets/print/fun), one Letter sheet each, with a one-line game. */
export const funTargets: FunTarget[] = [
  { slug: "zombie", name: "Zombie", rule: "Head circle 10, chest circle 5, anywhere else 1.", alt: "a cartoon zombie with a circle on its forehead and one on its chest" },
  { slug: "ducks", name: "Duck gallery", rule: "Twelve ducks, twelve shots. White dot 2, duck 1.", alt: "three rows of four orange ducks, each with a white dot" },
  { slug: "robot", name: "Robot", rule: "Five white dials, five shots. Shut it down.", alt: "a tin robot with five white dials to aim at" },
  { slug: "cans", name: "Tin cans", rule: "Six cans, six shots. Start at the top.", alt: "six tin cans stacked in a pyramid on a wooden rail" },
  { slug: "trex", name: "T. rex", rule: "Two shots each: head, chest, leg. White circles score 10.", alt: "a cartoon T. rex with circles on its head, chest and leg" },
  { slug: "pins", name: "Bowling pins", rule: "Six pins, six shots. Hit them all for a strike.", alt: "six bowling pins in two rows" },
  { slug: "aliens", name: "Aliens", rule: "Aliens score 1, the saucer 3. Ten shots.", alt: "a flying saucer above five one-eyed aliens" },
  { slug: "balloons", name: "Balloons", rule: "Pop all nine. Fewest shots wins.", alt: "nine balloons in three sizes" },
  { slug: "fruit", name: "Fruit stand", rule: "Call a fruit, then hit it. Miss, and your friend calls.", alt: "nine fruits in a three by three grid" },
  { slug: "ornaments", name: "Christmas tree", rule: "Nine ornaments, nine shots. The star is worth 5.", alt: "a Christmas tree with nine round ornaments and a star" },
  { slug: "pumpkins", name: "Pumpkins", rule: "One shot in each, smallest first.", alt: "five carved pumpkins with funny faces" },
];

export type GalleryTarget = { slug: string; file: string; name: string; note: string; alt: string; /** Its own page, when it has one. */ guide?: string };
export type TargetGroup = { id: string; title: string; line: string; items: GalleryTarget[] };

const page = (slug: string) => `/printables/${slug}.pdf`;

export const zeroTargets: GalleryTarget[] = [
  { slug: "rifle-sight-in-target", file: page("rifle-sight-in-target"), name: "Sight-in grid", note: "1-inch squares, for 100 yards", alt: "a 1 inch grid with a black diamond in the middle", guide: "/guides/rifle-zero-target" },
  { slug: "rifle-25-yard-zero-target", file: page("rifle-25-yard-zero-target"), name: "AR-15 zero at 25 yards", note: "36, 50, 100 and 200 yard zeros", alt: "four aiming squares, each with a circle where the group should land", guide: "/guides/rifle-zero-target" },
  { slug: "red-dot-zero-target", file: page("red-dot-zero-target"), name: "Pistol red dot", note: "1-inch grid, for 10 to 25 yards", alt: "a 1 inch grid for zeroing a pistol red dot", guide: "/guides/zero-a-pistol-red-dot" },
];

export const funGallery: GalleryTarget[] = [
  ...funTargets.map((t) => ({ slug: `${t.slug}-target`, file: page(`${t.slug}-target`), name: t.name, note: t.rule, alt: t.alt })),
  { slug: "tic-tac-toe-target", file: page("tic-tac-toe-target"), name: "Tic-tac-toe", note: "Two players, one shot a turn.", alt: "a tic-tac-toe board with a circle in each square" },
  { slug: "battleship-target", file: page("battleship-target"), name: "Battleship", note: "Sink five ships. Fewest shots wins.", alt: "five ships on a six by six grid" },
];

export const targetGroups: TargetGroup[] = [
  {
    id: "practice", title: "Practice", line: "Bullseyes and dots that fit one sheet.",
    items: [
      { slug: "bullseye-target", file: page("bullseye-target"), name: "Bullseye", note: "Rings 6 to 10", alt: "a bullseye with rings numbered 6 to 10" },
      { slug: "five-bullseye-target", file: page("five-bullseye-target"), name: "Five bullseyes", note: "Compare guns or ammo", alt: "five small numbered bullseyes" },
      { slug: "b8-target", file: page("b8-target"), name: "B-8", note: "Full size, 25 yards", alt: "a B-8 pistol target with a black center", guide: "/guides/b8-target" },
      { slug: "dot-torture-target", file: page("dot-torture-target"), name: "Dot Torture", note: "50 shots at 3 yards", alt: "the Dot Torture drill target with ten dots", guide: "/drills/dot-torture" },
    ],
  },
  { id: "zero", title: "Zero a gun", line: "Grids that show how far to move your sight.", items: zeroTargets },
  {
    id: "silhouettes", title: "Silhouettes", line: "Full size on six sheets, or one third size on one.",
    items: [
      { slug: "silhouette-target", file: page("silhouette-target-six-sheets"), name: "Silhouette", note: "Full size, six sheets", alt: "a plain silhouette with two chest circles", guide: "/guides/silhouette-target" },
      { slug: "b27-target", file: page("b27-target-six-sheets"), name: "B-27", note: "Full size, six sheets", alt: "a B-27 silhouette with oval rings", guide: "/guides/b27-target" },
      { slug: "fbi-q-target", file: page("fbi-q-target-six-sheets"), name: "FBI Q", note: "Full size, six sheets", alt: "an FBI Q bottle-shaped target", guide: "/guides/fbi-q-target" },
    ],
  },
];
