import type { Metadata, Viewport } from "next";
import {
  Arimo,
  Instrument_Sans,
  Instrument_Serif,
  Ma_Shan_Zheng,
} from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";
import MobileTopNav from "./components/MobileTopNav";
import Nav from "./components/Nav";
import Footer from "./components/Footer";

const instrumentSans = Instrument_Sans({
  variable: "--font-instrument-sans",
  subsets: ["latin"],
});

/* Metric-compatible stand-in for Helvetica on devices that don't ship it
   (Windows, Android). See --font-helvetica in globals.css. */
const arimo = Arimo({
  variable: "--font-arimo",
  subsets: ["latin"],
  style: ["normal", "italic"],
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
});

const maShanZheng = Ma_Shan_Zheng({
  variable: "--font-ma-shan-zheng",
  subsets: ["latin"],
  weight: "400",
});

export const metadata: Metadata = {
  title: "Katherine Zhang",
  description: "Portfolio of Katherine Zhang — designer, 2026.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${arimo.variable} ${instrumentSans.variable} ${instrumentSerif.variable} ${maShanZheng.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col overflow-x-hidden">
        {/* Fixed height, so a page can run its own background behind the
            nav with .tuck-under-header. */}
        <header className="relative z-50 mx-auto h-[var(--spacing-header)] w-full max-w-frame px-16 pt-[39px] max-md:px-6 max-md:pt-[34px]">
          <Nav />
          <MobileTopNav />
        </header>
        <main className="flex-1 w-full">{children}</main>
        <Footer />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
