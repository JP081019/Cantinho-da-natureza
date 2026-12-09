import { useEffect, useRef, useState } from "react";
import { Heading, PhotoImage, ContactButton } from "../components/Shared";
import { sections } from "../data/content";
import { venue } from "../data/venue";
import { photos, type PhotoId } from "../data/photos";
import "./hero.css";
const scenes = [
  {
    name: "O Espaço",
    icon: "flower1",
    main: "espaco-lounge-lago",
    detail: "altar-decorado-flores",
  },
  {
    name: "Natureza",
    icon: "tree",
    main: "ponte-madeira-jardim",
    detail: "gazebo-jardim",
  },
  {
    name: "Momentos",
    icon: "heart",
    main: "noiva-carro-classico",
    detail: "noivos-beijo-cerimonia",
  },
] as const satisfies readonly {
  name: string;
  icon: string;
  main: PhotoId;
  detail: PhotoId;
}[];
function BrandIntro() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    if (
      location.hash ||
      window.scrollY > 0 ||
      matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    try {
      if (sessionStorage.getItem("cantinho-intro")) return;
      sessionStorage.setItem("cantinho-intro", "1");
    } catch {
      return;
    }
    setVisible(true);
    const end = () => setVisible(false);
    const timer = setTimeout(end, 1000);
    window.addEventListener("keydown", end, { once: true });
    window.addEventListener("scroll", end, { once: true, passive: true });
    return () => {
      clearTimeout(timer);
      window.removeEventListener("keydown", end);
      window.removeEventListener("scroll", end);
    };
  }, []);
  return visible ? (
    <button
      className="brand-intro"
      onClick={() => setVisible(false)}
      aria-label="Ignorar apresentação"
    >
      <img src={venue.logo} alt="" />
      <span>Pular introdução</span>
    </button>
  ) : null;
}
export function Hero() {
  const [selected, setSelected] = useState(0);
  const frame = useRef<HTMLDivElement>(null);
  const scene = scenes[selected];
  return (
    <section id="inicio" className="venue-hero">
      <BrandIntro />
      <div className="venue-copy">
        <div className="eyebrow">
          {venue.city} · {venue.state}
        </div>
        <Heading section="inicio" />
        <p>{sections.inicio.description}</p>
        <div className="actions">
          <ContactButton section="inicio" />
          <a className="pill secondary" href="#espaco">
            Conheça o espaço{" "}
            <i className="bi bi-arrow-down" aria-hidden="true" />
          </a>
        </div>
      </div>
      <div
        className="scene"
        ref={frame}
        onPointerMove={(e) => {
          if (
            e.pointerType !== "mouse" ||
            matchMedia("(prefers-reduced-motion: reduce)").matches
          )
            return;
          const r = e.currentTarget.getBoundingClientRect();
          frame.current?.style.setProperty(
            "--detail-shift",
            ((e.clientX - r.left) / r.width) * 8 - 4 + "px",
          );
        }}
        onPointerLeave={() =>
          frame.current?.style.removeProperty("--detail-shift")
        }
      >
        <figure className="scene-frame">
          <div key={scene.main} className="scene-reveal">
            <PhotoImage
              id={scene.main}
              sizes="(max-width: 760px) 88vw, 49vw"
              loading="eager"
              fetchPriority="high"
            />
          </div>
        </figure>
        <div className="scene-detail">
          <PhotoImage
            key={scene.detail}
            id={scene.detail}
            sizes="15vw"
            alt=""
          />
        </div>
        <div className="scene-toolbar">
          <div className="scene-switch" role="group" aria-label="Escolher cena">
            <span
              aria-hidden="true"
              className="scene-indicator"
              style={{ transform: "translateX(" + selected * 100 + "%)" }}
            />
            {scenes.map((item, i) => (
              <button
                key={item.name}
                aria-pressed={i === selected}
                onClick={() => setSelected(i)}
              >
                <i className={"bi bi-" + item.icon} aria-hidden="true" />
                {item.name}
              </button>
            ))}
          </div>
          <p key={scene.name} aria-live="polite" className="scene-caption">
            {photos[scene.main].caption}
          </p>
        </div>
      </div>
    </section>
  );
}
