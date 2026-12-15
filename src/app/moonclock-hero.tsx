"use client";

import { useCallback, useEffect, useRef, useState } from "react";

// 15 long white S-curves sweeping up-right over the paper layer, evenly spaced.
const STROKE_W = [2.6, 1.4, 3.4, 1.8, 1.2, 3.9, 2.1, 1.5, 2.9, 1.3, 1.9, 2.4, 1.6, 3.1, 1.2];
const STROKE_O = [0.72, 0.6, 0.8, 0.55, 0.85, 0.62, 0.7, 0.78, 0.58, 0.82, 0.66, 0.74, 0.6, 0.57, 0.8];
const STROKES: [string, number, number][] = STROKE_W.map((w, i) => {
  const y = 1140 - i * 76;
  const sway = (i % 3) * 36 - 36;
  return [
    `M -80 ${y} C 380 ${y - 170 + sway}, 640 ${y - 40 - sway}, 980 ${y - 330} S 1420 ${y - 570}, 1720 ${y - 710}`,
    w,
    STROKE_O[i],
  ];
});

const DURATION = 2100;
const FILLS: FillMode = "both";

export function MoonclockHero() {
  const rootRef = useRef<HTMLElement>(null);
  const pillRef = useRef<HTMLSpanElement>(null);
  const hairRef = useRef<HTMLSpanElement>(null);
  const wordRef = useRef<HTMLHeadingElement>(null);
  const paperRef = useRef<HTMLDivElement>(null);
  const navRef = useRef<HTMLDivElement>(null);
  const footRef = useRef<HTMLDivElement>(null);
  const ruleRef = useRef<HTMLDivElement>(null);
  const iconsRef = useRef<HTMLSpanElement>(null);
  const animsRef = useRef<Animation[]>([]);
  const busyRef = useRef(false);
  const runRef = useRef(0);
  const [waves, setWaves] = useState(true);

  const build = useCallback(() => {
    const pill = pillRef.current;
    const hair = hairRef.current;
    const word = wordRef.current;
    const paper = paperRef.current;
    const nav = navRef.current;
    const foot = footRef.current;
    const rule = ruleRef.current;
    const icons = iconsRef.current;
    if (!pill || !hair || !word || !paper || !nav || !foot || !rule || !icons)
      return [];

    const mobile = window.matchMedia("(max-width: 720px)").matches;
    const out: Animation[] = [];
    // Per-animation try/catch: old Chrome may reject one property (gap,
    // clip-path, or animate itself) — skip that piece, keep the timeline.
    const add = (el: Element, frames: Keyframe[]) => {
      try {
        out.push(el.animate(frames, { duration: DURATION, fill: FILLS }));
      } catch {
        /* unsupported in this browser */
      }
    };

    if (!mobile) {
      // Pill width: hairline -> slit -> circle -> stadium (spec easings).
      add(pill, [
        { width: "0.012em", offset: 0, easing: "cubic-bezier(.5,0,.3,1)" },
        { width: "0.012em", offset: 0.14, easing: "cubic-bezier(.45,0,.3,1)" },
        { width: "0.16em", offset: 0.3, easing: "cubic-bezier(.4,0,.2,1)" },
        { width: "1.81em", offset: 0.58 },
        { width: "3.62em", offset: 1 },
      ]);
      // The hairline draws from the middle out.
      add(pill, [
        { clipPath: "inset(50% 0 50% 0)", offset: 0 },
        { clipPath: "inset(0% 0 0% 0)", offset: 0.14 },
        { clipPath: "inset(0% 0 0% 0)", offset: 1 },
      ]);
    } else {
      // Phone: opens vertically, 1.5px -> 10% -> 55% -> 100% of final height.
      const finalH = pill.getBoundingClientRect().width / 1.85;
      add(pill, [
        { height: "1.5px", offset: 0, easing: "cubic-bezier(.5,0,.3,1)" },
        { height: "1.5px", offset: 0.14, easing: "cubic-bezier(.45,0,.3,1)" },
        { height: `${finalH * 0.1}px`, offset: 0.3, easing: "cubic-bezier(.4,0,.2,1)" },
        { height: `${finalH * 0.55}px`, offset: 0.58 },
        { height: `${finalH}px`, offset: 1 },
      ]);
      // Horizontal hairline draws from the centre outwards.
      add(hair, [
        { clipPath: "inset(0 50% 0 50%)", offset: 0 },
        { clipPath: "inset(0 0% 0 0%)", offset: 0.14 },
        { clipPath: "inset(0 0% 0 0%)", offset: 1 },
      ]);
    }

    // Grey hairline overlay fades as the image appears (never the image itself).
    add(hair, [
      { opacity: 1, offset: 0 },
      { opacity: 1, offset: 0.14 },
      { opacity: 0, offset: 0.3 },
      { opacity: 0, offset: 1 },
    ]);

    // Word gap pushes the halves apart as the pill opens.
    add(
      word,
      mobile
        ? [
            { gap: "0.03em", offset: 0 },
            { gap: "0.03em", offset: 0.14 },
            { gap: "0.1em", offset: 1 },
          ]
        : [
            { gap: "0.026em", offset: 0 },
            { gap: "0.026em", offset: 0.14 },
            { gap: "0.05em", offset: 0.58 },
            { gap: "0.085em", offset: 1 },
          ]
    );

    add(paper, [
      { opacity: 0, offset: 0 },
      { opacity: 0, offset: 0.45 },
      { opacity: 1, offset: 0.78 },
      { opacity: 1, offset: 1 },
    ]);
    add(nav, [
      { transform: "translateY(-140%)", offset: 0 },
      {
        transform: "translateY(-140%)",
        offset: 0.5,
        easing: "cubic-bezier(.2,.8,.2,1)",
      },
      { transform: "translateY(0)", offset: 0.86 },
      { transform: "translateY(0)", offset: 1 },
    ]);
    add(foot, [
      { transform: "translateY(160%)", offset: 0 },
      { transform: "translateY(160%)", offset: 0.52 },
      { transform: "translateY(0)", offset: 0.9 },
      { transform: "translateY(0)", offset: 1 },
    ]);
    add(rule, [
      { transform: "scaleX(0)", offset: 0 },
      { transform: "scaleX(0)", offset: 0.4 },
      { transform: "scaleX(1)", offset: 0.95 },
      { transform: "scaleX(1)", offset: 1 },
    ]);
    add(icons, [
      { opacity: 0, offset: 0 },
      { opacity: 0, offset: 0.8 },
      { opacity: 0.85, offset: 1 },
    ]);
    return out;
  }, []);

  // Replay: reverse the whole timeline to the hairline, then play it again.
  // Set playbackRate explicitly: play() alone keeps a negative rate's direction.
  const replay = useCallback(() => {
    const root = rootRef.current;
    if (!root || busyRef.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    busyRef.current = true;
    const run = runRef.current;
    let list = animsRef.current;
    if (!list.length || list[0].playState === "idle") {
      root.classList.remove("is-done");
      list = build();
      list.forEach((a) => (a.currentTime = DURATION));
      animsRef.current = list;
    }
    const allFinished = () =>
      new Promise<void>((resolve) => {
        if (!list.length) return resolve();
        let remaining = list.length;
        const done = () => {
          remaining -= 1;
          if (remaining <= 0) resolve();
        };
        list.forEach((a) => {
          if (a.playState === "finished") done();
          else a.addEventListener("finish", done, { once: true });
        });
      });
    list.forEach((a) => {
      a.playbackRate = -1;
      a.play();
    });
    allFinished()
      .then(() => {
        if (runRef.current !== run) return undefined;
        list.forEach((a) => {
          a.playbackRate = 1;
          a.play();
        });
        return allFinished();
      })
      .then(() => {
        if (runRef.current === run) busyRef.current = false;
      });
  }, [build]);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    let cancelled = false;
    let fallbackTimer: ReturnType<typeof setTimeout> | undefined;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      root.classList.add("is-done");
    } else {
      // Start when fonts are ready, but never wait on fonts.ready alone:
      // race it against 1.2s, and if nothing has started by 3.5s (old
      // Chrome stalls), finish the hero instead of stranding the hairline.
      let started = false;
      fallbackTimer = setTimeout(() => {
        if (!cancelled && !started) root.classList.add("is-done");
      }, 3500);
      const start = () => {
        if (cancelled || started) return;
        started = true;
        try {
          const built = build();
          if (built.length) animsRef.current = built;
          else root.classList.add("is-done");
        } catch {
          root.classList.add("is-done");
        }
      };
      Promise.race([
        document.fonts.ready,
        new Promise((res) => setTimeout(res, 1200)),
      ]).then(start, start);
    }

    // Recording mode: collapse again at 4.9s like the reference loop.
    let recTimer: ReturnType<typeof setTimeout> | undefined;
    if (new URLSearchParams(window.location.search).get("rec") === "1") {
      recTimer = setTimeout(replay, 4900);
    }

    // Resize: finish any running animation and reset to the final state.
    // Load-time jitter (mobile URL bar, old WebViews) must not cancel the
    // opening animation in its first seconds.
    const initTime = performance.now();
    let lastW = window.innerWidth;
    let lastH = window.innerHeight;
    const onResize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      const smallJitter = Math.abs(w - lastW) < 150 && Math.abs(h - lastH) < 150;
      const young = performance.now() - initTime < 3000;
      lastW = w;
      lastH = h;
      if (smallJitter && young) return;
      runRef.current += 1;
      busyRef.current = false;
      animsRef.current.forEach((a) => a.cancel());
      animsRef.current = [];
      root.classList.add("is-done");
    };
    window.addEventListener("resize", onResize);

    return () => {
      cancelled = true;
      if (fallbackTimer) clearTimeout(fallbackTimer);
      runRef.current += 1;
      if (recTimer) clearTimeout(recTimer);
      window.removeEventListener("resize", onResize);
      animsRef.current.forEach((a) => a.cancel());
      animsRef.current = [];
    };
  }, [build, replay]);

  return (
    <section
      ref={rootRef}
      data-hero
      data-waves={waves ? "on" : "off"}
      className="mc-hero"
      aria-label="Moon Clock"
    >
      <div ref={paperRef} className="mc-paper" aria-hidden="true">
        <svg viewBox="0 0 1600 1000" preserveAspectRatio="none">
          {STROKES.map(([d, w, o], i) => (
            <path
              key={i}
              d={d}
              fill="none"
              stroke="#ffffff"
              strokeWidth={w}
              opacity={o}
              strokeLinecap="round"
            />
          ))}
        </svg>
      </div>

      <div ref={navRef} className="mc-nav">
        <nav aria-label="Primary">
          <a href="#story">Product</a>
          <a href="#details">Details</a>
          <a href="#value">Value</a>
          <a href="#faq">FAQ</a>
        </nav>
        <p className="mc-nav-side" aria-hidden="true">
          <span>30 cm</span>
          <span>Silent quartz</span>
        </p>
      </div>

      <div className="mc-stage">
        <h1 ref={wordRef} className="mc-word" aria-label="Moon Clock">
          <span className="mc-half" aria-hidden="true">
            MOON
          </span>
          <span ref={pillRef} className="mc-pill">
            {/* eslint-disable-next-line @next/next/no-img-element -- animated crop, not a layout image */}
            <img
              src="/living-room-night.jpg"
              alt=""
              draggable={false}
              className="mc-media"
            />
            <span ref={hairRef} className="mc-hairline" aria-hidden="true" />
            <span ref={iconsRef} className="mc-icons">
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M17.7 7.7a2.5 2.5 0 1 1 1.8 4.3H2" />
                <path d="M9.6 4.6A2 2 0 1 1 11 8H2" />
                <path d="M12.6 19.4A2 2 0 1 0 14 16H2" />
              </svg>
              <button
                type="button"
                className="mc-speaker"
                aria-label="Toggle sound waves"
                aria-pressed={waves}
                onClick={() => setWaves((w) => !w)}
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M11 5 6 9H2v6h4l5 4z" />
                  <path className="mc-wave" d="M15.5 8.5a5 5 0 0 1 0 7" />
                  <path className="mc-wave" d="M18.5 5.5a9.4 9.4 0 0 1 0 13" />
                </svg>
              </button>
            </span>
          </span>
          <span className="mc-half" aria-hidden="true">
            CLOCK
          </span>
        </h1>
      </div>

      <div ref={footRef} className="mc-foot">
        <p className="mc-foot-copy">
          Meet the Moon Clock — a moonlit wall clock with a silent quartz
          movement, made to keep calm rooms perfectly on time.
        </p>
        <div className="mc-foot-actions">
          <div ref={ruleRef} className="mc-rule" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
