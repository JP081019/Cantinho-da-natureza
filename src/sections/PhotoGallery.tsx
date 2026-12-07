import { useState } from "react";
import { galleryOrder, photos, type Category } from "../data/photos";
import { ContactButton, Heading, PhotoImage } from "../components/Shared";
import type { OpenPhoto } from "../components/Lightbox";
import "./gallery.css";
const filters = [
  ["all", "Todas as fotos"],
  ["space", "O espaço"],
  ["event", "Eventos"],
] as const;
export function PhotoGallery({ openPhoto }: { openPhoto: OpenPhoto }) {
  const [filter, setFilter] = useState<Category | "all">("all");
  const items = galleryOrder.filter(
    (id) => filter === "all" || photos[id].category === filter,
  );
  return (
    <section id="galeria" className="dark gallery-scroll">
      <div className="wrap">
        <Heading section="galeria" />
        <div className="filters" role="group" aria-label="Filtrar fotografias">
          {filters.map(([key, label]) => (
            <button
              key={key}
              aria-pressed={filter === key}
              onClick={() => setFilter(key)}
            >
              {label}
            </button>
          ))}
        </div>
        <div className="photo-wall" key={filter}>
          {items.map((id, index) => (
            <button
              className="wall-print"
              key={id}
              aria-label={"Ampliar: " + photos[id].caption}
              onClick={() => openPhoto({ items, index })}
            >
              <PhotoImage id={id} />
              <i className="bi bi-arrows-fullscreen" aria-hidden="true" />
            </button>
          ))}
        </div>
        <ContactButton section="galeria" />
      </div>
    </section>
  );
}
