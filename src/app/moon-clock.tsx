"use client";

import { useEffect, useState } from "react";

// fixed positions so server and client render the same sky
const stars: [number, number, number, number][] = [
  [100, 15, 1.1, 0.2],
  [142, 26, 0.8, 0.9],
  [171, 62, 1.2, 0.5],
  [178, 104, 0.9, 1.4],
  [166, 148, 1.1, 0.7],
  [133, 176, 0.8, 1.9],
  [92, 184, 1.2, 0.3],
  [50, 172, 0.9, 1.1],
  [25, 138, 1.1, 1.6],
  [18, 92, 0.8, 0.6],
  [35, 50, 1, 1.3],
  [70, 22, 0.8, 2.1],
  [158, 96, 0.7, 0.8],
  [42, 96, 0.7, 1.7],
];

export function MoonClock({
  showCaption = true,
  className = "max-w-[340px]",
}: {
  showCaption?: boolean;
  className?: string;
}) {
  const [now, setNow] = useState<Date | null>(null);
  const [crescent, setCrescent] = useState(false);

  useEffect(() => {
    const tick = () => setNow(new Date());
    const id = setInterval(tick, 1000);
    const kick = setTimeout(tick, 0);
    return () => {
      clearInterval(id);
      clearTimeout(kick);
    };
  }, []);

  const secs = now?.getSeconds() ?? 0;
  const mins = now?.getMinutes() ?? 10;
  const hours = (now?.getHours() ?? 10) % 12;

  const secondDeg = secs * 6;
  const minuteDeg = mins * 6 + secs * 0.1;
  const hourDeg = hours * 30 + mins * 0.5;

  const time = now
    ? now.toLocaleTimeString("en-IN", { hour: "numeric", minute: "2-digit" })
    : null;

  return (
    <figure className={`mx-auto w-full ${className}`}>
      <button
        type="button"
        onClick={() => setCrescent((v) => !v)}
        aria-pressed={crescent}
        aria-label={crescent ? "Show the full moon" : "Peek at a crescent moon"}
        className="block w-full cursor-pointer rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brass"
      >
        <svg viewBox="0 0 200 200" className="w-full" aria-hidden="true">
          <defs>
            <radialGradient id="moonFace" cx="38%" cy="34%" r="72%">
              <stop offset="0%" stopColor="#faf9f6" />
              <stop offset="62%" stopColor="#eae7e0" />
              <stop offset="100%" stopColor="#cfccc4" />
            </radialGradient>
            <clipPath id="moonClip">
              <circle cx="100" cy="100" r="64" />
            </clipPath>
          </defs>

        <circle cx="100" cy="100" r="99" fill="#1a1a18" />
        <circle cx="100" cy="100" r="99" fill="none" stroke="#8c7a5b" strokeOpacity="0.4" />

        {stars.map(([x, y, r, delay]) => (
          <circle
            key={`${x}-${y}`}
            className="clock-star"
            cx={x}
            cy={y}
            r={r}
            fill="#ffffff"
            style={{ animationDelay: `${delay}s` }}
          />
        ))}

        {Array.from({ length: 12 }, (_, i) => {
          const angle = (i * Math.PI) / 6;
          const quarter = i % 3 === 0;
          // rounded so server and client agree on the float
          const cx = Math.round((100 + Math.sin(angle) * 74) * 100) / 100;
          const cy = Math.round((100 - Math.cos(angle) * 74) * 100) / 100;
          return (
            <circle
              key={i}
              cx={cx}
              cy={cy}
              r={quarter ? 1.8 : 1}
              fill={quarter ? "#8c7a5b" : "#ffffff"}
              opacity={quarter ? 0.9 : 0.45}
            />
          );
        })}

        <circle cx="100" cy="100" r="64" fill="url(#moonFace)" />
        <g fill="#dcd7cd">
          <circle cx="78" cy="76" r="8" opacity="0.7" />
          <circle cx="117" cy="115" r="5" opacity="0.6" />
          <circle cx="106" cy="68" r="3.4" opacity="0.55" />
          <circle cx="72" cy="120" r="3" opacity="0.55" />
        </g>

        {crescent && (
          <circle cx="122" cy="92" r="62" fill="#c8c2b4" clipPath="url(#moonClip)" />
        )}

        <line x1="100" y1="100" x2="100" y2="72" stroke="#3a382f" strokeWidth="3.4" strokeLinecap="round" transform={`rotate(${hourDeg} 100 100)`} />
        <line x1="100" y1="100" x2="100" y2="56" stroke="#1a1a18" strokeWidth="1.9" strokeLinecap="round" transform={`rotate(${minuteDeg} 100 100)`} />
        <line x1="100" y1="107" x2="100" y2="51" stroke="#a58b5f" strokeWidth="0.9" transform={`rotate(${secondDeg} 100 100)`} />
          <circle cx="100" cy="100" r="2.6" fill="#8c7a5b" />
        </svg>
      </button>

      {showCaption && (
      <figcaption className="mt-5 text-center">
        <p className="font-serif text-[18px] tracking-[-0.01em] text-ink">
          {crescent
            ? "Crescent, just for you."
            : time
              ? `It’s ${time} where you are.`
              : "It’s moon o’clock somewhere."}
        </p>
        <p className="mt-1.5 text-[13px] leading-[1.6] text-muted">
          {crescent
            ? "A demo only — the real one stays full."
            : "That’s the clock you’d be buying — 30 cm across, and silent."}
        </p>
        <p className="mt-2 text-[11px] tracking-[0.16em] text-brass uppercase">
          {crescent ? "tap again" : "tap the moon"}
        </p>
      </figcaption>
      )}
    </figure>
  );
}
