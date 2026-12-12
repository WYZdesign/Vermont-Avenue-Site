"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

/**
 * Modest scroll layer, site-wide:
 * - a 2px progress bar at the very top (already styled as
 *   .scroll-progress in globals.css)
 * - gentle parallax drift on decorative elements marked
 *   data-parallax="<speed>" (hero sun rays, gallery arcs).
 *
 * Photos themselves never move, so nothing is ever cropped or pushed
 * out of frame by scrolling. One rAF-throttled passive listener drives
 * both effects, and everything is off under prefers-reduced-motion.
 */
export function ScrollFx() {
  const barRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const bar = barRef.current;
    let raf = 0;
    let ticking = false;

    const update = () => {
      ticking = false;

      // Progress bar
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      if (bar) bar.style.transform = "scaleX(" + progress + ")";

      // Parallax drift on decorative elements only
      const vh = window.innerHeight;
      document.querySelectorAll<HTMLElement>("[data-parallax]").forEach((el) => {
        const speed = parseFloat(el.dataset.parallax || "0");
        if (!speed) return;
        const rect = el.getBoundingClientRect();
        if (rect.bottom < -96 || rect.top > vh + 96) return;
        const centerDelta = rect.top + rect.height / 2 - vh / 2;
        const y = Math.max(-64, Math.min(64, -centerDelta * speed));
        el.style.transform = "translate3d(0," + y.toFixed(1) + "px,0)";
      });
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        raf = requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [pathname]);

  return <div ref={barRef} className="scroll-progress" aria-hidden="true" />;
}
