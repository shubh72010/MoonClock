"use client";

import Link from "next/link";
import { useState } from "react";

// Canonical project numbers (identical in slides, script and site):
// price ₹3,499 · variable cost ₹1,500/clock · profit ₹1,999/clock.
// TFC (one-time tools/setup) has no fixed project value — the slider
// defaults to an illustrative ₹1,000 and moves live during the demo.
const PRICE = 3499;
const AVC = 1500;
const PROFIT = PRICE - AVC; // 1999
const QMAX = 50;

const rs = (n: number) => `₹${Math.round(n).toLocaleString("en-IN")}`;

const INK = "#1a1a18";
const BRASS = "#8c7a5b";
const MUTED = "#5f5f5a";
const GREEN = "#5f7a52";
const RED = "#a34a3a";
const LINE = "#d9d7d2";

type Pt = [number, number];

function Lines({
  series,
  vmax,
  qmin = 0,
  markerQ,
  markerIdx = 0,
}: {
  series: { pts: Pt[]; color: string; dash?: boolean; width?: number }[];
  vmax: number;
  qmin?: number;
  markerQ?: number;
  markerIdx?: number;
}) {
  const W = 680;
  const H = 380;
  const L = 78;
  const R = 24;
  const T = 26;
  const B = 46;
  const x = (q: number) => L + ((q - qmin) / (QMAX - qmin)) * (W - L - R);
  const y = (v: number) => T + (1 - v / vmax) * (H - T - B);
  const grid = [0, 0.25, 0.5, 0.75, 1];
  const marker = markerQ === undefined ? undefined : series[markerIdx].pts.reduce<Pt | undefined>(
    (best, p) =>
      best === undefined || Math.abs(p[0] - markerQ) < Math.abs(best[0] - markerQ) ? p : best,
    undefined,
  );
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="block h-auto w-full" role="img">
      {grid.map((f) => (
        <g key={f}>
          <line x1={L} x2={W - R} y1={y(vmax * f)} y2={y(vmax * f)} stroke={LINE} strokeWidth="1" />
          <text x={L - 10} y={y(vmax * f) + 4} textAnchor="end" fontSize="12" fill={MUTED}>
            {rs(vmax * f)}
          </text>
        </g>
      ))}
      {[0, 10, 20, 30, 40, 50]
        .filter((q) => q >= qmin)
        .map((q) => (
          <text key={q} x={x(q)} y={H - 22} textAnchor="middle" fontSize="12" fill={MUTED}>
            {q}
          </text>
        ))}
      <text x={W - R} y={H - 4} textAnchor="end" fontSize="12" fill={MUTED}>
        clocks →
      </text>
      <text x={16} y={T - 8} fontSize="12" fill={MUTED}>
        ₹
      </text>
      {series.map((s, i) => (
        <polyline
          key={i}
          fill="none"
          stroke={s.color}
          strokeWidth={s.width ?? 3}
          strokeDasharray={s.dash ? "7 6" : undefined}
          strokeLinejoin="round"
          points={s.pts.map(([q, v]) => `${x(q)},${y(v)}`).join(" ")}
        />
      ))}
      {marker && qmin <= markerQ! && (
        <g>
          <line x1={x(marker[0])} x2={x(marker[0])} y1={y(marker[1])} y2={H - B} stroke={MUTED} strokeDasharray="3 4" />
          <circle cx={x(marker[0])} cy={y(marker[1])} r="6" fill={INK} stroke="#faf7f0" strokeWidth="2" />
          <text x={x(marker[0])} y={y(marker[1]) - 12} textAnchor="middle" fontSize="13" fontWeight="600" fill={INK}>
            {rs(marker[1])}
          </text>
        </g>
      )}
    </svg>
  );
}

function Legend({ items }: { items: { label: string; color: string; dash?: boolean }[] }) {
  return (
    <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5 text-[13px] text-muted">
      {items.map((it) => (
        <span key={it.label} className="inline-flex items-center gap-2">
          <span
            className="inline-block h-0 w-7 border-t-[3px]"
            style={{ borderColor: it.color, borderTopStyle: it.dash ? "dashed" : "solid" }}
          />
          {it.label}
        </span>
      ))}
    </div>
  );
}

function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="rounded-2xl border border-line bg-white/60 p-5 sm:p-7">
      <h2 className="font-serif text-[24px] leading-tight tracking-[-0.02em] text-ink sm:text-[28px]">{title}</h2>
      <div className="mt-4">{children}</div>
    </section>
  );
}

export default function Economics() {
  const [q, setQ] = useState(10);
  const [tfc, setTfc] = useState(1000);

  const tvc = AVC * q;
  const tc = tfc + tvc;
  const tr = PRICE * q;
  const profit = tr - tc;
  const atc = tc / q;
  const breakEven = tfc === 0 ? 0 : Math.ceil(tfc / PROFIT);

  const qs = Array.from({ length: QMAX + 1 }, (_, i) => i);
  const qs1 = Array.from({ length: QMAX }, (_, i) => i + 1);
  const roundUp = (v: number, step: number) => Math.ceil(v / step) * step;

  const tcVmax = roundUp(tfc + AVC * QMAX, 10000);
  const trVmax = roundUp(Math.max(PRICE * QMAX, tfc + AVC * QMAX), 10000);
  const unitVmax = roundUp(Math.max(PRICE + 100, AVC + tfc), 500);
  const qStar = tfc / PROFIT;

  const barQs = [1, 2, 5, 10, 20, 50];
  const barVals = barQs.map((n) => PROFIT * n - tfc);
  const barVmax = roundUp(Math.max(...barVals.map(Math.abs), 1000), 5000);
  const BW = 680;
  const BH = 380;
  const BL = 78;
  const BRr = 24;
  const BT = 26;
  const BB = 46;
  const bx = (i: number) => BL + ((i + 0.5) / barQs.length) * (BW - BL - BRr);
  const by = (v: number) => BT + (1 - (v + barVmax) / (2 * barVmax)) * (BH - BT - BB);

  const C = 2 * Math.PI * 80;
  const costShare = AVC / PRICE;
  const stat = (label: string, value: string, sub?: string) => (
    <div className="border-t border-line pt-3">
      <p className="text-[11px] tracking-[0.18em] text-muted uppercase">{label}</p>
      <p className="mt-1 font-serif text-[26px] leading-none text-ink">{value}</p>
      {sub && <p className="mt-1.5 text-[12px] text-muted">{sub}</p>}
    </div>
  );

  return (
    <main className="min-h-full">
      <section className="px-6 py-16 sm:px-10 sm:py-24">
        <div className="mx-auto max-w-[1400px]">
          <Link href="/" className="inline-flex items-center gap-2 text-[13px] tracking-[0.04em] text-muted transition-colors hover:text-ink">
            ← Back
          </Link>
          <p className="mt-10 text-[12px] tracking-[0.22em] text-muted uppercase">TC · TVC · TR · Profit</p>
          <h1 className="mt-6 font-serif text-[42px] leading-[1.0] tracking-[-0.03em] text-ink sm:text-[58px]">
            The economics.
          </h1>
          <p className="mt-6 max-w-3xl text-[16px] leading-[1.9] text-muted">
            Every clock: variable cost ₹1,500, price ₹3,499, profit ₹1,999. Drag the sliders —
            the graphs, table and break-even move live.
          </p>

          {/* headline numbers */}
          <div className="mt-10 grid grid-cols-2 gap-x-8 gap-y-6 sm:grid-cols-3 lg:grid-cols-6">
            {stat("Selling price", rs(PRICE), "per clock")}
            {stat("Variable cost", rs(AVC), "per clock = TVC ÷ Q")}
            {stat("Profit / clock", rs(PROFIT), "57.13% margin · 133.27% markup")}
            {stat("Break-even", tfc === 0 ? "1st clock" : `${breakEven} clocks`, "covers one-time TFC")}
            {stat("Total revenue", rs(tr), `at ${q} clocks`)}
            <div className="border-t border-line pt-3">
              <p className="text-[11px] tracking-[0.18em] text-muted uppercase">Net profit</p>
              <p className={`mt-1 font-serif text-[26px] leading-none ${profit < 0 ? "text-[#a34a3a]" : "text-ink"}`}>{rs(profit)}</p>
              <p className="mt-1.5 text-[12px] text-muted">at {q} clocks, after TFC</p>
            </div>
          </div>

          {/* sliders */}
          <div className="mt-12 grid gap-8 rounded-2xl border border-line bg-white/60 p-5 sm:grid-cols-2 sm:p-7">
            <div>
              <label htmlFor="econ-q" className="flex items-baseline justify-between text-[14px] text-ink">
                <span>Clocks made &amp; sold (Q)</span>
                <span className="font-serif text-[22px]">{q}</span>
              </label>
              <input
                id="econ-q"
                type="range"
                min={1}
                max={QMAX}
                value={q}
                onChange={(e) => setQ(Number(e.target.value))}
                className="mt-3 w-full accent-[#8c7a5b]"
              />
              <p className="mt-2 text-[13px] text-muted">
                TVC {rs(tvc)} · TC {rs(tc)} · TR {rs(tr)} · ATC {rs(atc)}/clock
              </p>
            </div>
            <div>
              <label htmlFor="econ-tfc" className="flex items-baseline justify-between text-[14px] text-ink">
                <span>One-time fixed cost — tools &amp; setup (TFC)</span>
                <span className="font-serif text-[22px]">{rs(tfc)}</span>
              </label>
              <input
                id="econ-tfc"
                type="range"
                min={0}
                max={5000}
                step={100}
                value={tfc}
                onChange={(e) => setTfc(Number(e.target.value))}
                className="mt-3 w-full accent-[#8c7a5b]"
              />
              <p className="mt-2 text-[13px] text-muted">
                Illustrative — slide it live. Our measured per-clock numbers never change. TC = TFC + TVC.
              </p>
            </div>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <Card title="Cost curves — TFC, TVC, TC">
              <Lines
                vmax={tcVmax}
                markerQ={q}
                series={[
                  { pts: qs.map((n): Pt => [n, tfc]), color: MUTED, dash: true },
                  { pts: qs.map((n): Pt => [n, AVC * n]), color: BRASS },
                  { pts: qs.map((n): Pt => [n, tfc + AVC * n]), color: INK, width: 3.5 },
                ]}
              />
              <Legend
                items={[
                  { label: "TC = TFC + TVC", color: INK },
                  { label: "TVC = ₹1,500 × Q", color: BRASS },
                  { label: `TFC = ${rs(tfc)} (one-time)`, color: MUTED, dash: true },
                ]}
              />
              <p className="mt-3 text-[14px] leading-[1.8] text-muted">
                TFC never changes with quantity. TVC rises ₹1,500 with every clock. TC runs exactly
                parallel above TVC — the gap between them is always the fixed cost.
              </p>
              <p className="mt-2 text-[14px] leading-[1.8] text-muted">
                “Fixed cost stays the same, variable
                cost rises ₹1,500 every clock — so total cost rises in parallel. TC = TFC + TVC.”
              </p>
            </Card>

            <Card title="Revenue vs cost — where profit begins">
              <Lines
                vmax={trVmax}
                markerQ={qStar <= QMAX ? qStar : undefined}
                series={[
                  { pts: qs.map((n): Pt => [n, PRICE * n]), color: GREEN, width: 3.5 },
                  { pts: qs.map((n): Pt => [n, tfc + AVC * n]), color: INK },
                ]}
              />
              <Legend
                items={[
                  { label: "TR = ₹3,499 × Q", color: GREEN },
                  { label: "TC = TFC + ₹1,500 × Q", color: INK },
                ]}
              />
              <p className="mt-3 text-[14px] leading-[1.8] text-muted">
                {tfc === 0
                  ? "With no fixed cost, revenue is above cost from the very first clock — every clock adds ₹1,999."
                  : `Revenue crosses total cost at break-even: ${rs(tfc)} ÷ ₹1,999 ≈ ${breakEven} clocks. Beyond that point, the vertical gap between TR and TC is net profit.`}
              </p>
              <p className="mt-2 text-[14px] leading-[1.8] text-muted">
                “Profit begins where revenue passes
                total cost. After break-even, every extra clock adds the full ₹1,999.”
              </p>
            </Card>

            <Card title="Per-clock costs — ATC falls as fixed cost spreads">
              <Lines
                vmax={unitVmax}
                qmin={1}
                markerQ={q}
                series={[
                  { pts: qs1.map((n): Pt => [n, AVC + tfc / n]), color: INK, width: 3.5 },
                  { pts: qs1.map((n): Pt => [n, AVC]), color: BRASS, dash: true },
                  { pts: qs1.map((): Pt => [qs1[qs1.length - 1], PRICE]), color: GREEN },
                ]}
              />
              <Legend
                items={[
                  { label: "ATC = TC ÷ Q", color: INK },
                  { label: `AVC = ₹1,500 flat`, color: BRASS, dash: true },
                  { label: "Price = ₹3,499 flat", color: GREEN },
                ]}
              />
              <p className="mt-3 text-[14px] leading-[1.8] text-muted">
                At {q} clocks, average cost is {rs(atc)} per clock. As Q grows, the one-time {rs(tfc)}{" "}
                spreads thinner, so ATC slides down toward ₹1,500 — never below it.
              </p>
              <p className="mt-2 text-[14px] leading-[1.8] text-muted">
                “Average cost falls because fixed
                cost spreads over more clocks — but it can never fall below the ₹1,500 variable cost.”
              </p>
            </Card>

            <Card title={`Net profit by quantity (after ${rs(tfc)} TFC)`}>
              <svg viewBox={`0 0 ${BW} ${BH}`} className="block h-auto w-full" role="img">
                {[0.25, 0.5, 0.75, 1].map((f) => (
                  <g key={f}>
                    <line x1={BL} x2={BW - BRr} y1={by(barVmax * f)} y2={by(barVmax * f)} stroke={LINE} />
                    <line x1={BL} x2={BW - BRr} y1={by(-barVmax * f)} y2={by(-barVmax * f)} stroke={LINE} />
                  </g>
                ))}
                <line x1={BL} x2={BW - BRr} y1={by(0)} y2={by(0)} stroke={MUTED} strokeWidth="1.5" />
                {barQs.map((n, i) => (
                  <g key={n}>
                    <rect
                      x={bx(i) - 26}
                      y={Math.min(by(0), by(barVals[i]))}
                      width="52"
                      height={Math.max(Math.abs(by(barVals[i]) - by(0)), 2)}
                      rx="4"
                      fill={barVals[i] < 0 ? RED : GREEN}
                    />
                    <text
                      x={bx(i)}
                      y={barVals[i] < 0 ? by(barVals[i]) + 18 : by(barVals[i]) - 8}
                      textAnchor="middle"
                      fontSize="12"
                      fontWeight="600"
                      fill={INK}
                    >
                      {rs(barVals[i])}
                    </text>
                    <text x={bx(i)} y={BH - 22} textAnchor="middle" fontSize="12" fill={MUTED}>
                      {n}
                    </text>
                  </g>
                ))}
                <text x={BW - BRr} y={BH - 4} textAnchor="end" fontSize="12" fill={MUTED}>
                  clocks →
                </text>
              </svg>
              <p className="mt-3 text-[14px] leading-[1.8] text-muted">
                Gross gain is always ₹1,999 a clock (1 → ₹1,999 · 2 → ₹3,998 · 5 → ₹9,995 · 10 → ₹19,990 ·
                50 → ₹99,950). Net profit above subtracts the one-time fixed cost.
              </p>
              <p className="mt-2 text-[14px] leading-[1.8] text-muted">
                “Each clock adds ₹1,999 — double the
                clocks, double the profit. Fixed cost is recovered just once, at break-even.”
              </p>
            </Card>
          </div>

          <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_1.4fr]">
            <Card title="Where the ₹3,499 goes">
              <div className="flex items-center gap-6">
                <svg viewBox="0 0 200 200" className="h-44 w-44 flex-none" role="img" aria-label="Price split: cost 1500 rupees, profit 1999 rupees">
                  <circle cx="100" cy="100" r="80" fill="none" stroke={GREEN} strokeWidth="26" />
                  <circle
                    cx="100"
                    cy="100"
                    r="80"
                    fill="none"
                    stroke={BRASS}
                    strokeWidth="26"
                    strokeDasharray={`${costShare * C} ${C - costShare * C}`}
                    transform="rotate(-90 100 100)"
                  />
                  <text x="100" y="96" textAnchor="middle" fontSize="21" fontWeight="600" fill={INK}>
                    ₹3,499
                  </text>
                  <text x="100" y="118" textAnchor="middle" fontSize="12" fill={MUTED}>
                    per clock
                  </text>
                </svg>
                <div className="text-[14px] leading-[1.9] text-muted">
                  <p>
                    <span className="font-semibold text-ink">Cost ₹1,500 — 42.9%.</span> Materials, quartz
                    movement, paint, putti, finishing labour.
                  </p>
                  <p className="mt-2">
                    <span className="font-semibold text-ink">Profit ₹1,999 — 57.1%.</span> Margin on price;
                    133.3% markup on cost.
                  </p>
                </div>
              </div>
            </Card>

            <Card title="The table, live">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[520px] text-left text-[14px]">
                  <thead>
                    <tr className="border-b border-line text-muted">
                      <th className="py-2 pr-4 font-medium">Clocks (Q)</th>
                      <th className="py-2 pr-4 font-medium">TVC</th>
                      <th className="py-2 pr-4 font-medium">TC</th>
                      <th className="py-2 pr-4 font-medium">TR</th>
                      <th className="py-2 font-medium">Net profit</th>
                    </tr>
                  </thead>
                  <tbody>
                    {barQs.map((n) => (
                      <tr key={n} className={`border-b border-line/60 ${n === q ? "bg-sage/40 font-semibold text-ink" : "text-muted"}`}>
                        <td className="py-2.5 pr-4">{n}</td>
                        <td className="py-2.5 pr-4">{rs(AVC * n)}</td>
                        <td className="py-2.5 pr-4">{rs(tfc + AVC * n)}</td>
                        <td className="py-2.5 pr-4">{rs(PRICE * n)}</td>
                        <td className="py-2.5">{rs(PROFIT * n - tfc)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-3 text-[13px] text-muted">
                Formulas: TVC = 1500 × Q · TC = TFC + TVC · TR = 3,499 × Q · Profit = TR − TC. Starting
                capital pooled: ₹780 (7 × ₹100 + ₹80 materials).
              </p>
            </Card>
          </div>
        </div>
      </section>
    </main>
  );
}
