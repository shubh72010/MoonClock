import type { CSSProperties } from "react";
import { FaqList } from "./faq-list";
import { MoonClock } from "./moon-clock";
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
    short: "Homeowners, gift buyers, quiet rooms.",
    icon: "market",
    text: "Design-conscious homeowners, gift buyers, and people furnishing bedrooms, studios, or living spaces who want decor that is also useful.",
  },
  {
    label: "Value proposition",
    short: "A clock and a decor piece in one.",
    icon: "value",
    text: "The Moon Clock combines two purchases into one: a wall clock and a decorative statement piece. It keeps accurate time while adding a moon-inspired design no ordinary clock offers.",
  },
  {
    label: "Cost & production",
    short: "₹950 to make, ₹350 margin, silent movement.",
    icon: "cost",
    text: "Priced at ₹1,299 (cost ₹950, margin ~₹350) with a simple, reliable quartz movement — keeping production cost-effective and efficient.",
  },
  {
    label: "Employment & impact",
    short: "Hand-assembled, repairable, less waste.",
    icon: "impact",
    text: "The plan is to hand-assemble and pack each clock, creating labour-intensive work at the finishing stage. It’s designed to last with a replaceable battery and repairable parts, making it a better choice for the environment than disposable decor.",
  },
];

const valueIcons: Record<string, React.ReactNode> = {
  market: <><path d="M3.5 11.5 12 4l8.5 7.5" /><path d="M6.5 10.5V20h11v-9.5" /></>,
  value: <><circle cx="12" cy="12" r="8" /><path d="M12 7.2V12l3.2 2" /></>,
  cost: <><path d="M4.2 12.6 12.6 4.2H20v7.4l-8.4 8.4z" /><circle cx="16.4" cy="7.6" r="1.2" /></>,
  impact: <><path d="M5 19c9 0 14-5 14-14-9 0-14 5-14 14z" /><path d="M5 19c3.2-4.2 6.2-6.4 9.4-7.4" /></>,
};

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
      <header className="absolute inset-x-0 top-0 z-20">
        <div className="mx-auto flex max-w-[1400px] items-center justify-between px-6 py-6 sm:px-10">
          <a href="#" className="text-[13px] font-medium tracking-[0.28em] text-white uppercase">
            Moon Clock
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
            <h1 className="hero-rise hero-rise-d1 mt-6 max-w-4xl font-serif text-[54px] leading-[0.92] tracking-[-0.03em] sm:text-[78px] lg:text-[112px]">
              A clock that
              <br />
              follows the moon.
            </h1>
            <div className="hero-rise hero-rise-d2 mt-10 flex max-w-2xl flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
              <p className="max-w-md text-[16px] leading-[1.85] text-white/78 sm:text-[17px]">
                The Moon Clock brings the moon home — a quiet lamp-and-clock for
                rooms that value calm over clutter.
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
                visual. The Moon Clock sits in between. It tells the time with a
                silent quartz movement and moon-inspired decor.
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
                <span>Moon-inspired</span>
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

        {/* How it works — live clock, right in the section that has nothing to show */}
        <section className="px-6 py-20 sm:px-10 sm:py-28">
          <div className="mx-auto grid max-w-[1400px] gap-14 lg:grid-cols-[0.58fr_0.42fr] lg:items-center lg:gap-20">
            <div data-reveal>
              <p className="text-[12px] tracking-[0.22em] text-muted uppercase">How it works</p>
              <h2 className="mt-6 font-serif text-[42px] leading-[1.0] tracking-[-0.03em] text-ink sm:text-[58px]">
                The moon,
                <br />
                on schedule.
              </h2>
              <p className="mt-8 max-w-xl text-[16px] leading-[1.9] text-muted">
                The moon is the design — a quiet moonlit face that makes the Moon
                Clock feel alive, not static. Watch the hands: they move in small
                steps, once a second, and make no sound doing it.
              </p>
              <p className="mt-4 max-w-xl text-[15px] leading-[1.9] text-muted">
                This one is showing your time, right now. Go on, wait for the
                second hand.
              </p>
            </div>
            <div data-reveal style={{ "--delay": "120ms" } as CSSProperties}>
              <MoonClock />
            </div>
          </div>
        </section>

        {/* Details / specs */}
        <section id="details" className="border-y border-line px-6 py-20 sm:px-10 sm:py-28">
          <div className="mx-auto max-w-[1400px]">
            <div className="grid gap-12 lg:grid-cols-[0.58fr_0.42fr] lg:gap-16">
              <div className="img-hover-wrap relative min-h-[420px] overflow-hidden bg-[#d8d6d1] sm:min-h-[620px]" data-reveal>
                <img
                  src="/Moonlit Modern Living Room.png"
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
                <p className="line-clamp-3 max-w-2xl text-[17px] leading-[1.9] text-muted sm:line-clamp-none">
                  The Moon Clock is sold at <span className="text-ink">₹1,299</span> — a
                  price that balances quality and affordability. It’s a
                  sellable, eco-friendly home decor product that gives buyers
                  function and beauty in one purchase, while supporting
                  hands-on assembly work.
                </p>
              </div>
            </div>

            {/* Phone: the product, not paragraphs */}
            <div className="mt-8 overflow-hidden sm:hidden" data-reveal>
              <img
                src="/Moonlit Modern Living Room.png"
                alt="The Moon Clock glowing on a living room wall"
                className="aspect-[4/3] w-full origin-[48%_44%] scale-[1.7] object-cover object-[48%_44%]"
                loading="lazy"
              />
            </div>

            {/* Phone: four points as icons + one line */}
            <div className="mt-10 grid grid-cols-2 gap-x-6 gap-y-9 border-t border-line pt-9 sm:hidden">
              {valuePoints.map((point) => (
                <div key={point.label} data-reveal>
                  <svg viewBox="0 0 24 24" className="h-7 w-7 text-brass" fill="none" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    {valueIcons[point.icon]}
                  </svg>
                  <p className="mt-3 text-[11px] tracking-[0.16em] text-ink uppercase">{point.label}</p>
                  <p className="mt-1 text-[14px] leading-[1.55] text-muted">{point.short}</p>
                </div>
              ))}
            </div>

            {/* Tablet and up: one idea per row, full copy */}
            <div className="hidden border-t border-line sm:block">
              {valuePoints.map((point, i) => (
                <div
                  key={point.label}
                  className="grid gap-4 border-b border-line py-10 sm:py-12 lg:grid-cols-[0.42fr_0.58fr] lg:gap-16"
                  data-reveal
                  style={{ "--delay": `${i * 60}ms` } as CSSProperties}
                >
                  <h3 className="font-serif text-[30px] leading-[1.05] tracking-[-0.02em] text-ink sm:text-[38px]">
                    {point.label}
                  </h3>
                  <p className="max-w-2xl text-[16px] leading-[1.9] text-muted lg:pt-1.5">{point.text}</p>
                </div>
              ))}
            </div>

            {/* Versus — plain, no boxes */}
            <div className="mt-12 grid gap-8 border-b border-line pb-10 sm:mt-20 sm:grid-cols-2 sm:gap-16 sm:pb-12" data-reveal>
              <div>
                <p className="text-[12px] tracking-[0.18em] text-muted uppercase">An ordinary wall clock</p>
                <ul className="mt-4 space-y-2 text-[14px] leading-[1.6] text-muted sm:mt-5 sm:space-y-3 sm:text-[15px] sm:leading-[1.7]">
                  <li className="flex gap-3"><span className="mt-[9px] h-px w-3 shrink-0 bg-[#b8b6b0]" />Tells the time</li>
                  <li className="flex gap-3"><span className="mt-[9px] h-px w-3 shrink-0 bg-[#b8b6b0]" />Usually plain or purely functional</li>
                  <li className="flex gap-3"><span className="mt-[9px] h-px w-3 shrink-0 bg-[#b8b6b0]" />One purpose</li>
                  <li className="flex gap-3"><span className="mt-[9px] h-px w-3 shrink-0 bg-[#b8b6b0]" />Easy to ignore</li>
                </ul>
              </div>
              <div>
                <p className="text-[12px] tracking-[0.18em] text-brass uppercase">Moon Clock</p>
                <ul className="mt-4 space-y-2 text-[14px] leading-[1.6] text-ink sm:mt-5 sm:space-y-3 sm:text-[15px] sm:leading-[1.7]">
                  <li className="flex gap-3"><span className="mt-[9px] h-px w-3 shrink-0 bg-brass" />Tells the time with silent quartz movement</li>
                  <li className="flex gap-3"><span className="mt-[9px] h-px w-3 shrink-0 bg-brass" />Moon-inspired design</li>
                  <li className="flex gap-3"><span className="mt-[9px] h-px w-3 shrink-0 bg-brass" />Works as decor and a timepiece</li>
                  <li className="flex gap-3"><span className="mt-[9px] h-px w-3 shrink-0 bg-brass" />A conversation piece with practical use</li>
                </ul>
              </div>
            </div>

            <div className="grid gap-10 pt-12 lg:grid-cols-[1fr_auto] lg:gap-16" data-reveal>
              <div>
                <p className="text-[12px] tracking-[0.18em] text-muted uppercase">Planned package</p>
                <ul className="mt-5 grid gap-3 text-[15px] text-ink sm:grid-cols-2 sm:gap-x-10">
                  <li className="flex gap-3"><span className="mt-[9px] h-px w-3 shrink-0 bg-brass" />The Moon Clock</li>
                  <li className="flex gap-3"><span className="mt-[9px] h-px w-3 shrink-0 bg-brass" />Silent quartz movement</li>
                  <li className="flex gap-3"><span className="mt-[9px] h-px w-3 shrink-0 bg-brass" />Replaceable AA battery</li>
                  <li className="flex gap-3"><span className="mt-[9px] h-px w-3 shrink-0 bg-brass" />Wall mount kit</li>
                </ul>
              </div>
              <div className="lg:min-w-[300px]">
                <p className="text-[12px] tracking-[0.18em] text-muted uppercase">Planned price</p>
                <p className="mt-2 font-serif text-[56px] leading-none tracking-[-0.03em] text-ink">₹1,299</p>
                <p className="mt-3 max-w-[300px] text-[14px] leading-[1.7] text-muted">Priced to cover materials and hand assembly while staying affordable.</p>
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
                Moon Clock
              </p>
              <p className="mt-3 text-[15px] text-muted">A moon clock for calm interiors.</p>
            </div>
            <p className="text-[13px] tracking-[0.04em] text-muted">
              Economics project product concept
            </p>
          </div>
        </section>
      </main>

      <footer className="px-6 pb-10 sm:px-10">
        <div className="mx-auto flex max-w-[1400px] flex-col gap-3 border-t border-line pt-6 text-[12px] text-muted sm:flex-row sm:items-center sm:justify-between">
          <a href="/team" className="text-[12px] text-muted underline transition-colors hover:text-ink">By the team</a>
          <p>Moon imagery via Unsplash.</p>
        </div>
      </footer>
    </div>
  );
}
