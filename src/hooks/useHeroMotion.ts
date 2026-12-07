import { useLayoutEffect, useRef } from "react";
const clamp = (n: number) => Math.min(1, Math.max(0, n));
const ease = (n: number) => {
  const t = clamp(n);
  return t * t * (3 - 2 * t);
};
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
interface Pose {
  x: number;
  y: number;
  angle: number;
  scale: number;
}
function blend(a: Pose, b: Pose, t: number): Pose {
  return {
    x: mix(a.x, b.x, t),
    y: mix(a.y, b.y, t),
    angle: a.angle + (((b.angle - a.angle + 540) % 360) - 180) * t,
    scale: mix(a.scale, b.scale, t),
  };
}
function getPose(
  i: number,
  count: number,
  w: number,
  h: number,

  progress: number,
  pointer: number,
): Pose {
  const mobile = w <= 680,
    fraction = i / (count - 1),
    theta = (i / count) * Math.PI * 2 - Math.PI / 2;
  const radiusY = Math.min(h * 0.335, 320),
    radiusX = Math.min(
      w * (mobile ? 0.434 : 0.42),
      radiusY * (mobile ? 1 : 1.22),
    );
  const ring = {
    x: Math.cos(theta) * radiusX,
    y: Math.sin(theta) * radiusY + h * 0.025,
    angle: (theta * 180) / Math.PI + 90,
    scale: 1,
  };
  const arcRadius = Math.max(w * 0.85, h * 0.76),
    spread = mobile ? 1.68 : 1.5;
  const sweep = ease((progress - 0.81) / 0.19);
  const arcAngle = (fraction - 0.5) * spread - sweep * spread * 0.35;
  const arc = {
    x: Math.sin(arcAngle) * arcRadius + pointer * (mobile ? 0 : 18),
    y: h * 0.23 + (1 - Math.cos(arcAngle)) * arcRadius,
    angle: (arcAngle * 180) / Math.PI,
    scale: mobile ? 1.52 : 1.72,
  };
  if (progress >= 0.54) return blend(ring, arc, ease((progress - 0.54) / 0.27));
  const line = {
    x: (fraction - 0.5) * w * 0.94,
    y: h * 0.3,
    angle: 0,
    scale: mobile ? 0.72 : 0.81,
  };
  const scatter = {
    x: Math.cos(theta) * (radiusX + (i % 3) * 29),
    y: Math.sin(theta) * (radiusY + (i % 4) * 18),
    angle: ((i * 47) % 110) - 55,
    scale: 0.75,
  };
  const time = progress * 3600 - i * 4;
  if (time < 890) return blend(scatter, line, ease((time - 100) / 580));
  return blend(line, ring, ease((time - 890) / 820));
}
export function useHeroMotion() {
  const ref = useRef<HTMLElement>(null);
  useLayoutEffect(() => {
    const el = ref.current;
    const stage = el?.querySelector<HTMLElement>(".stage");
    if (!el || !stage) return;
    const cards = Array.from(stage.querySelectorAll<HTMLElement>(".shot"));
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");

    let frame = 0,
      pointer = 0,
      targetPointer = 0,
      progress = 0,
      visible = true;
    const render = () => {
      frame = 0;
      const w = stage.clientWidth,
        h = stage.clientHeight;
      const target = reduced.matches
        ? 0.54
        : clamp(
            -el.getBoundingClientRect().top / Math.max(1, el.offsetHeight - h),
          );

      progress =
        reduced.matches || Math.abs(target - progress) < 0.0005
          ? target
          : mix(progress, target, 0.22);
      pointer =
        Math.abs(targetPointer - pointer) < 0.005
          ? targetPointer
          : mix(pointer, targetPointer, 0.14);

      const count = w <= 680 ? Math.min(12, cards.length) : cards.length;
      for (let i = 0; i < count; i++) {
        const pose = getPose(i, count, w, h, progress, pointer);
        cards[i].style.transform =
          `translate(-50%,-50%) translate3d(${pose.x}px,${pose.y}px,0) rotate(${pose.angle}deg) scale(${pose.scale})`;
      }
      const morph = ease((progress - 0.54) / 0.27);
      stage.style.setProperty("--copy-lift", -h * 0.145 * morph + "px");
      stage.style.setProperty(
        "--cue-opacity",
        String(1 - ease(progress / 0.14)),
      );
      if (visible && (progress !== target || pointer !== targetPointer))
        schedule();
    };
    function schedule() {
      if (!frame) frame = requestAnimationFrame(render);
    }
    const scroll = () => {
      if (visible) schedule();
    };
    const move = (e: PointerEvent) => {
      if (e.pointerType === "mouse" && !reduced.matches) {
        targetPointer = (e.clientX / stage.clientWidth) * 2 - 1;
        schedule();
      }
    };
    const reset = () => {
      targetPointer = 0;
      schedule();
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) schedule();
    });
    const resize = new ResizeObserver(schedule);
    observer.observe(el);
    resize.observe(stage);
    render();
    window.addEventListener("scroll", scroll, { passive: true });
    stage.addEventListener("pointermove", move);
    stage.addEventListener("pointerleave", reset);
    reduced.addEventListener("change", schedule);
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      observer.disconnect();
      window.removeEventListener("scroll", scroll);
      stage.removeEventListener("pointermove", move);
      stage.removeEventListener("pointerleave", reset);
      reduced.removeEventListener("change", schedule);
    };
  }, []);
  return ref;
}
