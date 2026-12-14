import type { Metadata } from "next";
import { DM_Sans, Instrument_Serif, Inter } from "next/font/google";
import "./globals.css";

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
    <html lang="en" className={`${dmSans.variable} ${inter.variable} ${instrumentSerif.variable} h-full`}>
      <body className="min-h-full bg-stone text-ink antialiased">{children}</body>
    </html>
  );
}
