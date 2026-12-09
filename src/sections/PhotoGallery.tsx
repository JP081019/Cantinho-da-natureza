import { useEffect, useRef, useState } from "react";
import {
  galleryOrder,
  photos,
  type Category,
  type PhotoId,
} from "../data/photos";
import { ContactButton, PhotoImage } from "../components/Shared";
import type { OpenPhoto } from "../components/Lightbox";
import { GalleryTunnel } from "./GalleryTunnel";
import "./gallery.css";

const filters = [
  ["all", "Todas as fotos"],
  ["space", "O espaço"],
  ["event", "Eventos"],
] as const;
const selection = [
  "noiva-carro-classico",
  "espaco-lounge-lago",
  "noivos-arco-flores-vermelhas",
  "noivos-danca-decoracao-noturna",
  "cerimonia-gramado",
  "noivos-beijo-na-ponte",
  "decoracao-mesa-flores",
  "noiva-ponte-iluminada-noite",
] as const satisfies readonly PhotoId[];
const orderedPhotos = [
  ...selection,
  ...galleryOrder.filter(
    (id) => !selection.some((featured) => featured === id),
  ),
];
const pageSize = selection.length;

export function PhotoGallery({ openPhoto }: { openPhoto: OpenPhoto }) {
  const [filter, setFilter] = useState<Category | "all">("all");
  const [limit, setLimit] = useState<number>(pageSize);
  const wall = useRef<HTMLDivElement>(null);
  const transition = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const element = transition.current;
    if (!element || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        const leavingAtTop =
          entry.boundingClientRect.top < (entry.rootBounds?.top ?? 0);
        const threshold = leavingAtTop ? 0.55 : 0.15;
        element.dataset.visible = String(entry.intersectionRatio >= threshold);
      },
      { rootMargin: "-135px 0px 0px", threshold: [0.15, 0.55] },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  const items = orderedPhotos.filter(
    (id) => filter === "all" || photos[id].category === filter,
  );
  const visible = items.slice(0, limit);

  function showMore() {
    setLimit(limit + pageSize);
    requestAnimationFrame(() => {
      wall.current?.querySelectorAll("button")[limit]?.focus();
    });
  }

  return (
    <section
      id="galeria"
      className="dark gallery-scroll"
      aria-labelledby="gallery-title"
    >
      <div className="gallery-transition" ref={transition}>
        <div className="gallery-transition-copy">
          <h2 id="gallery-title">Prepare-se para entrar nessa história.</h2>
          <p>
            Cada imagem é um convite para viver esses momentos de uma nova
            perspectiva.
          </p>
          <i className="bi bi-arrow-down" aria-hidden="true" />
        </div>
      </div>
      <GalleryTunnel />
      <div className="wrap">
        <div id="galeria-fotos" tabIndex={-1}>
          <div className="gallery-complement">
            <h2>Cada detalhe merece ser visto de perto.</h2>
            <p>
              Explore mais alguns momentos registrados no Cantinho da Natureza.
            </p>
          </div>
          <div
            className="filters"
            role="group"
            aria-label="Filtrar fotografias"
          >
            {filters.map(([key, label]) => (
              <button
                key={key}
                aria-pressed={filter === key}
                onClick={() => {
                  setFilter(key);
                  setLimit(pageSize);
                }}
              >
                {label}
              </button>
            ))}
          </div>
          <div
            className="photo-wall"
            ref={wall}
            aria-label="Fotografias da galeria"
          >
            {visible.map((id, index) => (
              <button
                className="wall-print"
                key={id}
                aria-label={"Ampliar: " + photos[id].caption}
                onClick={() => openPhoto({ items: visible, index })}
              >
                <PhotoImage
                  sizes="(max-width: 680px) 44vw, (max-width: 1000px) 28vw, 22vw"
                  id={id}
                />
                <i className="bi bi-arrows-fullscreen" aria-hidden="true" />
              </button>
            ))}
          </div>
          <div className="gallery-actions">
            {visible.length < items.length && (
              <button type="button" className="gallery-more" onClick={showMore}>
                Ver mais fotos <i className="bi bi-plus" aria-hidden="true" />
              </button>
            )}
            <ContactButton section="galeria" />
          </div>
          <span className="gallery-status" role="status">
            {visible.length} de {items.length} fotos exibidas
          </span>
        </div>
      </div>
    </section>
  );
}
