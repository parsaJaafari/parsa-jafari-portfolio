"use client";

import { useEffect, useRef } from "react";

export function RouteLine() {
  const progressRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const node = progressRef.current;
    if (!node) return;

    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const paint = () => {
      if (media.matches) {
        node.style.transform = "scaleY(1)";
        return;
      }
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 1;
      node.style.transform = `scaleY(${progress})`;
    };

    paint();
    window.addEventListener("scroll", paint, { passive: true });
    window.addEventListener("resize", paint);
    media.addEventListener("change", paint);
    return () => {
      window.removeEventListener("scroll", paint);
      window.removeEventListener("resize", paint);
      media.removeEventListener("change", paint);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute top-0 bottom-0 left-0 w-px bg-ink/15"
    >
      <span
        ref={progressRef}
        className="route-progress block h-full w-px origin-top scale-y-0 bg-trail"
      />
    </div>
  );
}
