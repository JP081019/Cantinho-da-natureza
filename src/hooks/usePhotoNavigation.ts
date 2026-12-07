import { useRef, type KeyboardEvent, type PointerEvent } from "react";
export function wrapIndex(index: number, length: number) {
  return ((index % length) + length) % length;
}
export function usePhotoNavigation(move: (step: number) => void) {
  const start = useRef<{ x: number; y: number } | null>(null);
  return {
    onKeyDown: (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
        e.preventDefault();
        move(e.key === "ArrowRight" ? 1 : -1);
      }
    },
    onPointerDown: (e: PointerEvent) => {
      start.current = { x: e.clientX, y: e.clientY };
    },
    onPointerCancel: () => {
      start.current = null;
    },
    onPointerUp: (e: PointerEvent) => {
      const origin = start.current;
      start.current = null;
      if (
        origin &&
        Math.abs(e.clientX - origin.x) > 42 &&
        Math.abs(e.clientY - origin.y) < 52
      )
        move(e.clientX < origin.x ? 1 : -1);
    },
  };
}
