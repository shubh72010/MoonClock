"use client";

import Link from "next/link";

/* Four Moon Clock tri-fold brochures (3-fold / C-fold), one per reference
   style. Each .br-spread is one printed side of an A4-landscape sheet with
   3 panels (100 / 100 / 97 mm, folds at 100 mm + 200 mm) = 6 panels total:
   outside (flap · back · cover) + inside (2 · 3 · 4). Print CSS in
   globals.css pages each spread 1-per-sheet. */

const tiny = "text-[9px] tracking-[0.22em] uppercase opacity-60";
const para = "text-[12px] leading-[1.7] opacity-80 sm:text-[13px]";

const pdfs: Record<string, string> = {
  "01": "/brochures/01-sage-editorial.pdf",
  "02": "/brochures/02-bold-magazine.pdf",
  "03": "/brochures/03-company-proposal.pdf",
  "04": "/brochures/04-asterisk-cards.pdf",
};

function Caption({ n, name, note }: { n: string; name: string; note: string }) {
  return (
    <div className="br-caption flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 px-1 pt-2">
      <p className="text-[13px] font-medium tracking-[0.14em] uppercase">
        {n} — {name}
      </p>
      <p className="flex items-center gap-3 text-[12px] text-neutral-500">
        <span className="hidden sm:inline">{note}</span>
        <a
          href={pdfs[n]}
          download
          className="rounded-full bg-black px-3 py-1 font-medium text-white transition hover:bg-neutral-700"
        >
          ↓ PDF · A4
        </a>
      </p>
    </div>
  );
}

const spread =
  "br-spread relative grid overflow-hidden rounded-[4px] shadow-[0_30px_80px_rgba(0,0,0,0.25)] md:grid-cols-[100fr_100fr_97fr] md:[aspect-ratio:297/210]";

/* Two fold lines (at 100 mm and 200 mm of 297 mm) over a spread. */
function Folds({ soft = false }: { soft?: boolean }) {
  const cls = `pointer-events-none absolute inset-y-0 z-20 w-10 -translate-x-1/2 bg-gradient-to-r from-transparent ${soft ? "via-black/10" : "via-black/15"} to-transparent`;
  return (
    <>
      <div aria-hidden className={cls} style={{ left: "33.67%" }} />
      <div aria-hidden className={cls} style={{ left: "67.34%" }} />
    </>
  );
}

/* Sheet label above each spread (hidden in print). */
function Sheet({ children }: { children: string }) {
  return (
    <p className="br-caption px-1 pt-5 text-[10px] font-medium tracking-[0.22em] uppercase text-neutral-500">
      {children}
    </p>
  );
}

/* Website + QR chip, one per brochure (company: Moonlight). */
function Qr({
  className = "",
  staticPos = false,
}: {
  className?: string;
  staticPos?: boolean;
}) {
  return (
    <div
      className={`${staticPos ? "" : "absolute"} z-30 flex flex-col items-center gap-1 rounded-[8px] bg-white p-1.5 shadow-[0_4px_16px_rgba(0,0,0,0.18)] ${className}`}
    >
      <img
        src="/brochures/qr-moonlight.png"
        alt="QR code linking to themoonclock.vercel.app"
        className="h-14 w-14 sm:h-16 sm:w-16"
      />
      <span className="text-[8px] leading-none font-medium tracking-[0.04em] text-[#1a1a18]">
        themoonclock.vercel.app
      </span>
      <span className="-mt-0.5 text-[7px] leading-none text-neutral-500">
        Scan to visit Moonlight
      </span>
    </div>
  );
}

export default function Brochures() {
  return (
    <div className="br-page min-h-screen bg-[#e9e7e2] text-[#1a1a18]">
      {/* chrome — hidden when printing */}
      <header className="br-chrome sticky top-0 z-10 flex flex-wrap items-center justify-between gap-3 border-b border-black/10 bg-[#e9e7e2]/90 px-5 py-4 backdrop-blur sm:px-10">
        <p className="text-[13px] font-medium tracking-[0.28em] uppercase">
          ❋ Moonlight<span className="align-super text-[8px]">™</span>
          <span className="ml-4 normal-case tracking-normal text-neutral-500">
            Brochure set · 4 styles
          </span>
        </p>
        <nav className="flex flex-wrap items-center gap-2 text-[12px]">
          {["Sage editorial", "Bold magazine", "Proposal", "Asterisk"].map((s, i) => (
            <a
              key={s}
              href={`#b${i + 1}`}
              className="rounded-full border border-black/20 px-3 py-1.5 transition hover:bg-black hover:text-white"
            >
              0{i + 1} {s}
            </a>
          ))}
          <a
            href="/brochures/moon-clock-brochures-all.pdf"
            download
            className="rounded-full border border-black/60 px-4 py-1.5 font-medium transition hover:bg-black hover:text-white"
          >
            All 4 ↓ PDF
          </a>
          <button
            onClick={() => window.print()}
            className="rounded-full bg-black px-4 py-1.5 font-medium text-white transition hover:bg-neutral-700"
          >
            Print ↓
          </button>
        </nav>
      </header>

      <main className="br-main mx-auto flex max-w-[1240px] flex-col gap-14 px-4 py-10 sm:px-8 sm:py-14">
        {/* ── 01 · Sage editorial tri-fold (Lipetsk reference) ─────────── */}
        <section id="b1" className="scroll-mt-24">
          <Caption n="01" name="Sage Editorial — tri-fold" note="297 × 210 mm · 3 panels/side · folds at 100 + 200 mm" />
          <Sheet>Outside sheet — flap (5) · back cover (6) · front cover (1)</Sheet>
          <div className={`${spread} mt-2 bg-[#b4bda7] font-[Inter]`}>
            <Folds />
            {/* tuck-in flap (5) — first panel seen when opening from the back */}
            <div className="relative flex flex-col p-7 text-[#14171a] sm:p-9">
              <p className="text-[8px] tracking-[0.2em] uppercase opacity-70">Moonlight / No. 01</p>
              <div className="mx-auto mt-10 w-[78%] max-w-[200px] sm:mt-14">
                <img src="/moon-night.jpg" alt="The moon against a dark night sky" className="photo-duo aspect-[4/5] w-full rounded-t-full object-cover" />
              </div>
              <p className="mt-auto pt-8 text-[15px] leading-[1.35] font-medium">
                Taking the familiar for the unknown.
              </p>
              <p className="mt-2 text-[8px] tracking-[0.18em] uppercase opacity-50">
                Silent quartz · 30 cm · ₹2,700
              </p>
            </div>
            {/* back cover (6) */}
            <div className="relative flex flex-col p-7 text-[#14171a] sm:p-10">
              <p className="flex justify-between text-[8px] tracking-[0.2em] uppercase opacity-70">
                <span>Moonlight / India</span>
                <span>Back cover</span>
              </p>
              <h3 className="mt-10 max-w-[16ch] text-[28px] leading-[1.08] font-medium tracking-[-0.03em] sm:mt-14 sm:text-[36px]">
                Moon. Light. Time.
              </h3>
              <p className="mt-4 max-w-[36ch] text-[12px] leading-[1.75] opacity-85">
                Hand-assembled in small numbers from mostly reused material —
                the old clock’s mechanism and base, shaped cardboard, leftover
                paint. New parts only where needed. Nothing disposable.
              </p>
              <Qr className="bottom-6 left-6 sm:bottom-8 sm:left-8" />
              <p className="mt-auto pt-28 text-right text-[11px] font-medium">
                themoonclock.vercel.app
                <span className="block text-[8px] tracking-[0.18em] uppercase opacity-50">
                  Moonlight · No. 01
                </span>
              </p>
            </div>
            {/* front cover (1) */}
            <div className="relative flex flex-col p-7 text-[#14171a] sm:p-10">
              <p className="text-right text-[30px] font-medium tracking-[0.08em] sm:text-[44px]">
                MOONLIGHT
              </p>
              <div className="mx-auto mt-6 w-[64%] max-w-[290px] sm:mt-8">
                <img src="/moon-night.jpg" alt="The moon against a dark night sky" className="photo-duo aspect-[4/5] w-full rounded-t-full object-cover" />
              </div>
              <p className="mt-auto pt-8 text-[13px] font-medium">
                Taking the familiar for the unknown.
              </p>
              <p className="mt-1 text-[8px] tracking-[0.18em] uppercase opacity-50">
                Moonlight / No. 01 · ₹2,700
              </p>
            </div>
          </div>
          <Sheet>Inside sheet — pages 2 · 3 · 4</Sheet>
          <div className={`${spread} mt-3 bg-[#b4bda7] font-[Inter]`}>
            {/* fold shading */}
            <Folds />
            {/* left page */}
            <div className="relative flex flex-col p-7 text-[#14171a] sm:p-10">
              <p className="flex justify-between text-[8px] tracking-[0.2em] uppercase opacity-70">
                <span>Moonlight / India</span>
                <span>Est. for calm rooms</span>
              </p>
              <p aria-hidden className="absolute top-24 -left-1 hidden origin-left -rotate-90 text-[9px] tracking-[0.18em] uppercase opacity-60 sm:block">
                A quiet object, made by hand
              </p>
              <h2 className="mt-10 max-w-[16ch] text-[34px] leading-[1.04] font-medium tracking-[-0.03em] sm:mt-16 sm:text-[46px]">
                A clock shaped by moonlight and time.
              </h2>
              <p className="mt-6 max-w-[34ch] text-[13px] leading-[1.75] opacity-85 sm:mt-10">
                The Moon Clock is where decoration and timekeeping meet. Born
                from reused material given new value, it grew into a calm
                centrepiece — known for its silent hands and quiet, moonlit
                streets of a face.
              </p>
              <p className="mt-auto pt-10 text-[12px] font-medium tracking-[0.08em]">
                Founded on reuse. <span className="opacity-60">Moonlight, kept on time.</span>
              </p>
              <p className="mt-1 text-[11px] opacity-70">Moon. Light. Time.</p>
            </div>
            {/* centre page (3) — making */}
            <div className="relative flex flex-col p-7 text-[#14171a] sm:p-9">
              <p className="flex justify-between text-[8px] tracking-[0.2em] uppercase opacity-70">
                <span>Moonlight / India</span>
                <span>Hand-assembled</span>
              </p>
              <img src="/clock-making.jpg" alt="Hands assembling the Moon Clock from reused parts" className="photo-warm mt-8 aspect-[4/3] w-full object-cover sm:mt-12" />
              <h3 className="mt-6 max-w-[20ch] text-[24px] leading-[1.12] font-medium tracking-[-0.02em]">
                Reused first. New only where needed.
              </h3>
              <p className="mt-3 text-[12px] leading-[1.7] opacity-85">
                The old clock’s mechanism and base, shaped cardboard, leftover
                paint — given new value, then kept repairable. Nothing disposable.
              </p>
              <p className="mt-auto pt-8 text-[8px] tracking-[0.18em] uppercase opacity-50">
                Moonlight / No. 01 · 3
              </p>
            </div>
            {/* right page (4) — specs, price, QR */}
            <div className="relative flex flex-col p-7 text-[#14171a] sm:p-9">
              <p className="text-[8px] tracking-[0.2em] uppercase opacity-70">
                Moonlight / India
              </p>
              <h3 className="mt-10 text-[26px] leading-[1.1] font-medium tracking-[-0.02em] sm:mt-14">
                Moon. Light. Time.
              </h3>
              <dl className="mt-6 text-[12px]">
                {[
                  ["Diameter", "30 cm"],
                  ["Movement", "Silent quartz"],
                  ["Power", "1 × AA battery"],
                  ["Price", "₹2,700"],
                ].map(([k, v]) => (
                  <div key={k} className="flex items-baseline justify-between border-b border-black/15 py-2">
                    <dt className="opacity-60">{k}</dt>
                    <dd className="font-medium">{v}</dd>
                  </div>
                ))}
              </dl>
              <Qr staticPos className="mt-8 self-start" />
              <p className="mt-auto pt-8 text-[11px] font-medium">
                themoonclock.vercel.app
                <span className="block text-[8px] tracking-[0.18em] uppercase opacity-50">
                  Moonlight · No. 01 · 4
                </span>
              </p>
            </div>
          </div>
        </section>

        {/* ── 02 · Bold magazine (Knot reference) ──────────────────────── */}
        <section id="b2" className="scroll-mt-24">
          <Caption n="02" name="Bold Magazine — tri-fold" note="297 × 210 mm · 3 panels/side · folds at 100 + 200 mm" />
          <Sheet>Outside sheet — flap (5) · back cover (6) · front cover (1)</Sheet>
          <div className={`${spread} mt-2 bg-white font-[Inter]`}>
            <Folds soft />
            {/* tuck-in flap (5) — contents teaser */}
            <div className="relative flex flex-col overflow-hidden p-7 sm:p-9">
              <p className="text-[9px] font-medium tracking-[0.18em] uppercase text-neutral-500">
                Moonlight Magazine
              </p>
              <p className="mt-8 text-[40px] leading-[0.9] font-extrabold tracking-[-0.04em]">
                IN
                <br />
                THIS
                <br />
                ISSUE
              </p>
              <ul className="mt-6 space-y-2 text-[12px] font-semibold">
                <li>04 — Silent by design</li>
                <li>13 — Moon on schedule</li>
                <li>19 — In the package</li>
                <li>22 — Priced with purpose · ₹2,700</li>
              </ul>
              <p className="mt-auto pt-8 text-[10px] font-medium tracking-[0.18em] uppercase">
                themoonclock.vercel.app
              </p>
            </div>
            {/* back cover (6) */}
            <div className="relative flex flex-col overflow-hidden p-7 sm:p-10">
              <p className="flex justify-between text-[9px] font-medium tracking-[0.18em] uppercase text-neutral-500">
                <span>Moonlight Magazine</span>
                <span>Back cover</span>
              </p>
              <div className="mt-10 bg-black p-5 text-white sm:mt-14 sm:p-6">
                <p className="text-[10px] font-medium tracking-[0.18em] uppercase text-white/60">
                  The Moon Clock
                </p>
                <p className="mt-1 text-[36px] leading-none font-extrabold tracking-[-0.03em]">
                  ₹2,700
                </p>
                <p className="mt-2 text-[12px] text-white/70">
                  Silent quartz · 30 cm · Hand-assembled
                </p>
              </div>
              <Qr staticPos className="mt-6 self-end" />
              <p className="mt-auto pt-10 text-[64px] leading-[0.85] font-extrabold tracking-[-0.05em] uppercase sm:text-[92px]">
                Calm
                <br />
                Rooms
              </p>
              <p className="mt-3 text-[10px] font-medium tracking-[0.18em] uppercase">
                themoonclock.vercel.app
              </p>
            </div>
            {/* front cover (1) */}
            <div className="relative flex flex-col overflow-hidden p-7 sm:p-10">
              <p className="flex justify-between text-[9px] font-medium tracking-[0.18em] uppercase text-neutral-500">
                <span>Issue 01</span>
                <span>themoonclock.vercel.app</span>
              </p>
              <h3 className="mt-3 text-[44px] leading-[0.92] font-extrabold tracking-[-0.055em] sm:text-[54px]">
                Moonlight
              </h3>
              <p className="mt-4 max-w-[30ch] text-[12px] leading-[1.6] font-semibold">
                Silent by design · Moon on schedule · ₹2,700
              </p>
              <div className="relative mt-auto pt-8">
                <img
                  src="/living-room-night.jpg"
                  alt="A calm living room at night, lit by the Moon Clock"
                  className="aspect-[16/9] w-full object-cover"
                />
                <div className="absolute right-3 bottom-3 flex flex-col items-center bg-white px-2 py-1.5">
                  <div aria-hidden className="flex h-6 items-stretch gap-[2px]">
                    {[2, 1, 3, 1, 2, 4, 1, 2, 1, 3, 2, 1].map((w, i) => (
                      <span key={i} className="bg-black" style={{ width: w }} />
                    ))}
                  </div>
                  <span className="mt-1 text-[6px] tracking-[0.2em]">MOONLIGHT · 01</span>
                </div>
              </div>
            </div>
          </div>
          <Sheet>Inside sheet — pages 2 · 3 · 4</Sheet>
          <div className={`${spread} mt-3 bg-white font-[Inter]`}>
            <Folds soft />
            {/* left page (2) */}
            <div className="relative flex flex-col overflow-hidden p-7 sm:p-9">
              <h2 className="text-[56px] leading-[0.85] font-extrabold tracking-[-0.06em] sm:text-[72px]">
                Moon
              </h2>
              <p className="mt-4 max-w-[38ch] text-[11px] leading-[1.7] text-neutral-600">
                A wall clock and a decor piece in one object. Silent quartz
                movement, a moonlit face, nothing disposable.
              </p>
              <p className="mt-3 text-[10px] font-semibold tracking-[0.14em] uppercase">
                themoonclock.vercel.app
              </p>
              <div className="relative mt-6 flex-1 sm:mt-auto">
                <img src="/clock-bedroom.jpg" alt="The Moon Clock glowing above a bed at night" className="aspect-[16/10] w-full object-cover object-[center_22%] sm:aspect-auto sm:h-full sm:min-h-[190px]" />
              </div>
              <p className="absolute bottom-4 left-7 text-[9px] tracking-[0.14em] uppercase sm:left-10">
                2&nbsp;&nbsp;Moonlight Magazine
              </p>
            </div>
            {/* centre page (3) — photography */}
            <div className="relative flex flex-col overflow-hidden p-7 sm:p-9">
              <p className="text-[9px] font-medium tracking-[0.18em] uppercase text-neutral-500">
                The Moon Clock · 3
              </p>
              <img src="/living-room-night.jpg" alt="A calm living room at night, lit by the Moon Clock" className="mt-6 aspect-[4/3] w-full object-cover" />
              <img src="/clock-detail.jpg" alt="Close-up of the moon-textured face and engraved numerals" className="mt-3 aspect-[4/3] w-full object-cover object-[center_30%]" />
              <p className="mt-4 max-w-[32ch] text-[11px] leading-[1.65] text-neutral-600">
                A moonlit face, silent hands — made for rooms that stay calm after dark.
              </p>
              <p className="mt-auto pt-6 text-[9px] tracking-[0.14em] uppercase">
                Moonlight Magazine&nbsp;&nbsp;3
              </p>
            </div>
            {/* right page (4) */}
            <div className="relative flex flex-col p-7 sm:p-9">
              <Qr className="right-7 bottom-12 sm:right-9 sm:bottom-14" />
              <div className="mt-6 grid grid-cols-[auto_1fr] items-start gap-x-5 gap-y-3">
                <h3 className="text-[44px] leading-[0.9] font-extrabold tracking-[-0.04em] sm:text-[58px]">
                  CON-
                  <br />
                  TENT
                </h3>
                <ul className="space-y-3.5 pt-1 text-[12px] leading-[1.45]">
                  {[
                    ["04", "Silent by design", "No ticking, ever."],
                    ["13", "Moon on schedule", "The story behind the face."],
                    ["19", "In the package", "Clock, movement, mount kit."],
                    ["22", "Priced with purpose", "₹2,700 — hand-assembled, silent quartz."],
                  ].map(([pg, t, d]) => (
                    <li key={pg} className="flex gap-3">
                      <span className="font-extrabold">{pg}</span>
                      <span>
                        <span className="font-semibold">{t}</span>
                        <span className="block text-neutral-500">{d}</span>
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
              <p className="mt-auto pt-6 text-right text-[9px] tracking-[0.14em] uppercase">
                Moonlight Magazine&nbsp;&nbsp;3
              </p>
            </div>
          </div>
        </section>

        {/* ── 03 · Corporate proposal (About the Proposal reference) ───── */}
        <section id="b3" className="scroll-mt-24">
          <Caption n="03" name="Company Proposal — tri-fold" note="297 × 210 mm · 3 panels/side · folds at 100 + 200 mm" />
          <Sheet>Outside sheet — flap (5) · back cover (6) · front cover (1)</Sheet>
          <div className={`${spread} mt-2 bg-white font-[Inter]`}>
            <Folds soft />
            {/* tuck-in flap (5) — at a glance */}
            <div className="relative flex flex-col p-7 sm:p-9">
              <p className={tiny}>At a glance</p>
              <div className="mt-8 space-y-6">
                {[
                  ["₹2,700", "Planned price"],
                  ["Silent quartz", "Movement — no ticking"],
                  ["30 cm", "Moonlit face, 4.2 cm deep"],
                ].map(([v, l]) => (
                  <div key={l} className="border-b border-black/10 pb-4">
                    <p className="text-[24px] font-medium tracking-[-0.02em]">{v}</p>
                    <p className="mt-0.5 text-[11px] text-neutral-500">{l}</p>
                  </div>
                ))}
              </div>
              <p className="mt-auto pt-8 text-[10px] text-neutral-400">
                Prepared by Moonlight · themoonclock.vercel.app
              </p>
            </div>
            {/* back cover (6) — light colophon */}
            <div className="relative flex flex-col p-7 sm:p-10">
              <h3 className="text-[34px] font-medium tracking-[-0.03em] sm:text-[44px]">Moonlight</h3>
              <p className="mt-1 text-[9px] tracking-[0.22em] uppercase text-neutral-400">
                Company behind the Moon Clock
              </p>
              <dl className="mt-10 text-[12px]">
                {[
                  ["Company", "Moonlight"],
                  ["Product", "Moon Clock"],
                  ["Website", "themoonclock.vercel.app"],
                  ["Price", "₹2,700"],
                ].map(([k, v]) => (
                  <div key={k} className="flex items-baseline justify-between gap-4 border-b border-black/10 py-2.5">
                    <dt className="text-neutral-500">{k}</dt>
                    <dd className="text-right font-medium">{v}</dd>
                  </div>
                ))}
              </dl>
              <Qr staticPos className="mt-8 self-start" />
              <div className="mt-auto flex flex-col items-end pt-10">
                <div aria-hidden className="flex h-8 items-stretch gap-[2px]">
                  {[2, 1, 3, 1, 2, 4, 1, 2, 1, 3, 2, 1, 2].map((w, i) => (
                    <span key={i} className="bg-black" style={{ width: w }} />
                  ))}
                </div>
                <p className="mt-2 text-[9px] text-neutral-400">Page 04 · Moonlight</p>
              </div>
            </div>
            {/* front cover (1) — dark */}
            <div className="relative flex flex-col overflow-hidden bg-[linear-gradient(160deg,#0b1526_0%,#12263f_55%,#1d3a5f_100%)] p-7 text-white sm:p-10">
              <div aria-hidden className="absolute top-24 right-10 h-44 w-44 rounded-full border border-white/20" />
              <div aria-hidden className="absolute top-32 right-20 h-28 w-28 rounded-full border border-white/15" />
              <p className="relative flex justify-between text-[9px] tracking-[0.22em] uppercase text-white/60">
                <span>Moonlight</span>
                <span>Proposal · 2026</span>
              </p>
              <h3 className="relative mt-14 max-w-[13ch] text-[34px] leading-[1.05] font-medium tracking-[-0.04em] sm:mt-20 sm:text-[44px]">
                About<span className="mx-1 inline-block -translate-y-2 rounded-sm bg-white px-1.5 py-0.5 align-middle text-[13px] font-semibold tracking-normal text-[#12263f]">the</span>Proposal
              </h3>
              <p className="relative mt-5 max-w-[40ch] text-[13px] leading-[1.7] text-white/70">
                A strategic plan to strengthen a quiet product for design-conscious
                homes — visibility, engagement and everyday calm, in one object.
              </p>
              <div className="relative mt-auto flex gap-8 pt-10">
                {[
                  ["₹2,700", "Price"],
                  ["Silent quartz", "Movement"],
                  ["30 cm", "Moonlit face"],
                ].map(([v, l]) => (
                  <div key={l}>
                    <p className="text-[20px] font-medium tracking-[-0.02em]">{v}</p>
                    <p className="mt-0.5 text-[10px] text-white/60">{l}</p>
                  </div>
                ))}
              </div>
              <p className="relative mt-5 text-[10px] text-white/50">
                Prepared by Moonlight · themoonclock.vercel.app
              </p>
            </div>
          </div>
          <Sheet>Inside sheet — pages 2 · 3 · 4</Sheet>
          <div className={`${spread} mt-3 bg-white font-[Inter]`}>
            <Folds soft />
            {/* left page (2) — light */}
            <div className="relative flex flex-col p-7 sm:p-9">
              <h2 className="text-[32px] leading-[1.05] font-medium tracking-[-0.04em] sm:text-[42px]">
                About<span className="mx-1 inline-block -translate-y-2 rounded-sm bg-[#1d3a5f] px-1.5 py-0.5 align-middle text-[13px] font-semibold tracking-normal text-white">the</span>Proposal
              </h2>
              <p className="mt-5 max-w-[42ch] text-[12px] leading-[1.7] text-neutral-600">
                A considered plan to bring a reused-material wall clock to
                design-conscious homes — through a structured approach that
                improves visibility, engagement and everyday calm.
              </p>
              <div aria-hidden className="mt-auto flex h-16 items-end gap-1.5 pt-8 opacity-70">
                {[35, 60, 45, 80, 55, 95, 65, 100, 75, 90, 50, 85, 70, 95, 60, 80].map((h, i) => (
                  <span key={i} className="flex-1 bg-[#1d3a5f]" style={{ height: `${h}%` }} />
                ))}
              </div>
              <p className="mt-3 text-[9px] text-neutral-400">Page 01 · Moonlight</p>
            </div>
            {/* centre page (3) — objectives + profile */}
            <div className="relative flex flex-col p-7 sm:p-9">
              <p className={tiny}>Our objectives</p>
              <ul className="mt-3 space-y-2 text-[13px] text-neutral-700">
                <li>· Sellable, eco-friendly decor</li>
                <li>· Function + beauty in one</li>
                <li>· Hands-on assembly work</li>
              </ul>
              <p className={`${tiny} mt-10`}>Company profile</p>
              <ul className="mt-3 space-y-2 text-[13px] text-neutral-700">
                <li>[01] Hand assembly</li>
                <li>[02] Reused materials</li>
                <li>[03] Silent quartz movement</li>
              </ul>
              <img src="/clock-package.jpg" alt="The Moon Clock ready in its package" className="mt-10 aspect-[4/3] w-full object-cover" />
              <p className="mt-auto pt-8 text-[9px] text-neutral-400">Page 03 · Moonlight</p>
            </div>
            {/* right page (4) — dark metrics */}
            <div className="relative flex flex-col overflow-hidden bg-[linear-gradient(160deg,#0b1526_0%,#12263f_55%,#1d3a5f_100%)] p-7 text-white sm:p-10">
              <Qr className="right-7 bottom-7 sm:right-10 sm:bottom-8" />
              <div aria-hidden className="absolute top-16 right-10 h-40 w-40 rounded-full border border-white/20" />
              <div aria-hidden className="absolute top-24 right-20 h-24 w-24 rounded-full border border-white/15" />
              <p className="text-[34px] leading-[1.05] font-medium tracking-[-0.03em] sm:text-[46px]">
                Results
                <br />
                &amp; Metrics
              </p>
              <div className="relative mt-8 grid grid-cols-2 gap-x-6 gap-y-6 sm:mt-10">
                {[
                  ["₹2,700", "Planned price"],
                  ["30 cm", "Moonlit face, 4.2 cm deep"],
                  ["Silent quartz", "Movement — no ticking"],
                  ["1 × AA", "Replaceable battery"],
                ].map(([v, l]) => (
                  <div key={l}>
                    <p className="text-[30px] font-medium tracking-[-0.02em] sm:text-[38px]">{v}</p>
                    <p className="mt-1 text-[11px] text-white/60">{l}</p>
                  </div>
                ))}
              </div>
              <div className="mt-auto pt-10">
                <p className="text-[13px] font-medium">Vision</p>
                <p className="mt-1 max-w-[40ch] text-[12px] leading-[1.7] text-white/70">
                  To be a trusted maker of calm, useful objects for sustainable homes.
                </p>
                <p className="mt-4 text-[13px] font-medium">Mission</p>
                <p className="mt-1 max-w-[40ch] pr-28 text-[12px] leading-[1.7] text-white/70">
                  Reuse first, buy new only where needed — and keep every part repairable.
                </p>
                <p className="mt-5 text-[9px] text-white/40">Page 02 · Moonlight</p>
              </div>
            </div>
          </div>
        </section>

        {/* ── 04 · Asterisk cards (LogoName reference) ─────────────────── */}
        <section id="b4" className="scroll-mt-24">
          <Caption n="04" name="Asterisk — tri-fold brand cards" note="297 × 210 mm · 3 panels/side · folds at 100 + 200 mm" />
          <Sheet>Outside sheet — flap (5) · back cover (6) · front cover (1)</Sheet>
          <div className={`${spread} mt-2 bg-[#d5dfd6] font-[Inter]`}>
            <Folds soft />
            {/* tuck-in flap (5) */}
            <div className="relative flex flex-col items-center p-7 text-center sm:p-9">
              <span className="rounded-full border border-black/40 px-3.5 py-1 text-[9px] font-medium tracking-[0.18em] uppercase">
                Get to know us
              </span>
              <p aria-hidden className="mt-10 text-[90px] leading-none font-semibold sm:mt-14 sm:text-[120px]">
                ✳
              </p>
              <p className="mt-6 text-[22px] leading-[1.25] font-medium tracking-[-0.02em] sm:text-[26px]">
                Let us be
                <br />
                <em className="font-[Instrument_Serif] text-[26px] font-normal italic sm:text-[30px]">your compass</em>
              </p>
              <p className="mt-auto pt-10 text-[11px] font-semibold tracking-[0.1em]">
                ✳&nbsp; Moonlight<span className="align-super text-[7px]">™</span>
              </p>
            </div>
            {/* back cover (6) */}
            <div className="relative flex flex-col items-center p-7 text-center sm:p-10">
              <span className="rounded-full border border-black/40 px-3.5 py-1 text-[9px] font-medium tracking-[0.18em] uppercase">
                Get to know us
              </span>
              <div className="my-auto w-[42%] max-w-[200px] rotate-45 overflow-hidden">
                <img
                  src="/clock-day.jpg"
                  alt="The Moon Clock on a plain wall in daylight"
                  className="photo-warm aspect-square w-full -rotate-45 scale-[1.45] object-cover"
                />
              </div>
              <p className="text-[22px] leading-[1.25] font-medium tracking-[-0.02em] sm:text-[26px]">
                Calm rooms,
                <br />
                <em className="font-[Instrument_Serif] text-[26px] font-normal italic sm:text-[30px]">kept on perfect time.</em>
              </p>
              <div className="mt-6 flex w-full items-end justify-between gap-4">
                <Qr staticPos />
                <p className="text-right text-[10px] leading-[1.6] text-neutral-600">
                  Moonlight<span className="align-super text-[7px]">™</span>
                  <br />
                  themoonclock.vercel.app
                </p>
              </div>
            </div>
            {/* front cover (1) — black */}
            <div className="relative flex flex-col bg-[#101210] p-7 text-white sm:p-10">
              <p className="flex items-center justify-between text-[12px] font-semibold">
                <span>✳&nbsp; Moonlight<span className="align-super text-[7px]">™</span></span>
                <span aria-hidden className="grid h-7 w-7 place-items-center rounded-full border border-white/40 text-[11px]">↘</span>
              </p>
              <p aria-hidden className="my-auto py-6 text-center text-[120px] leading-none font-semibold sm:text-[150px]">
                ✳
              </p>
              <p className="max-w-[24ch] text-[24px] leading-[1.18] font-medium tracking-[-0.02em] sm:text-[30px]">
                We don’t follow trends.{" "}
                <em className="font-[Instrument_Serif] font-normal italic">We create them.</em>
              </p>
              <p className="mt-5">
                <span className="inline-block rounded-full border border-white/40 px-4 py-1.5 text-[9px] font-medium tracking-[0.18em] uppercase">
                  Get to know us
                </span>
              </p>
            </div>
          </div>
          <Sheet>Inside sheet — pages 2 · 3 · 4</Sheet>
          <div className={`${spread} mt-3 bg-[#d5dfd6] font-[Inter]`}>
            <Folds soft />
            {/* left page (2) */}
            <div className="relative flex flex-col items-center p-7 text-center sm:p-10">
              <span className="rounded-full border border-black/40 px-3.5 py-1 text-[9px] font-medium tracking-[0.18em] uppercase">
                Get to know us
              </span>
              <p aria-hidden className="mt-8 text-[90px] leading-none font-semibold sm:mt-12 sm:text-[120px]">
                ✳
              </p>
              <p className="mt-6 text-[22px] leading-[1.25] font-medium tracking-[-0.02em] sm:text-[26px]">
                Decor,
                <br />
                <em className="font-[Instrument_Serif] text-[26px] font-normal italic sm:text-[30px]">not just dreamers</em>
              </p>
              <p className="mt-4 max-w-[30ch] text-[12px] leading-[1.65] text-neutral-600">
                Repairable parts, a replaceable battery, nothing disposable —
                a clock made to stay on your wall.
              </p>
              <p className="mt-auto pt-10 text-[11px] font-semibold tracking-[0.1em]">
                ✳&nbsp; Moonlight<span className="align-super text-[7px]">™</span>
              </p>
            </div>
            {/* centre page (3) — black statement */}
            <div className="relative flex flex-col overflow-hidden bg-[#101210] p-7 text-white sm:p-9">
                <p className="flex items-center justify-between text-[11px] font-semibold">
                  <span>✳&nbsp; Moonlight<span className="align-super text-[7px]">™</span></span>
                  <span aria-hidden className="grid h-7 w-7 place-items-center rounded-full border border-white/40 text-[11px]">↘</span>
                </p>
                <p className="mt-8 max-w-[22ch] text-[26px] leading-[1.18] font-medium tracking-[-0.02em] sm:mt-12 sm:text-[34px]">
                  We turn reused parts into an object and an object into{" "}
                  <span className="rounded-full bg-[#d5dfd6] px-2.5 text-[#101210]">calm</span>
                </p>
                <p className="mt-auto pt-10 text-[9px] font-medium tracking-[0.18em] uppercase opacity-70">
                  Get to know us
                </p>
            </div>
            {/* right page (4) — statement + QR */}
            <div className="relative flex flex-col overflow-hidden bg-[#f4f6f2] p-7 sm:p-9">
                <Qr className="bottom-6 left-7 sm:bottom-8 sm:left-9" />
                <p aria-hidden className="absolute -right-2 -bottom-10 text-[150px] leading-none font-semibold text-black/[0.07] select-none">
                  01
                </p>
                <p className="relative max-w-[26ch] text-[24px] leading-[1.22] font-medium tracking-[-0.02em] sm:text-[30px]">
                  If your wall tells no story, it just holds time.{" "}
                  <span className="text-[#9db3a4]">Let’s change that.</span>
                </p>
                <p className={`${para} relative mt-4 max-w-[38ch] text-neutral-600`}>
                  We’re here to keep rooms ahead of ordinary. Decor, not just
                  dreamers — repairable parts, replaceable battery, nothing disposable.
                </p>
                <span className="relative mt-6 inline-block rounded-full border border-black/30 px-4 py-1.5 text-[9px] font-medium tracking-[0.18em] uppercase">
                  Get to know us
                </span>
            </div>
          </div>
        </section>

        <footer className="br-chrome flex flex-wrap items-center justify-between gap-3 px-1 pb-6 text-[12px] text-neutral-500">
          <p>Each PDF = 2 A4 landscape sheets (297 × 210 mm, full-bleed), tri-fold: outside (flap 5 · back 6 · cover 1) + inside (2 · 3 · 4) — 3 panels per sheet (100 / 100 / 97 mm), fold at 100 mm + 200 mm · Moonlight · themoonclock.vercel.app · ₹2,700</p>
          <Link href="/" className="rounded-full bg-black px-4 py-2 font-medium text-white transition hover:bg-neutral-700">
            ← Back to product
          </Link>
        </footer>
      </main>
    </div>
  );
}
