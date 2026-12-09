"use client";

import { useEffect, useState } from "react";
import { MoonClock } from "./moon-clock";

// Product visual, Essentia-jar style: uses /clock.png (transparent) when the
// user drops it in public/, otherwise falls back to the live SVG MoonClock.
// Preload-checks the PNG first — an <img onError> races hydration and misses.
export function ClockProduct({
  bare = false,
  className = "",
}: {
  bare?: boolean;
  className?: string;
}) {
  const [hasPng, setHasPng] = useState(false);

  useEffect(() => {
    const probe = new Image();
    probe.onload = () => setHasPng(true);
    probe.onerror = () => setHasPng(false);
    probe.src = "/clock.png";
  }, []);

  return (
    <div className={className}>
      {hasPng ? (
        // eslint-disable-next-line @next/next/no-img-element -- only rendered after preload succeeds
        <img
          src="/clock.png"
          alt="The Moon Clock — a round, moon-faced wall clock"
          draggable={false}
          className="floaty w-full drop-shadow-[0_26px_34px_rgba(26,26,24,0.16)]"
        />
      ) : (
        <MoonClock showCaption={!bare} className="max-w-full" />
      )}
    </div>
  );
}
