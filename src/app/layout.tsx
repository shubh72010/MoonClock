import type { Metadata } from "next";
import { DM_Sans, Instrument_Serif } from "next/font/google";
import "./globals.css";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "Lunaris — Moon Phase Clock",
  description:
    "A moon phase lamp-and-clock designed as home decor. Lunaris tracks the moon's phases with silent quartz movement and honest materials.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${dmSans.variable} ${instrumentSerif.variable} h-full`}>
      <body className="min-h-full bg-stone text-ink antialiased">{children}</body>
    </html>
  );
}
