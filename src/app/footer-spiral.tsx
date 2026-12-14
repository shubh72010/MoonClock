"use client";

import { useEffect, useRef } from "react";

// Ceramics-prompt spiral adapted to the footer: 34 product tiles drifting
// forever along a 3-loop Archimedean spiral. No scroll hijacking (the page
// really scrolls) — drift + the prompt's soft edge-in intro only.
const IMGS = [
  "/clock-day.jpg",
  "/clock-detail.jpg",
  "/clock-making.jpg",
  "/clock-package.jpg",
  "/living-room-night.jpg",
  "/clock-bedroom.jpg",
  "/clock.png",
];
const COUNT = 34;

function spiralPath(cx: number, cy: number, r: number) {
  const A = 6 * Math.PI;
  const P = (t: number) => {
    const a = A * t;
    const f = 1 - 0.95 * t;
    return [cx + Math.cos(a) * r * f, cy + Math.sin(a) * r * f] as const;
  };
  const D = (t: number) => {
    const a = A * t;
    const f = 1 - 0.95 * t;
    return [
      r * (-Math.sin(a) * A * f + Math.cos(a) * -0.95),
      r * (Math.cos(a) * A * f + Math.sin(a) * -0.95),
    ] as const;
  };
  const h = 1 / 48;
  let d = "";
  for (let i = 0; i < 48; i++) {
    const t0 = i * h;
    const t1 = t0 + h;
    const [x0, y0] = P(t0);
    const [x1, y1] = P(t1);
    const [dx0, dy0] = D(t0);
    const [dx1, dy1] = D(t1);
    const c = i === 0 ? `M ${x0.toFixed(1)} ${y0.toFixed(1)} ` : "";
    d += `${c}C ${(x0 + (dx0 * h) / 3).toFixed(1)} ${(y0 + (dy0 * h) / 3).toFixed(1)}, ${(x1 - (dx1 * h) / 3).toFixed(1)} ${(y1 - (dy1 * h) / 3).toFixed(1)}, ${x1.toFixed(1)} ${y1.toFixed(1)} `;
  }
  return d.trim();
}

export function FooterSpiral() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const tiles = Array.from(root.children) as HTMLElement[];
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let base = 0;
    let start = performance.now();
    let visible = false;
    let raf = 0;
    let last = performance.now();

    const layout = () => {
      const w = root.clientWidth;
      const h = root.clientHeight;
      if (!w || !h) return;
      const phone = w < 820 && h > w;
      const r = phone ? Math.min(w * 0.62, h * 0.55) : Math.min(w * 0.36, h * 0.66);
      const path = spiralPath(w / 2, h * (phone ? 0.52 : 0.55), r);
      const tile = phone
        ? Math.round(Math.min(w * 0.115, 60))
        : Math.round(70 * Math.max(0.42, Math.min(w / 1440, h / 900)));
      root.style.setProperty("--cer-tile", `${tile}px`);
      tiles.forEach((t) => (t.style.offsetPath = `path("${path}")`));
      start = performance.now();
    };

    const paint = (now: number) => {
      for (let i = 0; i < tiles.length; i++) {
        const d = (((base + (i * 100) / COUNT) % 100) + 100) % 100;
        let e = 1;
        if (!reduced && now - start < 1950) {
          const k = Math.min(
            1,
            Math.max(0, (now - start - (d / 100) * 1100) / 850)
          );
          e = Math.sin((k * Math.PI) / 2);
        }
        const pos = Math.max(0, d - 2.4 * (1 - e));
        const t = tiles[i];
        t.style.setProperty("offset-distance", `${pos.toFixed(3)}%`);
        t.style.setProperty(
          "opacity",
          (Math.min(1, d / 10, (100 - d) / 10) * e).toFixed(3)
        );
        t.style.setProperty("scale", reduced ? "1" : `${0.85 + 0.15 * e}`);
        t.style.zIndex = `${1 + Math.floor(d / 10)}`;
      }
    };

    layout();
    paint(performance.now());

    const ro = new ResizeObserver(() => {
      layout();
      paint(performance.now());
    });
    ro.observe(root);

    if (reduced) {
      return () => ro.disconnect();
    }

    const io = new IntersectionObserver(
      ([entry]) => (visible = entry.isIntersecting),
      { threshold: 0.02 }
    );
    io.observe(root);

    const tick = (now: number) => {
      const dt = Math.min(now - last, 40);
      last = now;
      if (visible) {
        base = (base + dt * 0.001) % 100;
        paint(now);
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
    };
  }, []);

  return (
    <div ref={rootRef} className="cer-spiral" aria-hidden="true">
      {Array.from({ length: COUNT }, (_, i) => (
        <span
          key={i}
          className="cer-tile"
          style={{
            backgroundImage: `url(${IMGS[i % IMGS.length]})`,
          }}
        />
      ))}
    </div>
  );
}
