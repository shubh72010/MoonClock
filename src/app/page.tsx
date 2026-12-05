import type { CSSProperties } from "react";
import { Reveal } from "./reveal";

const specs = [
  { label: "Diameter", value: "30 cm" },
  { label: "Depth", value: "4.2 cm" },
  { label: "Movement", value: "Silent quartz" },
  { label: "Moon display", value: "29.5-day lunar cycle" },
  { label: "Materials", value: "Oak veneer, brushed brass, mineral glass" },
  { label: "Power", value: "1 × AA battery" },
];

const valuePoints = [
  {
    label: "Target market",
    text: "Design-conscious homeowners, gift buyers, and people furnishing bedrooms, studios, or living spaces who want decor that is also useful.",
  },
  {
    label: "Value proposition",
    text: "Lunaris combines two purchases into one: a wall clock and a decorative statement piece. It keeps accurate time while adding a distinctive moon-phase feature no ordinary clock offers.",
  },
  {
    label: "Price rationale",
    text: "At $149, the price reflects material quality (oak, brass, mineral glass), silent quartz movement, and the added moon-phase mechanism. It sits below luxury decor clocks while feeling premium.",
  },
];

const faqs = [
  {
    q: "Does the moon phase actually track the lunar cycle?",
    a: "Yes. The lower display advances through the 29.5-day lunar cycle, showing the moon as it waxes and wanes.",
  },
  {
    q: "Is the clock silent?",
    a: "Yes. Lunaris uses a silent quartz movement, so there is no ticking.",
  },
  {
    q: "What makes it different from a normal clock?",
    a: "A normal clock only tells time. Lunaris also works as home decor, with a moon-phase display and materials chosen to look good on a wall, not just be useful.",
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
        <section className="relative min-h-[92svh] overflow-hidden bg-night text-white">
          <img
            src="https://images.unsplash.com/photo-1479090793912-eb9929f4fdb2?w=1800&q=80&auto=format&fit=crop&cs=srgb"
            alt="The moon against a dark night sky"
            className="hero-img absolute inset-0 h-full w-full object-cover object-[center_35%]"
            fetchPriority="high"
          />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(10,10,10,0.72)_0%,rgba(10,10,10,0.42)_38%,rgba(10,10,10,0.18)_100%)]" />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,10,10,0.28)_0%,rgba(10,10,10,0.0)_30%,rgba(10,10,10,0.35)_100%)]" />
          <div className="relative mx-auto flex min-h-[92svh] max-w-[1400px] flex-col justify-end px-6 pb-14 pt-32 sm:px-10 sm:pb-20">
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
                Lunaris brings the 29.5-day lunar cycle into the home. A quiet,
                functional object made for rooms that value calm over clutter.
              </p>
              <div className="shrink-0">
                <p className="font-serif text-[32px] tracking-[-0.02em] text-white">$149</p>
                <a
                  href="#value"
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
                The materials are honest: oak, brushed brass, and mineral glass.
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
                  Lunaris is sold at <span className="text-ink">$149</span>. The
                  price is based on what the product offers: reliable timekeeping,
                  a real moon-phase feature, and materials that make it worth
                  displaying. It gives buyers function and decor in a single
                  purchase.
                </p>
              </div>
            </div>

            <div className="mt-14 grid gap-12 lg:grid-cols-3 lg:gap-10">
              {valuePoints.map((point, i) => (
                <div key={point.label} data-reveal style={{ "--delay": `${i * 100}ms` } as CSSProperties}>
                  <p className="text-[12px] tracking-[0.18em] text-brass uppercase">{point.label}</p>
                  <p className="mt-4 text-[16px] leading-[1.9] text-muted">{point.text}</p>
                </div>
              ))}
            </div>

            <div className="mt-16 grid gap-px bg-line lg:grid-cols-[1fr_auto]" data-reveal>
              <div className="bg-stone p-8 sm:p-10">
                <p className="text-[12px] tracking-[0.18em] text-muted uppercase">What you get</p>
                <ul className="mt-6 grid gap-3 text-[15px] text-ink sm:grid-cols-2 sm:gap-x-10">
                  <li className="flex gap-3"><span className="mt-[9px] h-px w-3 shrink-0 bg-brass" />Lunaris moon phase clock</li>
                  <li className="flex gap-3"><span className="mt-[9px] h-px w-3 shrink-0 bg-brass" />Silent quartz movement</li>
                  <li className="flex gap-3"><span className="mt-[9px] h-px w-3 shrink-0 bg-brass" />AA battery included</li>
                  <li className="flex gap-3"><span className="mt-[9px] h-px w-3 shrink-0 bg-brass" />Wall mount kit</li>
                </ul>
              </div>
              <div className="flex flex-col justify-center bg-stone p-8 sm:p-10 lg:min-w-[320px]">
                <p className="text-[12px] tracking-[0.18em] text-muted uppercase">Price</p>
                <p className="mt-3 font-serif text-[56px] leading-none tracking-[-0.03em] text-ink">$149</p>
                <p className="mt-4 text-[14px] leading-[1.7] text-muted">Free shipping. 30-day returns.</p>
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
            <div className="divide-y divide-line border-y border-line" data-reveal style={{ "--delay": "100ms" } as CSSProperties}>
              {faqs.map((faq) => (
                <details key={faq.q} className="group py-6">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-[17px] leading-[1.5] text-ink">
                    <span className="transition-colors group-hover:text-brass">{faq.q}</span>
                    <span className="mt-1 shrink-0 text-muted transition-transform duration-300 group-open:rotate-45" aria-hidden="true">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                        <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="1.1" />
                      </svg>
                    </span>
                  </summary>
                  <p className="mt-4 max-w-2xl pr-8 text-[15px] leading-[1.85] text-muted">
                    {faq.a}
                  </p>
                </details>
              ))}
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
            <a
              href="mailto:orders@lunaris.clock?subject=Lunaris%20Moon%20Clock%20Order&body=Hi%2C%20I%27d%20like%20to%20order%20a%20Lunaris%20Moon%20Clock."
              className="group inline-flex items-center gap-3 border-b border-ink pb-1 text-[14px] text-ink transition-colors hover:text-brass hover:border-brass"
            >
              Order by email
              <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" className="transition-transform duration-300 group-hover:translate-x-1">
                <path d="M5 12h14m-6-5 5 5-5 5" stroke="currentColor" strokeWidth="1.1" />
              </svg>
            </a>
          </div>
        </section>
      </main>

      <footer className="px-6 pb-10 sm:px-10">
        <div className="mx-auto flex max-w-[1400px] flex-col gap-3 border-t border-line pt-6 text-[12px] text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Lunaris. Product concept for an Economics project.</p>
          <p>Moon imagery via Unsplash.</p>
        </div>
      </footer>
    </div>
  );
}
