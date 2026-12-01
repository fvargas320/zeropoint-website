import styles from "./flip-tiles.module.css";

type Props = {
  /** What the tiles show, right-aligned; blank slots stay as empty tiles. */
  value: string;
  slots?: number;
  /** Orange digits, for the figure that matters most. */
  accent?: boolean;
  /** Inside a FlipIn: when this row starts flipping, in ms after it shows. */
  at?: number;
  className?: string;
};

/** A row of flip-board tiles, like a range scoreboard. Decorative: the
    figure it shows is always said in the text next to it. */
export function FlipTiles({ value, slots = value.length, accent = false, at, className }: Props) {
  const chars = value.padStart(slots, " ").split("");
  return (
    <span className={[styles.tiles, className].filter(Boolean).join(" ")} data-accent={accent || undefined} style={at === undefined ? undefined : ({ "--flip-at": `${at}ms` } as React.CSSProperties)} aria-hidden="true">
      {chars.map((c, i) => <i key={i} style={{ "--i": i } as React.CSSProperties} data-off={c === " " || undefined}>{c === " " ? "" : c}</i>)}
    </span>
  );
}
