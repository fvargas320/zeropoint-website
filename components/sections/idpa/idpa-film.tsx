import { LazyVideo } from "@/components/media/lazy-video";
import endSquare from "@/assets/images/idpa-video/end-1x1.webp";
import endWide from "@/assets/images/idpa-video/end-16x9.webp";
import startSquare from "@/assets/images/idpa-video/start-1x1.webp";
import startWide from "@/assets/images/idpa-video/start-16x9.webp";
import styles from "./idpa-film.module.css";

const label =
  "A 23-second walk through the app: share a match from PractiScore, your result in one tap, where the time went, each stage against the winner, head to head with anyone, and your class.";

/** The promo film at the head of "How it works": the three steps, played
    once in the app's own screens. Wide on a computer, square on a phone. */
export function IdpaFilm() {
  return (
    <div className={styles.film}>
      <LazyVideo
        className={styles.wide}
        sources={[{ src: "/video/idpa-explainer-16x9.webm", type: "video/webm" }, { src: "/video/idpa-explainer-16x9.mp4", type: "video/mp4" }]}
        startPoster={startWide}
        endPoster={endWide}
        label={label}
        sizes="(min-width: 1280px) 1180px, 92vw"
        controls
      />
      <LazyVideo
        className={styles.square}
        sources={[{ src: "/video/idpa-explainer-1x1.webm", type: "video/webm" }, { src: "/video/idpa-explainer-1x1.mp4", type: "video/mp4" }]}
        startPoster={startSquare}
        endPoster={endSquare}
        label={label}
        sizes="92vw"
        controls
      />
    </div>
  );
}
