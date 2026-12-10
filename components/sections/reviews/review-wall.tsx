import { reviews, type Review } from "@/content/reviews";
import { rating, stores } from "@/content/site";
import styles from "./review-wall.module.css";

function Card({ review, hidden }: { review: Review; hidden?: boolean }) {
  return (
    <li className={styles.card} aria-hidden={hidden || undefined}>
      <span className={styles.tape} aria-hidden="true" />
      <p className={styles.stars} aria-label={`${review.stars} out of 5 stars`}>{"★".repeat(review.stars)}</p>
      <blockquote>
        <p className={styles.title}>{review.title}</p>
        <p className={styles.body}>{review.body}</p>
      </blockquote>
      <p className={styles.by}>{review.author}</p>
    </li>
  );
}

/** Real App Store reviews as notes taped to the page, drifting past in one
    row. The row is the list twice (one run, wider than a big monitor) and
    then that run again, so the loop has no seam; repeats are hidden from
    screen readers. Every card is the same size. Hover or focus pauses it, and
    reduced motion gets a row you can scroll. */
export function ReviewWall({ title = "What shooters say." }: { title?: string }) {
  // Five cards at 340px is about 1,700px; twice that covers any screen.
  const run = [...reviews, ...reviews];
  return (
    <section className={styles.section} aria-labelledby="reviews-title" data-track-view="reviews">
      <div className={`wrap ${styles.head}`}>
        <p className="eyebrow">From the App Store</p>
        <h2 id="reviews-title">{title}</h2>
        <a className={styles.score} href={stores.appStore} data-store="app_store">
          <span className={styles.big}>{rating.value}</span>
          <span><span className={styles.stars} aria-hidden="true">★★★★★</span><br />Average on the {rating.source}</span>
        </a>
      </div>
      <div className={styles.rows}>
        <ul className={styles.row} aria-label="App Store reviews">
          {[...run, ...run].map((review, i) => (
            <Card key={i} review={review} hidden={i >= reviews.length} />
          ))}
        </ul>
      </div>
    </section>
  );
}
