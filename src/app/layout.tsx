import type { Metadata } from "next";
import { DM_Sans, Instrument_Serif, Inter } from "next/font/google";
import "./globals.css";

// Classic (ES5) inline script, runs before hydration in every browser that
// can parse plain script at all — even when the Next/React bundle cannot.
// Marks <html class="js"> so CSS may hide pre-reveal elements without
// stranding content forever on browsers too old for the app bundle; if
// React never boots (no .react-on marker from reveal.tsx) within 3.5s,
// force-visible reveals everything and finishes the hero in place.
const LEGACY_FALLBACK = `(function(){var h=document.documentElement;h.classList.add('js');setTimeout(function(){if(h.classList.contains('react-on'))return;h.classList.add('force-visible');var hero=document.querySelector('.mc-hero');if(hero)hero.classList.add('is-done');var c=document.querySelector('[data-countup]');if(c){var n=Number(c.getAttribute('data-countup'))||0,p=c.getAttribute('data-prefix')||'',s=c.getAttribute('data-suffix')||'';c.textContent=p+n.toLocaleString('en-IN')+s;}},3500);})();`;

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://themoonclock.vercel.app"),
  title: "Moon Clock — Moon-Inspired Clock",
  description:
    "A moon-inspired lamp-and-clock designed as home decor. Moon Clock pairs silent quartz movement with honest materials.",
  openGraph: {
    title: "Moon Clock — Moon-Inspired Clock",
    description:
      "A moon-inspired lamp-and-clock designed as home decor. Moon Clock pairs silent quartz movement with honest materials.",
    url: "https://themoonclock.vercel.app",
    siteName: "Moon Clock",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Moon Clock — Moon-Inspired Clock",
    description:
      "A moon-inspired lamp-and-clock designed as home decor. Moon Clock pairs silent quartz movement with honest materials.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" suppressHydrationWarning className={`${dmSans.variable} ${inter.variable} ${instrumentSerif.variable} h-full`}>
      <body className="min-h-full bg-stone text-ink antialiased">
        {/* Raw inline script (not next/script): emitted in the SSR HTML
            stream, so it runs during parsing even if the app bundle
            cannot run in an old browser. See preventing-flash guide. */}
        <script dangerouslySetInnerHTML={{ __html: LEGACY_FALLBACK }} />
        {children}
      </body>
    </html>
  );
}
