import { useState } from "react";
import { fanPhotos, photos } from "../data/photos";
import { sections } from "../data/content";
import { usePhotoNavigation, wrapIndex } from "../hooks/usePhotoNavigation";
import {
  Controls,
  PhotoImage,
  ContactButton,
  Heading,
} from "../components/Shared";
export function AboutSpace() {
  const [index, setIndex] = useState(0);
  const move = (step: number) =>
    setIndex((i) => wrapIndex(i + step, fanPhotos.length));
  const gestures = usePhotoNavigation(move);
  const active = photos[fanPhotos[index]];
  const mid = Math.floor(fanPhotos.length / 2);
  return (
    <section className="spread wrap" id="espaco">
      <div>
        <Heading section="espaco" />
        <p>{sections.espaco.description}</p>
        <ContactButton section="espaco" />
      </div>
      <div className="fan-wrap">
        <div
          id="fan"
          role="group"
          tabIndex={0}
          aria-label="Fotografias dos ambientes"
          {...gestures}
        >
          {fanPhotos.map((id, i) => {
            const offset = wrapIndex(i - index + mid, fanPhotos.length) - mid;
            return (
              <PhotoImage
                sizes="(max-width: 680px) 48vw, 26vw"
                key={id}
                id={id}
                draggable={false}
                aria-hidden={i !== index}
                style={{
                  transform: `translateX(${offset * 32}%) rotate(${offset * 8}deg) scale(${1 - Math.abs(offset) * 0.12})`,
                  opacity: Math.abs(offset) > 2 ? 0 : 1,
                  zIndex: mid + 1 - Math.abs(offset),
                }}
              />
            );
          })}
        </div>
        <div className="bar">
          <div id="fan-caption" aria-live="polite">
            {active.caption}
            <small>{active.tags}</small>
          </div>
          <Controls label="Ambientes" onStep={move} />
        </div>
      </div>
    </section>
  );
}
