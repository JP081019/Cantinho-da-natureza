import { celebrations, photos } from "../data/photos";
import { sections } from "../data/content";
import { ContactButton, Heading, PhotoImage } from "../components/Shared";
import type { OpenPhoto } from "../components/Lightbox";
export function Celebrations({ openPhoto }: { openPhoto: OpenPhoto }) {
  const items = celebrations.map((event) => event.photo);
  return (
    <section id="momentos" className="wrap">
      <div className="intro">
        <Heading section="momentos" />
        <p>{sections.momentos.description}</p>
      </div>
      <div className="mosaic">
        {items.map((id, index) => (
          <button
            key={id}
            aria-label={"Ampliar: " + photos[id].caption}
            onClick={() => openPhoto({ items, index })}
          >
            <PhotoImage sizes="(max-width: 680px) 88vw, 42vw" id={id} />
          </button>
        ))}
      </div>
      <ContactButton section="momentos" />
    </section>
  );
}
