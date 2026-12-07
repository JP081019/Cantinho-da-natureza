import { useRef } from "react";
import { sections, testimonials } from "../data/content";
import { Heading, Controls, ContactButton } from "../components/Shared";
export function Testimonials() {
  const ref = useRef<HTMLDivElement>(null);
  function move(step: number) {
    const list = ref.current;
    if (!list?.firstElementChild) return;
    list.scrollBy({
      left:
        step *
        (list.firstElementChild.clientWidth +
          parseFloat(getComputedStyle(list).gap)),
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "instant"
        : "smooth",
    });
  }
  return (
    <section className="wrap" id="historias">
      <div className="intro">
        <Heading section="historias" />
        <p>{sections.historias.description}</p>
      </div>
      <div
        className="reviews"
        role="region"
        tabIndex={0}
        aria-label="Avaliações do Google"
        ref={ref}
      >
        {testimonials.map((r) => (
          <figure key={r.author}>
            <span aria-hidden="true">“</span>
            <blockquote>{r.quote}</blockquote>
            <figcaption>
              {r.author}
              <small>{r.source}</small>
            </figcaption>
          </figure>
        ))}
      </div>
      <div className="bar">
        <ContactButton section="historias" />
        <Controls label="Depoimentos" onStep={move} />
      </div>
    </section>
  );
}
