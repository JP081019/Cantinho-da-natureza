import { useEffect } from "react";
export function useSectionReveal() {
  useEffect(() => {
    if (
      !("IntersectionObserver" in window) ||
      matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("fade-in");
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.13 },
    );
    document
      .querySelectorAll(".mosaic button,#contato>*,.intro")
      .forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}
