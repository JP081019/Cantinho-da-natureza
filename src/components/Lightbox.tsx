import { useState } from "react";
import { photos, type PhotoId } from "../data/photos";
import { Controls, PhotoImage } from "./Shared";
import { Modal } from "./Modal";
import { usePhotoNavigation, wrapIndex } from "../hooks/usePhotoNavigation";
export interface PhotoSelection {
  items: readonly PhotoId[];
  index: number;
}
export type OpenPhoto = (selection: PhotoSelection) => void;
export function Lightbox({
  selection,
  onDismiss,
}: {
  selection: PhotoSelection;
  onDismiss: () => void;
}) {
  const [index, setIndex] = useState(selection.index);
  const move = (step: number) =>
    setIndex((i) => wrapIndex(i + step, selection.items.length));
  const gestures = usePhotoNavigation(move);
  const id = selection.items[index];
  return (
    <Modal
      id="light"
      label="fotografia ampliada"
      onDismiss={onDismiss}
      {...gestures}
    >
      <PhotoImage id={id} loading="eager" draggable={false} />
      <div className="bar">
        <span aria-live="polite">{photos[id].caption}</span>
        <Controls label="Fotografia ampliada" onStep={move} />
      </div>
    </Modal>
  );
}
