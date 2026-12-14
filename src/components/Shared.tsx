import type { ImgHTMLAttributes } from "react";
import { photos, photoPreviewUrl, photoSrcSet, type PhotoId } from "../data/photos";
import { sections, type SectionId } from "../data/content";
import { whatsapp } from "../data/venue";
export function PhotoImage({
  id,
  sizes,
  ...props
}: { id: PhotoId } & Omit<ImgHTMLAttributes<HTMLImageElement>, "id" | "src">) {
  return (
    <img
      loading="lazy"
      decoding="async"
      src={photoPreviewUrl(id)}
      srcSet={sizes ? photoSrcSet(id) : undefined}
      sizes={sizes}
      alt={photos[id].caption}
      {...props}
    />
  );
}
export function Heading({ section }: { section: SectionId }) {
  const copy = sections[section];
  const Tag = section === "inicio" ? "h1" : "h2";
  return (
    <Tag>
      {copy.title} <em>{copy.accent}</em>
    </Tag>
  );
}
export function ContactButton({ section }: { section: SectionId }) {
  const copy = sections[section];
  return (
    <a className="pill" href={whatsapp(copy.message)}>
      {copy.action}
      <i aria-hidden="true" className="bi bi-arrow-up-right" />
    </a>
  );
}
export function Controls({
  onStep,
  label,
}: {
  onStep: (step: number) => void;
  label: string;
}) {
  return (
    <div className="controls" role="group" aria-label={label}>
      {([-1, 1] as const).map((step) => (
        <button
          key={step}
          aria-label={(step === 1 ? "Próximo" : "Anterior") + " — " + label}
          onClick={() => onStep(step)}
        >
          {step === 1 ? "→" : "←"}
        </button>
      ))}
    </div>
  );
}
