import { useEffect, useRef, useState, type FocusEvent } from "react";
import { reviews, type Review } from "../data/reviews";
import { venue } from "../data/venue";
import { ContactButton } from "../components/Shared";
import { Modal } from "../components/Modal";
import "./testimonials.css";

const pixelsPerSecond = 32;
const rows = [
  reviews.filter((_, index) => index % 2 === 0),
  reviews.filter((_, index) => index % 2 === 1),
];

function ReviewCard({
  review,
  duplicate,
  onRead,
}: {
  review: Review;
  duplicate: boolean;
  onRead: (review: Review) => void;
}) {
  const shortened = review.text.length > 143;
  const preview = shortened
    ? review.text.slice(0, 143).replace(/\s+\S*$/, "") + "…"
    : review.text;
  return (
    <li>
      <figure className="review-card">
        <figcaption>
          <strong>{review.author}</strong>
          <small title="Período indicado na data da coleta">
            {review.dateLabel} · Google
          </small>
        </figcaption>
        {review.rating && (
          <span
            className="review-stars"
            aria-label={review.rating + " de 5 estrelas"}
          >
            {"★".repeat(review.rating)}
          </span>
        )}
        <blockquote>
          {preview}
          {review.excerpt && !shortened ? "…" : ""}
        </blockquote>
        {review.excerpt && (
          <small className="review-excerpt">Trecho da avaliação</small>
        )}
        {shortened && (
          <button
            type="button"
            className="review-read"
            tabIndex={duplicate ? -1 : undefined}
            onMouseDown={duplicate ? (e) => e.preventDefault() : undefined}
            onClick={() => onRead(review)}
          >
            {review.excerpt ? "Ler trecho" : "Ler avaliação"}{" "}
            <span className="review-visually-hidden">de {review.author}</span>
          </button>
        )}
      </figure>
    </li>
  );
}

function ReviewRow({
  items,
  reverse,
  onRead,
}: {
  items: Review[];
  reverse: boolean;
  onRead: (review: Review) => void;
}) {
  const group = useRef<HTMLUListElement>(null);
  const rail = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const original = group.current;
    const track = rail.current;
    if (!original || !track || typeof ResizeObserver === "undefined") return;
    const size = () => {
      const width = original.getBoundingClientRect().width;
      if (width <= 0) return;
      track.style.setProperty("--review-distance", "-" + width + "px");
      track.style.setProperty(
        "--review-duration",
        width / pixelsPerSecond + "s",
      );
    };
    const observer = new ResizeObserver(size);
    size();
    observer.observe(original);
    return () => observer.disconnect();
  }, []);

  function resetScroll(event: FocusEvent<HTMLDivElement>) {
    if (
      !event.currentTarget.contains(event.relatedTarget) &&
      !matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      event.currentTarget.scrollLeft = 0;
    }
  }
  return (
    <div
      className="review-window"
      role="region"
      aria-label={
        reverse
          ? "Segunda fileira de depoimentos"
          : "Primeira fileira de depoimentos"
      }
      tabIndex={0}
      onBlur={resetScroll}
    >
      <div className="review-rail" ref={rail} data-reverse={reverse}>
        <ul className="review-group" ref={group}>
          {items.map((review) => (
            <ReviewCard
              key={review.id}
              review={review}
              duplicate={false}
              onRead={onRead}
            />
          ))}
        </ul>
        <ul className="review-group review-copy" aria-hidden="true">
          {items.map((review) => (
            <ReviewCard
              key={review.id}
              review={review}
              duplicate
              onRead={onRead}
            />
          ))}
        </ul>
      </div>
    </div>
  );
}

export function Testimonials() {
  const [paused, setPaused] = useState(false);
  const [active, setActive] = useState<Review | null>(null);
  const marquee = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const element = marquee.current;
    if (!element || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(([entry]) => {
      element.dataset.visible = String(entry.isIntersecting);
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      className="wrap testimonials"
      id="historias"
      aria-labelledby="reviews-title"
    >
      <div className="testimonials-intro">
        <div>
          <h2 id="reviews-title">
            Histórias de quem viveu <em>momentos especiais.</em>
          </h2>
          <p>
            Descubra o que as pessoas compartilham sobre suas experiências no
            Cantinho da Natureza.
          </p>
        </div>
        <div className="google-reviews">
          <span>Google Maps</span>
          <p>
            314 avaliações no Google <small>(total informado)</small>
          </p>
          <small>{reviews.length} depoimentos nesta seleção</small>
          <a href={venue.maps}>
            Ver avaliações no Google{" "}
            <i className="bi bi-arrow-up-right" aria-hidden="true" />
          </a>
        </div>
      </div>
      <div
        className="review-marquee"
        ref={marquee}
        data-paused={paused || active !== null}
      >
        {rows.map((items, index) => (
          <ReviewRow
            key={index}
            items={items}
            reverse={index === 1}
            onRead={setActive}
          />
        ))}
      </div>
      <div className="testimonials-actions">
        <ContactButton section="historias" />
        <button
          type="button"
          className="review-pause"
          onClick={() => setPaused((value) => !value)}
        >
          <i
            className={paused ? "bi bi-play" : "bi bi-pause"}
            aria-hidden="true"
          />
          {paused ? "Retomar movimento" : "Pausar movimento"}
        </button>
      </div>
      {active && (
        <Modal
          id="review-detail"
          label={"Avaliação de " + active.author}
          onDismiss={() => setActive(null)}
        >
          <h3>{active.author}</h3>
          <small>
            {active.dateLabel} · Google
            {active.excerpt ? " · Trecho da avaliação" : ""}
          </small>
          <blockquote>
            {active.text}
            {active.excerpt ? "…" : ""}
          </blockquote>
          {active.excerpt && <a href={venue.maps}>Ver avaliações no Google</a>}
        </Modal>
      )}
    </section>
  );
}
