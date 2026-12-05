import type { CSSProperties } from "react";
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
    text: "Lunaris combines two purchases into one: a wall clock and a decorative statement piece. It keeps accurate time while adding a moon-phase feature no ordinary clock offers.",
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

const faqs = [
  {
    q: "Does the moon phase actually track the lunar cycle?",
    a: "Yes. The display advances with the moon's phases, mirroring the sky.",
  },
  {
    q: "Is the clock silent?",
    a: "Yes. The silent quartz movement means there's no ticking at all — just the moon-phase display doing its work.",
  },
  {
    q: "What makes it different from a normal clock?",
    a: "A normal clock only tells time. Lunaris adds a real moon-phase display and decor-grade materials, so it works as both a timepiece and home decor.",
  },
];

export default function Home() {
  return (
    <div className="min-h-full">
      <Reveal />
      <header className="absolute inset-x-0 top-0 z-20">
        <div className="mx-auto flex max-w-[1400px] items-center justify-between px-6 py-6 sm:px-10">
          <a href="#" className="text-[13px] font-medium tracking-[0.28em] text-white uppercase">
            Lunaris
          </a>
          <nav className="hidden items-center gap-8 text-[13px] text-white/75 sm:flex" aria-label="Primary">
            <a className="transition-colors hover:text-white" href="#product">Product</a>
            <a className="transition-colors hover:text-white" href="#details">Details</a>
            <a className="transition-colors hover:text-white" href="#value">Value</a>
          </nav>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section className="relative min-h-[100svh] overflow-hidden bg-night text-white">
          <img
            src="https://images.unsplash.com/photo-1479090793912-eb9929f4fdb2?w=1800&q=80&auto=format&fit=crop&cs=srgb"
            alt="The moon against a dark night sky"
            className="hero-img absolute inset-0 h-full w-full object-cover object-[center_35%]"
            fetchPriority="high"
          />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(10,10,10,0.72)_0%,rgba(10,10,10,0.42)_38%,rgba(10,10,10,0.18)_100%)]" />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,10,10,0.28)_0%,rgba(10,10,10,0.0)_30%,rgba(10,10,10,0.35)_100%)]" />
          <div className="relative mx-auto flex min-h-[100svh] max-w-[1400px] flex-col justify-end px-6 pb-12 pt-32 sm:px-10 sm:pb-20">
            <p className="hero-rise text-[12px] tracking-[0.24em] text-white/70 uppercase">
              Moon phase clock / home decor
            </p>
            <h1 className="hero-rise hero-rise-d1 mt-6 max-w-4xl font-serif text-[54px] leading-[0.92] tracking-[-0.03em] sm:text-[78px] lg:text-[112px]">
              A clock that
              <br />
              follows the moon.
            </h1>
            <div className="hero-rise hero-rise-d2 mt-10 flex max-w-2xl flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
              <p className="max-w-md text-[16px] leading-[1.85] text-white/78 sm:text-[17px]">
                Lunaris brings the moon home — a quiet lamp-and-clock for rooms
                that value calm over clutter.
              </p>
              <div className="shrink-0">
                <p className="font-serif text-[32px] tracking-[-0.02em] text-white">₹1,299</p>
                <a
                  href="#product"
                  className="group mt-3 inline-flex items-center gap-3 text-[13px] tracking-[0.04em] text-white/85 transition-colors hover:text-white"
                >
                  <span className="border-b border-white/40 pb-0.5 transition-colors group-hover:border-white">See the product</span>
                  <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" className="transition-transform duration-300 group-hover:translate-x-1">
                    <path d="M5 12h14m-6-5 5 5-5 5" stroke="currentColor" strokeWidth="1.1" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Product intro */}
        <section id="product" className="px-6 py-20 sm:px-10 sm:py-28">
          <div className="mx-auto grid max-w-[1400px] gap-12 lg:grid-cols-[0.42fr_0.58fr] lg:gap-16">
            <div className="lg:pt-6" data-reveal>
              <p className="text-[12px] tracking-[0.22em] text-muted uppercase">The product</p>
              <h2 className="mt-6 font-serif text-[42px] leading-[1.0] tracking-[-0.03em] text-ink sm:text-[58px]">
                Decor that
                <br />
                does something.
              </h2>
              <p className="mt-8 max-w-md text-[16px] leading-[1.9] text-muted">
                Most wall clocks are purely functional. Most wall decor is purely
                visual. Lunaris sits in between. It tells the time with a silent
                quartz movement and tracks the real phase of the moon through a
                dedicated display.
              </p>
              <p className="mt-5 max-w-md text-[16px] leading-[1.9] text-muted">
                Nothing loud, nothing disposable. Just a well-made object that gives
                a room a point of interest.
              </p>
              <div className="mt-10 flex items-center gap-5 text-[13px] text-muted">
                <span>30 cm</span>
                <span className="h-px w-6 bg-line" aria-hidden="true" />
                <span>Silent</span>
                <span className="h-px w-6 bg-line" aria-hidden="true" />
                <span>Real lunar cycle</span>
              </div>
            </div>
            <div className="img-hover-wrap relative min-h-[420px] overflow-hidden bg-[#d8d6d1] sm:min-h-[560px]" data-reveal style={{ "--delay": "120ms" } as CSSProperties}>
              <img
                src="https://images.unsplash.com/photo-1507400492013-162706c8c05e?w=1400&q=80&auto=format&fit=crop&cs=srgb"
                alt="Close view of the moon surface showing its texture and craters"
                className="img-hover absolute inset-0 h-full w-full object-cover"
                loading="lazy"
              />
            </div>
          </div>
        </section>

        {/* How it works */}
        <section className="px-6 py-20 sm:px-10 sm:py-28">
          <div className="mx-auto max-w-[1400px]">
            <div className="grid gap-10 lg:grid-cols-[0.42fr_0.58fr] lg:items-end lg:gap-16" data-reveal>
              <div>
                <p className="text-[12px] tracking-[0.22em] text-muted uppercase">How it works</p>
                <h2 className="mt-6 font-serif text-[42px] leading-[1.0] tracking-[-0.03em] text-ink sm:text-[58px]">
                  The moon,
                  <br />
                  on schedule.
                </h2>
              </div>
              <p className="max-w-2xl text-[16px] leading-[1.9] text-muted">
                Beneath the clock face sits a moon-phase display. As days pass, it
                moves with the moon — a
                small detail that makes Lunaris feel alive, not static.
              </p>
            </div>
          </div>
        </section>

        {/* Details / specs */}
        <section id="details" className="border-y border-line px-6 py-20 sm:px-10 sm:py-28">
          <div className="mx-auto max-w-[1400px]">
            <div className="grid gap-12 lg:grid-cols-[0.58fr_0.42fr] lg:gap-16">
              <div className="img-hover-wrap relative min-h-[420px] overflow-hidden bg-[#d8d6d1] sm:min-h-[620px]" data-reveal>
                <img
                  src="https://images.unsplash.com/photo-1618220179428-22790b461013?w=1600&q=80&auto=format&fit=crop&cs=srgb"
                  alt="A calm, neutral living room interior with natural light"
                  className="img-hover absolute inset-0 h-full w-full object-cover"
                  loading="lazy"
                />
                <div className="absolute bottom-0 left-0 p-6 sm:p-8">
                  <p className="bg-white/88 px-4 py-3 text-[12px] tracking-[0.14em] text-ink uppercase backdrop-blur-sm">
                    Made for calm interiors
                  </p>
                </div>
              </div>
              <div className="flex flex-col justify-center lg:pl-6" data-reveal style={{ "--delay": "120ms" } as CSSProperties}>
                <p className="text-[12px] tracking-[0.22em] text-muted uppercase">Details</p>
                <h2 className="mt-6 font-serif text-[42px] leading-[1.0] tracking-[-0.03em] text-ink sm:text-[54px]">
                  Simple, considered.
                </h2>
                <p className="mt-7 max-w-md text-[16px] leading-[1.9] text-muted">
                  The size is deliberate: large enough to read across a room, slim
                  enough to sit cleanly on a wall. Every material is visible and
                  chosen to age well.
                </p>
                <dl className="mt-10 border-t border-line">
                  {specs.map((spec) => (
                    <div
                      key={spec.label}
                      className="grid grid-cols-[120px_1fr] gap-4 border-b border-line py-4 text-[14px] sm:grid-cols-[160px_1fr]"
                    >
                      <dt className="text-muted">{spec.label}</dt>
                      <dd className="text-ink">{spec.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </section>

        {/* Value / economics */}
        <section id="value" className="px-6 py-20 sm:px-10 sm:py-28">
          <div className="mx-auto max-w-[1400px]">
            <div className="grid gap-10 border-b border-line pb-14 lg:grid-cols-[0.42fr_0.58fr] lg:gap-16" data-reveal>
              <div>
                <p className="text-[12px] tracking-[0.22em] text-muted uppercase">Value</p>
                <h2 className="mt-6 font-serif text-[42px] leading-[1.0] tracking-[-0.03em] text-ink sm:text-[58px]">
                  Priced with
                  <br />
                  purpose.
                </h2>
              </div>
              <div className="lg:pt-10">
                <p className="max-w-2xl text-[17px] leading-[1.9] text-muted">
                  Lunaris is sold at <span className="text-ink">₹1,299</span> — a
                  price that balances quality and affordability. It’s a
                  sellable, eco-friendly home decor product that gives buyers
                  function and beauty in one purchase, while supporting
                  hands-on assembly work.
                </p>
              </div>
            </div>

            <div className="mt-14 grid gap-10 sm:grid-cols-2 xl:grid-cols-4 xl:gap-10">
              {valuePoints.map((point, i) => (
                <div key={point.label} data-reveal style={{ "--delay": `${i * 100}ms` } as CSSProperties}>
                  <p className="text-[12px] tracking-[0.18em] text-brass uppercase">{point.label}</p>
                  <p className="mt-4 text-[16px] leading-[1.9] text-muted">{point.text}</p>
                </div>
              ))}
            </div>

            <div className="mt-16 grid gap-px bg-line md:grid-cols-2" data-reveal>
              <div className="bg-[#efeeea] p-8 shadow-md sm:p-10">
                <p className="text-[12px] tracking-[0.18em] text-muted uppercase">An ordinary wall clock</p>
                <ul className="mt-6 space-y-4 text-[15px] leading-[1.7] text-muted">
                  <li className="flex gap-3"><span className="mt-[10px] h-px w-3 shrink-0 bg-[#b8b6b0]" />Tells the time</li>
                  <li className="flex gap-3"><span className="mt-[10px] h-px w-3 shrink-0 bg-[#b8b6b0]" />Usually plain or purely functional</li>
                  <li className="flex gap-3"><span className="mt-[10px] h-px w-3 shrink-0 bg-[#b8b6b0]" />One purpose</li>
                  <li className="flex gap-3"><span className="mt-[10px] h-px w-3 shrink-0 bg-[#b8b6b0]" />Easy to ignore</li>
                </ul>
              </div>
              <div className="bg-stone p-8 shadow-md sm:p-10">
                <p className="text-[12px] tracking-[0.18em] text-brass uppercase">Lunaris</p>
                <ul className="mt-6 space-y-4 text-[15px] leading-[1.7] text-ink">
                  <li className="flex gap-3"><span className="mt-[10px] h-px w-3 shrink-0 bg-brass" />Tells the time with silent quartz movement</li>
                  <li className="flex gap-3"><span className="mt-[10px] h-px w-3 shrink-0 bg-brass" />Tracks the real moon cycle</li>
                  <li className="flex gap-3"><span className="mt-[10px] h-px w-3 shrink-0 bg-brass" />Works as decor and a timepiece</li>
                  <li className="flex gap-3"><span className="mt-[10px] h-px w-3 shrink-0 bg-brass" />A conversation piece with practical use</li>
                </ul>
              </div>
            </div>

            <div className="mt-px grid gap-px bg-line lg:grid-cols-[1fr_auto]" data-reveal>
              <div className="bg-stone p-8 shadow-md sm:p-10">
                <p className="text-[12px] tracking-[0.18em] text-muted uppercase">Planned package</p>
                <ul className="mt-6 grid gap-3 text-[15px] text-ink sm:grid-cols-2 sm:gap-x-10">
                  <li className="flex gap-3"><span className="mt-[9px] h-px w-3 shrink-0 bg-brass" />Lunaris moon phase clock</li>
                  <li className="flex gap-3"><span className="mt-[9px] h-px w-3 shrink-0 bg-brass" />Silent quartz movement</li>
                  <li className="flex gap-3"><span className="mt-[9px] h-px w-3 shrink-0 bg-brass" />Replaceable AA battery</li>
                  <li className="flex gap-3"><span className="mt-[9px] h-px w-3 shrink-0 bg-brass" />Wall mount kit</li>
                </ul>
              </div>
              <div className="flex flex-col justify-center bg-stone p-8 shadow-md sm:p-10 lg:min-w-[320px]">
                <p className="text-[12px] tracking-[0.18em] text-muted uppercase">Planned price</p>
                <p className="mt-3 font-serif text-[56px] leading-none tracking-[-0.03em] text-ink">₹1,299</p>
                <p className="mt-4 text-[14px] leading-[1.7] text-muted">Priced to cover materials and hand assembly while staying affordable.</p>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="border-t border-line px-6 py-20 sm:px-10 sm:py-28">
          <div className="mx-auto grid max-w-[1400px] gap-12 lg:grid-cols-[0.42fr_0.58fr] lg:gap-16">
            <div data-reveal>
              <p className="text-[12px] tracking-[0.22em] text-muted uppercase">Questions</p>
              <h2 className="mt-6 font-serif text-[42px] leading-[1.0] tracking-[-0.03em] text-ink sm:text-[54px]">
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

        {/* Closing */}
        <section className="px-6 pb-20 sm:px-10 sm:pb-28">
          <div className="mx-auto flex max-w-[1400px] flex-col items-start justify-between gap-8 border-t border-line pt-12 sm:flex-row sm:items-end" data-reveal>
            <div>
              <p className="font-serif text-[36px] leading-[1.05] tracking-[-0.02em] text-ink sm:text-[48px]">
                Lunaris
              </p>
              <p className="mt-3 text-[15px] text-muted">A moon phase clock for calm interiors.</p>
            </div>
            <p className="text-[13px] tracking-[0.04em] text-muted">
              Economics project product concept
            </p>
          </div>
        </section>
      </main>

      <footer className="px-6 pb-10 sm:px-10">
        <div className="mx-auto flex max-w-[1400px] flex-col gap-3 border-t border-line pt-6 text-[12px] text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Lunaris. Economics project for Neelu Chibba mam&apos;s class.</p>
          <p>Moon imagery via Unsplash.</p>
        </div>
      </footer>
    </div>
  );
}
