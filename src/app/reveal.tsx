"use client";

import { useEffect } from "react";

export function Reveal() {
  useEffect(() => {
    // Marker for the ES5 fallback in layout.tsx: React booted, stand down.
    document.documentElement.classList.add("react-on");
    const els = document.querySelectorAll<HTMLElement>("[data-reveal]");
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    els.forEach((el) => io.observe(el));

    // Parallax, two flavours:
    // [data-parallax="0.1"] — drifts by a fraction of distance from viewport
    // centre (non-sticky elements: hero, images).
    // [data-progress data-drift-x/y data-scale-to] — maps its scope section's
    // scroll progress (0→1) to travel/scale (sticky elements: pinned product,
    // watermarks), whose viewport rect barely moves while stuck.
    // Both no-op for reduced motion.
    const layers = Array.from(
      document.querySelectorAll<HTMLElement>("[data-parallax]")
    );
    const progLayers = Array.from(
      document.querySelectorAll<HTMLElement>("[data-progress]")
    );
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    const update = () => {
      raf = 0;
      const vh = window.innerHeight;
      const centre = vh / 2;
      layers.forEach((el) => {
        const speed = parseFloat(el.dataset.parallax || "0");
        if (!speed) return;
        const rect = el.getBoundingClientRect();
        const offset = (centre - (rect.top + rect.height / 2)) * speed;
        el.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0)`;
      });
      const factor = window.innerWidth < 1024 ? 0.35 : 1;
      progLayers.forEach((el) => {
        const scope = el.closest(
          "[data-progress-scope], section, footer"
        ) as HTMLElement | null;
        if (!scope) return;
        const r = scope.getBoundingClientRect();
        const p = Math.min(
          1,
          Math.max(0, (vh - r.top) / (vh + r.height))
        );
        const dx = parseFloat(el.dataset.driftX || "0") * factor;
        const dy = parseFloat(el.dataset.driftY || "0") * factor;
        const to = parseFloat(el.dataset.scaleTo || "1");
        const s = 1 + (to - 1) * p;
        el.style.transform = `translate3d(${(p * dx).toFixed(1)}px, ${(
          p * dy
        ).toFixed(1)}px, 0) scale(${s.toFixed(3)})`;
      });
    };
    const queue = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    // Header tint: dark while hero sits under it.
    const header = document.querySelector<HTMLElement>("[data-site-header]");
    const hero = document.querySelector<HTMLElement>("[data-hero]");
    const syncHeader = () => {
      if (!header || !hero) return;
      const r = hero.getBoundingClientRect();
      header.classList.toggle("on-hero", r.bottom > 68);
    };

    if (!reduced && (layers.length || progLayers.length)) {
      update();
      window.addEventListener("scroll", queue, { passive: true });
      window.addEventListener("resize", queue);
    }
    if (header && hero) {
      syncHeader();
      window.addEventListener("scroll", syncHeader, { passive: true });
      window.addEventListener("resize", syncHeader);
    }

    return () => {
      io.disconnect();
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
      window.removeEventListener("scroll", syncHeader);
      window.removeEventListener("resize", syncHeader);
    };
  }, []);

  return null;
}
