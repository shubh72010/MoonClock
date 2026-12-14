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

const valuePoints: {
  label: string;
  text: string;
  media?: "room" | "product" | "making";
}[] = [
  {
    label: "Target market",
    text: "Design-conscious homeowners, gift buyers, and people furnishing bedrooms, studios, or living spaces who want decor that is also useful.",
    media: "room",
  },
  {
    label: "Value proposition",
    text: "The Moon Clock combines two purchases into one: a wall clock and a decorative statement piece. It keeps accurate time while adding a moon-inspired design no ordinary clock offers.",
    media: "product",
  },
  {
    label: "Cost & production",
    text: "Priced at ₹1,299 (cost ₹950, margin ~₹350) with a simple, reliable quartz movement — keeping production cost-effective and efficient.",
  },
  {
    label: "Employment & impact",
    text: "The plan is to hand-assemble and pack each clock, creating labour-intensive work at the finishing stage. It’s designed to last with a replaceable battery and repairable parts, making it a better choice for the environment than disposable decor.",
    media: "making",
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
      <header
        data-site-header
        className="on-hero sticky top-0 z-40 border-b border-black bg-stone/90 backdrop-blur-md transition-[background-color,border-color] duration-300"
      >
        <div className="relative mx-auto flex h-[60px] max-w-[1400px] items-center justify-between px-4 sm:h-[68px] sm:px-10">
          <a
            href="#top"
            className="brand-mark text-[12px] font-medium tracking-[0.32em] text-ink uppercase transition-colors duration-300 sm:text-[19px] sm:tracking-[-0.02em] sm:normal-case"
          >
            Moon Clock<span className="align-super text-[8px] sm:text-[10px]">™</span>
          </a>
          <nav
            className="flex items-center gap-3.5 text-[12px] text-ink/70 md:absolute md:left-1/2 md:-translate-x-1/2 md:gap-8 md:text-[15px] md:text-ink/80"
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
        <div className="relative -mt-[60px] overflow-clip sm:-mt-[68px]">
          <div
            aria-hidden="true"
            className="watermark-in pointer-events-none absolute inset-0 z-0 hidden overflow-clip select-none md:block"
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
        <section
          data-hero
          className="relative flex min-h-[calc(100svh-48px)] flex-col justify-center bg-[#000] px-6 pt-[92px] pb-12 sm:block sm:min-h-0 sm:px-10 sm:pt-[132px] sm:pb-14"
        >
          {/* grain texture + vignette */}
          <div
            aria-hidden="true"
            className="hero-grain pointer-events-none absolute inset-0 opacity-[0.34] mix-blend-overlay"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_52%,rgba(0,0,0,0.6)_100%)]"
          />

          <div className="relative z-10 mx-auto flex max-w-[1400px] flex-col sm:block">
            <h1 className="relative z-20 order-2 -mt-24 max-w-5xl font-serif text-[clamp(38px,11vw,54px)] leading-[1.02] font-normal text-stone sm:order-none sm:mt-0 sm:font-sans sm:text-[clamp(54px,9.5vw,88px)] sm:leading-[0.98] sm:font-medium sm:tracking-[-0.04em] lg:text-[122px]">
              <span className="word-in">A</span>{" "}
              <span className="word-in" style={{ "--d": "0.07s" } as CSSProperties}>clock</span>{" "}
              <span className="word-in" style={{ "--d": "0.14s" } as CSSProperties}>that</span>
              <br />
              <span className="word-in" style={{ "--d": "0.21s" } as CSSProperties}>follows</span>{" "}
              <span className="word-in" style={{ "--d": "0.28s" } as CSSProperties}>the</span>{" "}
              <em
                className="word-in font-serif font-normal text-sage italic"
                style={{ "--d": "0.38s" } as CSSProperties}
              >
                moon.
              </em>
            </h1>

            <div className="order-3 mt-9 flex flex-col gap-5 sm:order-none sm:mt-10 sm:flex-row sm:items-end sm:justify-between">
              <div className="hero-rise hero-rise-d1 order-2 hidden sm:order-1 sm:block">
                <div className="flex flex-wrap gap-2">
                  <span className="rounded-full border border-white/12 bg-white/6 px-3.5 py-1.5 text-[13px] text-white/78">
                    30 cm across
                  </span>
                  <span className="rounded-full border border-white/12 bg-white/6 px-3.5 py-1.5 text-[13px] text-white/78">
                    Silent quartz
                  </span>
                </div>
                <p className="mt-4 text-[13px] text-white/45">
                  Moon-inspired wall clock · Economics project concept
                </p>
              </div>
              <p className="hero-rise hero-rise-d2 order-1 max-w-sm text-[17px] leading-[1.35] font-medium tracking-[-0.01em] text-white/72 sm:order-2 sm:text-right sm:text-[24px]">
                Most clocks tell time. Most decor does nothing. This one does
                both — quietly.
              </p>
            </div>

            <div className="relative z-10 order-1 mt-2 flex justify-center sm:order-none sm:-mt-8 lg:-mt-14">
              <div data-parallax="0.07" className="relative">
                {/* warm diffused glow behind the clock face */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute left-1/2 top-[48%] h-[78%] w-[78%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle_at_50%_45%,rgba(255,214,140,0.72)_0%,rgba(246,166,72,0.42)_28%,rgba(210,112,40,0.18)_52%,rgba(210,112,40,0)_74%)] blur-2xl"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute left-1/2 top-[48%] h-[115%] w-[115%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle_at_50%_50%,rgba(255,196,120,0.18)_0%,rgba(255,170,90,0.08)_38%,rgba(0,0,0,0)_72%)] blur-3xl"
                />
                {/* darken lower clock so the overlaid headline stays readable (mobile) */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-[-6%] bottom-[-3%] z-[1] h-[58%] bg-gradient-to-t from-black via-black/75 to-transparent sm:hidden"
                />
                <div className="product-in relative">
                  <ClockProduct
                    bare
                    className="w-[min(84vw,360px)] sm:w-[min(46vw,460px)]"
                  />
                </div>
              </div>
            </div>

            {/* mobile: price + one action, stacked left like the reference */}
            <div className="hero-rise hero-rise-d3 order-4 mt-8 sm:hidden">
              <p className="font-serif text-[36px] leading-none text-stone">
                ₹1,299
              </p>
              <p className="mt-2.5 text-[12.5px] text-white/50">
                30 cm across · silent quartz
              </p>
            </div>
          </div>

          {/* sits on top of the divider band below the hero (mobile) */}
          <a
            href="#details"
            className="absolute inset-x-6 bottom-0 z-20 flex min-h-12 translate-y-1/2 items-center justify-center rounded-full bg-white px-7 text-[15px] font-medium text-black shadow-[0_18px_40px_rgba(0,0,0,0.45)] transition-colors active:bg-sage sm:hidden"
          >
            See the details
          </a>
        </section>

        {/* pure-black separator so the next section never bleeds into the hero (mobile) */}
        <div aria-hidden="true" className="h-12 bg-black sm:hidden" />

        {/* Pinned-product story — Essentia 01–04: product stays, text scrolls */}
        <section id="story" className="relative overflow-clip px-6 pt-0 pb-16 sm:px-10 sm:py-36">

          <div className="relative z-10 mx-auto max-w-[1400px]">
            {/* mobile: lead with the object instead of a wall of copy */}
            <figure className="-mx-6 mb-10 sm:hidden" data-reveal>
              <img
                src="/clock-bedroom.jpg"
                alt="The Moon Clock glowing above a bed at night"
                loading="lazy"
                className="aspect-square w-full object-cover object-[center_22%]"
              />
            </figure>

            <h2
              className="blur-in max-w-5xl text-[30px] leading-[1.12] font-medium tracking-[-0.025em] text-ink sm:text-[56px] sm:leading-[1.08] sm:tracking-[-0.03em]"
              data-reveal
            >
              <span className="text-ink/45">
                A wall clock and a decor piece, in one object.
              </span>{" "}
              No ticking. No clutter. Just the moon, keeping time.
            </h2>

            <div className="mt-10 grid gap-10 sm:mt-16 lg:mt-24 lg:grid-cols-2 lg:gap-20">
              <div className="hidden justify-center lg:sticky lg:top-36 lg:flex lg:self-start">
                <div data-progress data-drift-y="170">
                  <ClockProduct
                    bare
                    className="w-[min(68vw,300px)] sm:w-[min(50vw,420px)]"
                  />
                </div>
              </div>

              <div>
                <article
                  className="flex flex-col justify-center py-2 sm:py-6 lg:min-h-[58vh]"
                  data-reveal
                >
                  <p className="text-[12px] font-medium tracking-[0.22em] text-muted uppercase max-sm:hidden">
                    How it works
                  </p>
                  <h3
                    className="blur-in mt-5 text-[26px] leading-[1.1] font-medium tracking-[-0.02em] text-ink sm:text-[48px] sm:leading-[1.02] sm:tracking-[-0.03em]"
                    data-reveal
                  >
                    The moon,
                    <br />
                    on schedule.
                  </h3>
                  <img
                    src="/clock-detail.jpg"
                    alt="Close-up of the crumpled moon-textured face and engraved numerals"
                    loading="lazy"
                    className="mt-6 aspect-[4/3] w-full rounded-[18px] object-cover object-[center_28%] sm:mt-8 sm:rounded-[24px]"
                  />
                  <p className="mt-4 max-w-xl text-[15.5px] leading-[1.7] text-muted sm:mt-6 sm:text-[17px] sm:leading-[1.85]">
                    The moon is the design — a quiet moonlit face that makes
                    the Moon Clock feel alive, not static. The hands move in
                    small steps, once a second, and make no sound doing it.
                  </p>
                  <p className="mt-3 max-w-xl text-[15.5px] leading-[1.7] text-muted sm:mt-4 sm:text-[16px] sm:leading-[1.85]">
                    Nothing loud, nothing disposable. Just a well-made object
                    that gives a room a point of interest.
                  </p>
                </article>

                {valuePoints.map((point, i) => (
                  <article
                    key={point.label}
                    className="flex flex-col justify-center border-t border-ink/10 py-8 sm:py-12 lg:min-h-[72vh]"
                    data-reveal
                  >
                    {point.media === "room" && (
                      <img
                        src="/living-room-night.jpg"
                        alt="A calm living room at night, lit by the Moon Clock"
                        loading="lazy"
                        className="mb-6 aspect-[4/3] w-full rounded-[18px] object-cover lg:hidden"
                      />
                    )}
                    {point.media === "making" && (
                      <img
                        src="/clock-making.jpg"
                        alt="Hands assembling the Moon Clock on a workbench"
                        loading="lazy"
                        className="mb-6 aspect-[4/3] w-full rounded-[18px] object-cover lg:hidden"
                      />
                    )}
                    {point.media === "product" && (
                      <div className="mb-6 flex aspect-[4/3] w-full items-center justify-center rounded-[18px] bg-sage/70 lg:hidden">
                        <ClockProduct bare className="w-[52%]" />
                      </div>
                    )}
                    <span className="w-fit rounded-md bg-sage px-2.5 py-1 text-[12px] font-medium text-ink max-sm:hidden">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3
                      className="blur-in text-[26px] leading-[1.1] font-medium tracking-[-0.02em] text-ink sm:mt-5 sm:text-[48px] sm:leading-[1.02] sm:tracking-[-0.03em]"
                      data-reveal
                    >
                      {point.label}
                    </h3>
                    <p className="mt-3 max-w-xl text-[15.5px] leading-[1.7] text-muted sm:mt-6 sm:text-[17px] sm:leading-[1.85]">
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
        <section id="details" className="px-6 py-16 sm:px-10 sm:py-32">
          <div className="mx-auto grid max-w-[1400px] gap-10 sm:gap-14 lg:grid-cols-2">
            <div
              className="relative min-h-[320px] overflow-hidden rounded-[24px] bg-line sm:min-h-[600px] sm:rounded-[28px]"
              data-reveal
            >
              <img
                src="/clock-day.jpg"
                alt="The Moon Clock on a plain wall in daylight"
                loading="lazy"
                data-parallax="-0.06"
                className="photo-warm absolute inset-x-0 top-[-10%] h-[120%] w-full object-cover"
              />
              <p className="absolute bottom-5 left-5 rounded-full bg-white/85 px-4 py-2 text-[13px] text-ink backdrop-blur-sm">
                Moonlit face, matte black bezel
              </p>
            </div>

            <div className="flex flex-col justify-center" data-reveal>
              <h2
                className="blur-in text-[30px] leading-[1.12] font-medium tracking-[-0.025em] text-ink sm:text-[56px] sm:leading-[1.02] sm:tracking-[-0.03em]"
                data-reveal
              >
                Simple, considered.
              </h2>
              <p className="mt-5 max-w-md text-[15.5px] leading-[1.7] text-muted sm:mt-7 sm:text-[16px] sm:leading-[1.9]">
                Most wall clocks are purely functional. Most wall decor is
                purely visual. The Moon Clock sits in between — it tells the
                time with a silent quartz movement and moon-inspired decor.
              </p>
              <p className="mt-3 max-w-md text-[15.5px] leading-[1.7] text-muted sm:mt-4 sm:text-[16px] sm:leading-[1.9]">
                The size is deliberate: large enough to read across a room,
                slim enough to sit cleanly on a wall. Every material is
                visible and chosen to age well.
              </p>
              <dl className="mt-7 sm:mt-10">
                {specs.map((spec) => (
                  <div
                    key={spec.label}
                    className="flex items-baseline justify-between gap-4 border-b border-ink/10 py-4 text-[15px] sm:py-5 sm:text-[16px]"
                  >
                    <dt className="font-medium text-ink">{spec.label}</dt>
                    <dd className="text-muted">{spec.value}</dd>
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
                className="blur-in max-w-3xl text-[28px] leading-[1.12] font-medium tracking-[-0.025em] text-white sm:text-[56px] sm:leading-[1.05] sm:tracking-[-0.03em]"
                data-reveal
              >
                Most decor does nothing.{" "}
                <span className="font-serif font-normal text-sage italic">
                  This one tells time.
                </span>
              </p>
              <p className="mt-4 max-w-xl text-[15px] leading-[1.7] text-white/80 sm:mt-5 sm:text-[16px] sm:leading-[1.8]">
                Moon-inspired design and a silent quartz movement, in one
                quiet object for calm rooms.
              </p>
            </div>
          </div>
        </section>

        {/* Value — versus + package steps */}
        <section id="value" className="px-6 py-16 sm:px-10 sm:py-32">
          <div className="mx-auto max-w-[1400px]">
            <div className="grid gap-8 sm:gap-10 lg:grid-cols-[0.42fr_0.58fr] lg:gap-16" data-reveal>
              <div>
                <p className="text-[12px] font-medium tracking-[0.22em] text-muted uppercase max-sm:hidden">
                  Value
                </p>
                <h2
                  className="blur-in text-[30px] leading-[1.12] font-medium tracking-[-0.025em] text-ink sm:mt-5 sm:text-[56px] sm:leading-[1.02] sm:tracking-[-0.03em]"
                  data-reveal
                >
                  Priced with
                  <br />
                  purpose.
                </h2>
              </div>
              <p className="max-w-2xl text-[15.5px] leading-[1.7] text-muted sm:text-[17px] sm:leading-[1.9] lg:pt-12">
                The Moon Clock is sold at <span className="text-ink">₹1,299</span> — a
                price that balances quality and affordability. It’s a
                sellable, eco-friendly home decor product that gives buyers
                function and beauty in one purchase, while supporting
                hands-on assembly work.
              </p>
            </div>

            <div className="mt-8 grid gap-4 sm:mt-14 sm:grid-cols-2" data-reveal>
              <div
                data-progress
                data-drift-x="70"
                data-drift-y="-28"
                className="rounded-[16px] border border-ink/10 bg-white/60 p-6 sm:rounded-[28px] sm:border-ink/5 sm:p-10"
              >
                <p className="text-[11px] font-medium tracking-[0.18em] text-muted uppercase sm:text-[12px]">
                  An ordinary wall clock
                </p>
                <ul className="mt-4 space-y-2.5 text-[14.5px] leading-[1.6] text-muted sm:mt-5 sm:space-y-3 sm:text-[15px] sm:leading-[1.7]">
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
                className="rounded-[16px] bg-ink p-6 text-white sm:rounded-[28px] sm:p-10"
              >
                <p className="text-[11px] font-medium tracking-[0.18em] text-sage uppercase sm:text-[12px]">
                  Moon Clock
                </p>
                <ul className="mt-4 space-y-2.5 text-[14.5px] leading-[1.6] text-white/85 sm:mt-5 sm:space-y-3 sm:text-[15px] sm:leading-[1.7]">
                  <li>Tells the time with silent quartz movement</li>
                  <li>Moon-inspired design</li>
                  <li>Works as decor and a timepiece</li>
                  <li>A conversation piece with practical use</li>
                </ul>
              </div>
            </div>

            {/* Essentia routine pattern: sticky heading left, cards stack right */}
            <div className="mt-14 grid gap-8 sm:mt-24 sm:gap-10 lg:grid-cols-[0.42fr_0.58fr] lg:gap-16">
              <div className="lg:sticky lg:top-32 lg:self-start" data-reveal>
                <p className="text-[12px] font-medium tracking-[0.22em] text-muted uppercase max-sm:hidden">
                  Planned package
                </p>
                <h2
                  className="blur-in text-[30px] leading-[1.12] font-medium tracking-[-0.025em] text-ink sm:mt-5 sm:text-[56px] sm:leading-[1.02] sm:tracking-[-0.03em]"
                  data-reveal
                >
                  In the package.
                </h2>
                <p className="mt-4 max-w-md text-[15.5px] leading-[1.7] text-muted sm:mt-5 sm:text-[16px] sm:leading-[1.85]">
                  Everything listed here is what the planned package includes
                  — one box, ready to hang.
                </p>
                <img
                  src="/clock-package.jpg"
                  alt="The Moon Clock with battery, wall mount kit and box"
                  loading="lazy"
                  className="mt-8 aspect-[4/3] w-full rounded-[18px] object-cover sm:rounded-[24px]"
                />
              </div>
              <div className="space-y-0 sm:space-y-4">
                {packageItems.map((item, i) => (
                  <article
                    key={item.title}
                    className="flex items-start justify-between gap-6 border-t border-ink/10 py-6 sm:rounded-[28px] sm:border-0 sm:bg-sage sm:p-9 sm:shadow-[0_18px_40px_rgba(26,26,24,0.12)]"
                    data-reveal
                  >
                    <div>
                      <span className="w-fit rounded-md bg-white/60 px-2.5 py-1 text-[12px] font-medium text-ink max-sm:hidden">
                        Step {String(i + 1).padStart(2, "0")}
                      </span>
                      <h3 className="text-[19px] leading-[1.2] font-medium tracking-[-0.015em] text-ink sm:mt-5 sm:text-[24px] sm:leading-[1.15] sm:tracking-[-0.02em]">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-[14.5px] leading-[1.6] text-muted sm:mt-2.5 sm:text-[15px] sm:leading-[1.7] sm:text-ink/70">
                        {item.text}
                      </p>
                    </div>
                    <span
                      aria-hidden="true"
                      className="hidden font-serif text-[52px] leading-none text-ink/15 sm:block"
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
        <section id="price" className="px-6 pb-16 sm:px-10 sm:pb-32">
          <div data-progress data-drift-y="-36" data-scale-to="1.015">
          <div
            className="mx-auto grid max-w-[1400px] items-end gap-8 rounded-[24px] bg-sage px-6 py-10 sm:gap-10 sm:rounded-[32px] sm:px-12 sm:py-20 lg:grid-cols-[1fr_auto]"
            data-reveal
          >
            <div>
              <p className="text-[12px] font-medium tracking-[0.22em] text-ink/60 uppercase max-sm:hidden">
                Planned price
              </p>
              <p
                data-progress
                data-drift-x="56"
                className="text-[56px] leading-none font-medium tracking-[-0.035em] text-ink sm:mt-4 sm:text-[96px] sm:tracking-[-0.04em]"
              >
                <CountUp value={1299} prefix="₹" />
              </p>
              <p className="mt-4 max-w-md text-[15px] leading-[1.7] text-ink/70 sm:mt-5 sm:text-[15px] sm:leading-[1.8]">
                Priced to cover materials and hand assembly while staying
                affordable.
              </p>
              <div className="mt-5 flex flex-wrap gap-x-5 gap-y-1 text-[13px] text-ink/75 sm:mt-7 sm:gap-2 sm:text-ink/80">
                <span className="sm:rounded-full sm:bg-white/50 sm:px-3.5 sm:py-1.5">
                  Cost to make · ₹950
                </span>
                <span className="sm:rounded-full sm:bg-white/50 sm:px-3.5 sm:py-1.5">
                  Margin · ≈ ₹350
                </span>
              </div>
              <p className="mt-5 text-[13px] text-ink/70 sm:mt-6 sm:text-ink/55">
                Concept product — planned price, not a live store.
              </p>
            </div>
            <a
              href="#faq"
              data-progress
              data-drift-x="-56"
              data-drift-y="16"
              className="w-full rounded-full bg-ink px-7 py-4 text-center text-[15px] font-medium text-stone transition-colors hover:bg-brass hover:text-white sm:w-fit sm:py-3.5"
            >
              Read the details ↓
            </a>
          </div>
          </div>

          {/* Essentia trust row, honest analogue */}
          <div
            className="mx-auto mt-7 flex max-w-[1400px] flex-col items-start gap-y-2 text-[13px] text-muted sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:justify-center sm:gap-x-8 sm:gap-y-3"
            data-reveal
          >
            {[
              "Hand-assembled",
              "Repairable parts",
              "Replaceable AA battery",
              "Silent quartz movement",
            ].map((item) => (
              <span key={item} className="flex items-center gap-1.5 sm:gap-2">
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
        <section id="faq" className="px-6 pb-16 sm:px-10 sm:pb-32">
          <div className="mx-auto grid max-w-[1400px] gap-8 sm:gap-12 lg:grid-cols-[0.42fr_0.58fr] lg:gap-16">
            <div data-reveal>
              <p className="text-[12px] font-medium tracking-[0.22em] text-muted uppercase max-sm:hidden">
                Questions
              </p>
              <h2
                className="blur-in text-[30px] leading-[1.12] font-medium tracking-[-0.025em] text-ink sm:mt-5 sm:text-[56px] sm:leading-[1.02] sm:tracking-[-0.03em]"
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
          <div className="relative flex h-[62vh] min-h-[400px] items-center justify-center overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?w=1800&q=80&auto=format&fit=crop&cs=srgb"
              alt="Starry night sky"
              loading="lazy"
              data-parallax="0.18"
              className="photo-duo absolute inset-x-0 top-[-15%] h-[130%] w-full object-cover"
            />
            <div className="absolute inset-0 bg-ink/40" />
            {/* fade the photo out at the bottom so the footer blend starts dark */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-black/80 to-transparent"
            />
            <div data-progress data-drift-y="64" className="relative px-6 text-center">
              <p className="text-[12px] font-medium tracking-[0.28em] text-sage uppercase">
                Moon Clock™
              </p>
              <h2
                className="blur-in mt-4 text-[32px] leading-[1.08] font-medium tracking-[-0.025em] text-white sm:mt-5 sm:text-[64px] sm:leading-[1.02] sm:tracking-[-0.03em]"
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
                className="mt-7 inline-flex min-h-11 items-center rounded-full bg-sage px-7 py-3.5 text-[15px] font-medium text-ink transition-colors hover:bg-brass hover:text-white sm:mt-8"
              >
                See the price ↑
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="relative overflow-hidden bg-black px-6 text-stone sm:px-10">
        {/* grain texture, matches the hero */}
        <div
          aria-hidden="true"
          className="hero-grain pointer-events-none absolute inset-0 opacity-[0.3] mix-blend-overlay"
        />
        <div className="relative mx-auto max-w-[1400px] pt-14 sm:pt-20">
          {/* top corners: tiny brand left, links right (footer.design pattern) */}
          <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
            <p className="text-[13px] font-medium tracking-[0.32em] text-stone uppercase">
              Moon Clock<span className="align-super text-[8px]">™</span>
            </p>
            <nav
              className="flex flex-wrap gap-x-6 gap-y-2.5 text-[13px] text-white/60 sm:flex-row sm:items-center"
              aria-label="Footer"
            >
              <a className="transition-colors hover:text-white" href="#story">Product</a>
              <a className="transition-colors hover:text-white" href="#details">Details</a>
              <a className="transition-colors hover:text-white" href="#value">Value</a>
              <a className="transition-colors hover:text-white" href="#faq">FAQ</a>
              <a
                href="/team"
                className="underline transition-colors hover:text-white"
              >
                By the team →
              </a>
            </nav>
          </div>

          {/* the statement */}
          <p className="mt-10 text-[36px] leading-[1.04] font-medium tracking-[-0.025em] text-stone sm:mt-14 sm:text-[64px]">
            The{" "}
            <em className="font-serif font-normal text-sage italic">moon</em>,
            <br />
            keeping time.
          </p>
          <p className="mt-5 max-w-sm text-[15px] leading-[1.65] text-white/55">
            A moon clock for calm interiors — silent quartz, 30&nbsp;cm,
            hand-assembled.
          </p>
          <a
            href="#details"
            className="mt-8 inline-flex min-h-12 items-center rounded-full bg-white px-7 text-[15px] font-medium text-black transition-colors hover:bg-sage"
          >
            See the details ↓
          </a>

          <div className="mt-16 flex flex-col items-center gap-2 border-t border-white/10 pt-6 text-center text-[12px] text-white/45 sm:flex-row sm:justify-between sm:text-left">
            <p>Economics project product concept</p>
            <p>Silent quartz · 30 cm · Hand-assembled (planned)</p>
          </div>
        </div>

        {/* giant solid wordmark cropped off the bottom edge (Baseten pattern) */}
        <div aria-hidden="true" className="relative mt-6 pb-5 select-none sm:mt-8">
          <p className="text-center text-[16vw] leading-[0.95] font-bold tracking-[-0.05em] whitespace-nowrap text-stone sm:text-[18vw]">
            moonlight
          </p>
        </div>
      </footer>
    </div>
  );
}
