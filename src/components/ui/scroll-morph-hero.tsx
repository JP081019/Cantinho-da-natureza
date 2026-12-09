import { heroPhotos, photos } from "../../data/photos";

import { useHeroMotion } from "../../hooks/useHeroMotion";
import "./scroll-morph-hero.css";

export function GalleryInterlude() {
  const ref = useHeroMotion();
  return (
    <section
      aria-labelledby="interlude-heading"
      className="hero morph-hero"
      ref={ref}
    >
      <div className="stage">
        <div className="orbit" aria-hidden="true">
          {heroPhotos.map((id) => (
            <figure className="shot" key={id}>
              <div className="card-turn">
                <img
                  src={"/images/transicao/" + id + ".jpeg"}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  draggable={false}
                />
                <span className="card-back">{photos[id].caption}</span>
              </div>
            </figure>
          ))}
        </div>
        <div className="copy-position">
          <div className="hero-copy">
            <h2 id="interlude-heading">
              Cada fotografia <em>guarda uma história.</em>
            </h2>
            <p>
              Descubra os detalhes, os encontros e os momentos que fazem do
              Cantinho da Natureza um lugar especial.
            </p>
            <a className="interlude-link" href="#galeria">
              Explorar a galeria ↓
            </a>
          </div>
        </div>
        <span className="scroll-cue" aria-hidden="true">
          <i className="bi bi-arrow-down-short" /> Role para explorar
        </span>
      </div>
    </section>
  );
}
