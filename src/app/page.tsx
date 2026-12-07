import type { CSSProperties } from "react";
import { ClockProduct } from "./clock-product";
import { CountUp } from "./count-up";
import { FaqList } from "./faq-list";
import { Reveal } from "./reveal";

const specs = [
  { label: "Diameter", value: "30 cm" },
  { label: "Depth", value: "4.2 cm" },
  { label: "Movement", value: "Silent quartz" },
  { label: "Power", value: "1 × AA battery" },
];

const valuePoints = [
  {
    label: "Target market",
    text: "Design-conscious homeowners, gift buyers, and people furnishing bedrooms, studios, or living spaces who want decor that is also useful.",
  },
  {
    label: "Value proposition",
    text: "The Moon Clock combines two purchases into one: a wall clock and a decorative statement piece. It keeps accurate time while adding a moon-inspired design no ordinary clock offers.",
  },
  {
    label: "Cost & production",
    text: "Priced at ₹1,299 (cost ₹950, margin ~₹350) with a simple, reliable quartz movement — keeping production cost-effective and efficient.",
  },
  {
    label: "Employment & impact",
    text: "The plan is to hand-assemble and pack each clock, creating labour-intensive work at the finishing stage. It’s designed to last with a replaceable battery and repairable parts, making it a better choice for the environment than disposable decor.",
  },
];

const packageItems = [
  { title: "The Moon Clock", text: "30 cm across, with a moon-inspired face." },
  { title: "Silent quartz movement", text: "Accurate time, no ticking at all." },
  { title: "Replaceable AA battery", text: "One AA battery, easy to swap." },
  { title: "Wall mount kit", text: "Everything needed to hang it." },
];

const faqs = [
  {
    q: "Does the moon phase actually track the lunar cycle?",
    a: "No. The moon is part of the design — the clock is moon-inspired, not a live phase display.",
  },
  {
    q: "Is the clock silent?",
    a: "Yes. The silent quartz movement means there's no ticking at all.",
  },
  {
    q: "What makes it different from a normal clock?",
    a: "A normal clock only tells time. The Moon Clock adds decor-grade materials and moon-inspired design, so it works as both a timepiece and home decor.",
  },
];

export default function Home() {
  return (
    <div className="min-h-full">
      <Reveal />

      {/* Essentia-style bar: logo left, links centre, price pill right */}
      <header className="sticky top-0 z-40 border-b border-ink/5 bg-stone/80 backdrop-blur-md">
        <div className="relative mx-auto flex h-[68px] max-w-[1400px] items-center justify-between px-6 sm:px-10">
          <a
            href="#top"
            className="text-[19px] font-medium tracking-[-0.02em] text-ink"
          >
            Moon Clock<span className="align-super text-[10px]">™</span>
          </a>
          <nav
            className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-8 text-[15px] text-ink/80 md:flex"
            aria-label="Primary"
          >
            <a className="transition-colors hover:text-ink" href="#story">Product</a>
            <a className="transition-colors hover:text-ink" href="#details">Details</a>
            <a className="transition-colors hover:text-ink" href="#value">Value</a>
          </nav>
        </div>
      </header>

      <main id="top">
        {/* One unified watermark pinned behind hero + story (Essentia does this) */}
        <div className="relative overflow-clip">
          <div
            aria-hidden="true"
            className="watermark-in pointer-events-none absolute inset-0 z-0 overflow-clip select-none"
          >
            <div className="sticky top-[calc(100vh-10vw)] sm:top-[calc(100vh-13vw)]">
              <div data-parallax="-0.05">
                <p className="text-center text-[20vw] leading-[0.8] font-bold tracking-[-0.05em] whitespace-nowrap text-ink/[0.08]">
                  moonlight
                </p>
              </div>
            </div>
          </div>

        {/* Hero — Essentia layout: huge sans headline, floating product */}
        <section className="relative overflow-hidden px-6 pt-6 sm:px-10 sm:pt-16">

          <div className="relative z-10 mx-auto max-w-[1400px]">
            <h1 className="max-w-5xl font-sans text-[clamp(34px,10vw,54px)] leading-[0.98] font-medium tracking-[-0.04em] text-ink sm:text-[clamp(54px,9.5vw,88px)] lg:text-[122px]">
              <span className="word-in">A</span>{" "}
              <span className="word-in" style={{ "--d": "0.07s" } as CSSProperties}>clock</span>{" "}
              <span className="word-in" style={{ "--d": "0.14s" } as CSSProperties}>that</span>
              <br />
              <span className="word-in" style={{ "--d": "0.21s" } as CSSProperties}>follows</span>{" "}
              <span className="word-in" style={{ "--d": "0.28s" } as CSSProperties}>the</span>{" "}
              <em
                className="word-in font-serif font-normal text-brass italic"
                style={{ "--d": "0.38s" } as CSSProperties}
              >
                moon.
              </em>
            </h1>

            <div className="mt-6 flex flex-col gap-5 sm:mt-10 sm:flex-row sm:items-end sm:justify-between">
              <div className="hero-rise hero-rise-d1 order-2 sm:order-1">
                <div className="flex flex-wrap gap-2">
                  <span className="rounded-full border border-ink/10 bg-white/50 px-3.5 py-1.5 text-[13px] text-ink/80">
                    30 cm across
                  </span>
                  <span className="rounded-full border border-ink/10 bg-white/50 px-3.5 py-1.5 text-[13px] text-ink/80">
                    Silent quartz
                  </span>
                </div>
                <p className="mt-4 text-[13px] text-muted">
                  Moon-inspired wall clock · Economics project concept
                </p>
              </div>
              <p className="hero-rise hero-rise-d2 order-1 max-w-sm text-[17px] leading-[1.35] font-medium tracking-[-0.01em] text-ink sm:order-2 sm:text-right sm:text-[24px]">
                Most clocks tell time. Most decor does nothing. This one does
                both — quietly.
              </p>
            </div>

            <div className="relative z-10 mt-4 flex justify-center sm:-mt-10 lg:-mt-16">
              <div data-parallax="0.07">
                <div className="product-in">
                  <ClockProduct
                    bare
                    className="w-[min(88vw,400px)] sm:w-[min(56vw,520px)]"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Pinned-product story — Essentia 01–04: product stays, text scrolls */}
        <section id="story" className="relative overflow-clip px-6 py-24 sm:px-10 sm:py-36">

          <div className="relative z-10 mx-auto max-w-[1400px]">
            <h2
              className="blur-in max-w-5xl text-[34px] leading-[1.08] font-medium tracking-[-0.03em] text-ink sm:text-[56px]"
              data-reveal
            >
              <span className="text-ink/45">
                A wall clock and a decor piece, in one object.
              </span>{" "}
              No ticking. No clutter. Just the moon, keeping time.
            </h2>

            <div className="mt-16 grid gap-14 lg:mt-24 lg:grid-cols-2 lg:gap-20">
              <div className="flex justify-center lg:sticky lg:top-36 lg:self-start">
                <div data-progress data-drift-y="170">
                  <ClockProduct
                    bare
                    className="w-[min(68vw,300px)] sm:w-[min(50vw,420px)]"
                  />
                </div>
              </div>

              <div>
                <article
                  className="flex flex-col justify-center py-6 lg:min-h-[58vh]"
                  data-reveal
                >
                  <p className="text-[12px] font-medium tracking-[0.22em] text-muted uppercase">
                    How it works
                  </p>
                  <h3
                    className="blur-in mt-5 text-[36px] leading-[1.02] font-medium tracking-[-0.03em] text-ink sm:text-[48px]"
                    data-reveal
                  >
                    The moon,
                    <br />
                    on schedule.
                  </h3>
                  <p className="mt-6 max-w-xl text-[17px] leading-[1.85] text-muted">
                    The moon is the design — a quiet moonlit face that makes
                    the Moon Clock feel alive, not static. The hands move in
                    small steps, once a second, and make no sound doing it.
                  </p>
                  <p className="mt-4 max-w-xl text-[16px] leading-[1.85] text-muted">
                    Nothing loud, nothing disposable. Just a well-made object
                    that gives a room a point of interest.
                  </p>
                </article>

                {valuePoints.map((point, i) => (
                  <article
                    key={point.label}
                    className="flex flex-col justify-center border-t border-ink/10 py-12 lg:min-h-[72vh]"
                    data-reveal
                  >
                    <span className="w-fit rounded-md bg-sage px-2.5 py-1 text-[12px] font-medium text-ink">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3
                      className="blur-in mt-5 text-[36px] leading-[1.02] font-medium tracking-[-0.03em] text-ink sm:text-[48px]"
                      data-reveal
                    >
                      {point.label}
                    </h3>
                    <p className="mt-6 max-w-xl text-[17px] leading-[1.85] text-muted">
                      {point.text}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>
        </div>

        {/* Details — Essentia ingredient rows + parallax image */}
        <section id="details" className="px-6 py-24 sm:px-10 sm:py-32">
          <div className="mx-auto grid max-w-[1400px] gap-14 lg:grid-cols-2">
            <div
              className="relative min-h-[420px] overflow-hidden rounded-[28px] bg-line sm:min-h-[600px]"
              data-reveal
            >
              <img
                src="/Moonlit Modern Living Room.png"
                alt="A calm, neutral living room interior with natural light"
                loading="lazy"
                data-parallax="-0.06"
                className="photo-warm absolute inset-x-0 top-[-10%] h-[120%] w-full object-cover"
              />
              <p className="absolute bottom-5 left-5 rounded-full bg-white/85 px-4 py-2 text-[13px] text-ink backdrop-blur-sm">
                Made for calm interiors
              </p>
            </div>

            <div className="flex flex-col justify-center" data-reveal>
              <h2
                className="blur-in text-[40px] leading-[1.02] font-medium tracking-[-0.03em] text-ink sm:text-[56px]"
                data-reveal
              >
                Simple, considered.
              </h2>
              <p className="mt-7 max-w-md text-[16px] leading-[1.9] text-muted">
                Most wall clocks are purely functional. Most wall decor is
                purely visual. The Moon Clock sits in between — it tells the
                time with a silent quartz movement and moon-inspired decor.
              </p>
              <p className="mt-4 max-w-md text-[16px] leading-[1.9] text-muted">
                The size is deliberate: large enough to read across a room,
                slim enough to sit cleanly on a wall. Every material is
                visible and chosen to age well.
              </p>
              <dl className="mt-10">
                {specs.map((spec) => (
                  <div
                    key={spec.label}
                    className="flex items-baseline justify-between gap-4 border-b border-ink/10 py-5 text-[16px]"
                  >
                    <dt className="font-medium text-ink">{spec.label}</dt>
                    <dd className="text-ink/55">{spec.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        {/* Full-bleed parallax break — Essentia's problem-section rhythm */}
        <section className="relative overflow-clip">
          <div className="relative h-[62vh] min-h-[420px] overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1479090793912-eb9929f4fdb2?w=1800&q=80&auto=format&fit=crop&cs=srgb"
              alt="The moon against a dark night sky"
              loading="lazy"
              data-parallax="-0.07"
              className="photo-duo absolute inset-x-0 top-[-10%] h-[120%] w-full object-cover"
            />
            <div className="absolute inset-0 bg-ink/35" />
            <div className="relative flex h-full flex-col items-center justify-center px-6 text-center">
              <p
                className="blur-in max-w-3xl text-[36px] leading-[1.05] font-medium tracking-[-0.03em] text-white sm:text-[56px]"
                data-reveal
              >
                Most decor does nothing.{" "}
                <span className="font-serif font-normal text-sage italic">
                  This one tells time.
                </span>
              </p>
              <p className="mt-5 max-w-xl text-[16px] leading-[1.8] text-white/80">
                Moon-inspired design and a silent quartz movement, in one
                quiet object for calm rooms.
              </p>
            </div>
          </div>
        </section>

        {/* Value — versus + package steps */}
        <section id="value" className="px-6 py-24 sm:px-10 sm:py-32">
          <div className="mx-auto max-w-[1400px]">
            <div className="grid gap-10 lg:grid-cols-[0.42fr_0.58fr] lg:gap-16" data-reveal>
              <div>
                <p className="text-[12px] font-medium tracking-[0.22em] text-muted uppercase">
                  Value
                </p>
                <h2
                  className="blur-in mt-5 text-[40px] leading-[1.02] font-medium tracking-[-0.03em] text-ink sm:text-[56px]"
                  data-reveal
                >
                  Priced with
                  <br />
                  purpose.
                </h2>
              </div>
              <p className="max-w-2xl text-[17px] leading-[1.9] text-muted lg:pt-12">
                The Moon Clock is sold at <span className="text-ink">₹1,299</span> — a
                price that balances quality and affordability. It’s a
                sellable, eco-friendly home decor product that gives buyers
                function and beauty in one purchase, while supporting
                hands-on assembly work.
              </p>
            </div>

            <div className="mt-14 grid gap-4 sm:grid-cols-2" data-reveal>
              <div
                data-progress
                data-drift-x="70"
                data-drift-y="-28"
                className="rounded-[28px] border border-ink/5 bg-white/60 p-8 sm:p-10"
              >
                <p className="text-[12px] font-medium tracking-[0.18em] text-muted uppercase">
                  An ordinary wall clock
                </p>
                <ul className="mt-5 space-y-3 text-[15px] leading-[1.7] text-muted">
                  <li>Tells the time</li>
                  <li>Usually plain or purely functional</li>
                  <li>One purpose</li>
                  <li>Easy to ignore</li>
                </ul>
              </div>
              <div
                data-progress
                data-drift-x="-70"
                data-drift-y="28"
                className="rounded-[28px] bg-ink p-8 text-white sm:p-10"
              >
                <p className="text-[12px] font-medium tracking-[0.18em] text-sage uppercase">
                  Moon Clock
                </p>
                <ul className="mt-5 space-y-3 text-[15px] leading-[1.7] text-white/85">
                  <li>Tells the time with silent quartz movement</li>
                  <li>Moon-inspired design</li>
                  <li>Works as decor and a timepiece</li>
                  <li>A conversation piece with practical use</li>
                </ul>
              </div>
            </div>

            {/* Essentia routine pattern: sticky heading left, cards stack right */}
            <div className="mt-24 grid gap-10 lg:grid-cols-[0.42fr_0.58fr] lg:gap-16">
              <div className="lg:sticky lg:top-32 lg:self-start" data-reveal>
                <p className="text-[12px] font-medium tracking-[0.22em] text-muted uppercase">
                  Planned package
                </p>
                <h2
                  className="blur-in mt-5 text-[40px] leading-[1.02] font-medium tracking-[-0.03em] text-ink sm:text-[56px]"
                  data-reveal
                >
                  In the package.
                </h2>
                <p className="mt-5 max-w-md text-[16px] leading-[1.85] text-muted">
                  Everything listed here is what the planned package includes
                  — one box, ready to hang.
                </p>
              </div>
              <div className="space-y-4">
                {packageItems.map((item, i) => (
                  <article
                    key={item.title}
                    className="sticky top-28 flex items-start justify-between gap-6 rounded-[28px] bg-sage p-7 shadow-[0_18px_40px_rgba(26,26,24,0.12)] sm:p-9"
                    data-reveal
                  >
                    <div>
                      <span className="w-fit rounded-md bg-white/60 px-2.5 py-1 text-[12px] font-medium text-ink">
                        Step {String(i + 1).padStart(2, "0")}
                      </span>
                      <h3 className="mt-5 text-[24px] leading-[1.15] font-medium tracking-[-0.02em] text-ink">
                        {item.title}
                      </h3>
                      <p className="mt-2.5 text-[15px] leading-[1.7] text-ink/70">
                        {item.text}
                      </p>
                    </div>
                    <span
                      aria-hidden="true"
                      className="font-serif text-[52px] leading-none text-ink/15"
                    >
                      {i + 1}
                    </span>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Price — Essentia sage order panel */}
        <section id="price" className="px-6 pb-24 sm:px-10 sm:pb-32">
          <div data-progress data-drift-y="-36" data-scale-to="1.015">
          <div
            className="mx-auto grid max-w-[1400px] items-end gap-10 rounded-[32px] bg-sage px-7 py-14 sm:px-12 sm:py-20 lg:grid-cols-[1fr_auto]"
            data-reveal
          >
            <div>
              <p className="text-[12px] font-medium tracking-[0.22em] text-ink/60 uppercase">
                Planned price
              </p>
              <p
                data-progress
                data-drift-x="56"
                className="mt-4 text-[64px] leading-none font-medium tracking-[-0.04em] text-ink sm:text-[96px]"
              >
                <CountUp value={1299} prefix="₹" />
              </p>
              <p className="mt-5 max-w-md text-[15px] leading-[1.8] text-ink/70">
                Priced to cover materials and hand assembly while staying
                affordable.
              </p>
              <div className="mt-7 flex flex-wrap gap-2 text-[13px] text-ink/80">
                <span className="rounded-full bg-white/50 px-3.5 py-1.5">
                  Cost to make · ₹950
                </span>
                <span className="rounded-full bg-white/50 px-3.5 py-1.5">
                  Margin · ≈ ₹350
                </span>
              </div>
              <p className="mt-6 text-[13px] text-ink/55">
                Concept product — planned price, not a live store.
              </p>
            </div>
            <a
              href="#faq"
              data-progress
              data-drift-x="-56"
              data-drift-y="16"
              className="w-fit rounded-full bg-ink px-7 py-3.5 text-[15px] font-medium text-stone transition-colors hover:bg-brass hover:text-white"
            >
              Read the details ↓
            </a>
          </div>
          </div>

          {/* Essentia trust row, honest analogue */}
          <div
            className="mx-auto mt-8 flex max-w-[1400px] flex-wrap justify-center gap-x-8 gap-y-3 text-[13px] text-muted"
            data-reveal
          >
            {[
              "Hand-assembled",
              "Repairable parts",
              "Replaceable AA battery",
              "Silent quartz movement",
            ].map((item) => (
              <span key={item} className="flex items-center gap-2">
                <svg
                  aria-hidden="true"
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="text-brass"
                >
                  <path d="M4 12.5l5 5L20 6.5" />
                </svg>
                {item}
              </span>
            ))}
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="px-6 pb-24 sm:px-10 sm:pb-32">
          <div className="mx-auto grid max-w-[1400px] gap-12 lg:grid-cols-[0.42fr_0.58fr] lg:gap-16">
            <div data-reveal>
              <p className="text-[12px] font-medium tracking-[0.22em] text-muted uppercase">
                Questions
              </p>
              <h2
                className="blur-in mt-5 text-[40px] leading-[1.02] font-medium tracking-[-0.03em] text-ink sm:text-[56px]"
                data-reveal
              >
                The practical
                <br />
                details.
              </h2>
            </div>
            <div data-reveal style={{ "--delay": "100ms" } as CSSProperties}>
              <FaqList items={faqs} />
            </div>
          </div>
        </section>
        {/* Closing parallax band — the concentrated near-end moment */}
        <section className="relative overflow-clip">
          <div className="relative flex h-[72vh] min-h-[460px] items-center justify-center overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?w=1800&q=80&auto=format&fit=crop&cs=srgb"
              alt="Starry night sky"
              loading="lazy"
              data-parallax="0.18"
              className="photo-duo absolute inset-x-0 top-[-15%] h-[130%] w-full object-cover"
            />
            <div className="absolute inset-0 bg-ink/40" />
            <div data-progress data-drift-y="64" className="relative px-6 text-center">
              <p className="text-[12px] font-medium tracking-[0.28em] text-sage uppercase">
                Moon Clock™
              </p>
              <h2
                className="blur-in mt-5 text-[40px] leading-[1.02] font-medium tracking-[-0.03em] text-white sm:text-[64px]"
                data-reveal
              >
                Calm rooms,
                <br />
                kept on{" "}
                <em className="font-serif font-normal text-sage italic">moon</em>{" "}
                time.
              </h2>
              <a
                href="#price"
                className="mt-8 inline-block rounded-full bg-sage px-7 py-3.5 text-[15px] font-medium text-ink transition-colors hover:bg-brass hover:text-white"
              >
                See the price ↑
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="overflow-hidden px-6 sm:px-10">
        <div className="mx-auto flex max-w-[1400px] flex-col items-start justify-between gap-6 border-t border-ink/10 pt-10 sm:flex-row sm:items-end">
          <div>
            <p className="text-[26px] font-medium tracking-[-0.02em] text-ink">
              Moon Clock<span className="align-super text-[10px]">™</span>
            </p>
            <p className="mt-2 text-[15px] text-muted">
              A moon clock for calm interiors.
            </p>
          </div>
          <nav
            className="flex flex-wrap items-center gap-6 text-[14px] text-muted"
            aria-label="Footer"
          >
            <a className="transition-colors hover:text-ink" href="#story">Product</a>
            <a className="transition-colors hover:text-ink" href="#details">Details</a>
            <a className="transition-colors hover:text-ink" href="#value">Value</a>
            <a className="transition-colors hover:text-ink" href="#faq">FAQ</a>
            <a
              href="/team"
              className="underline transition-colors hover:text-ink"
            >
              By the team →
            </a>
          </nav>
        </div>

        <div aria-hidden="true" data-progress data-drift-x="150" className="select-none">
          <p className="mt-10 translate-y-[22%] text-center text-[19vw] leading-[0.8] font-bold tracking-[-0.05em] whitespace-nowrap text-ink/[0.08]">
            moonlight
          </p>
        </div>

        <div className="relative mx-auto flex max-w-[1400px] flex-col gap-2 border-t border-ink/10 py-6 text-[12px] text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>Economics project product concept</p>
          <p>Silent quartz · 30 cm · Hand-assembled (planned)</p>
        </div>
      </footer>
    </div>
  );
}
