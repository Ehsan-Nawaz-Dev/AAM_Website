import type { Metadata, Viewport } from "next";
import { Alata, Instrument_Sans, Red_Hat_Mono } from "next/font/google";
import "./globals.css";
import { BrandWatermark } from "@/components/layout/BrandWatermark";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { RevealObserver } from "@/components/motion/RevealObserver";
import { company } from "@/data/company";

const alata = Alata({ weight: "400", subsets: ["latin"], display: "swap", variable: "--font-alata" });
const instrument = Instrument_Sans({ subsets: ["latin"], display: "swap", variable: "--font-instrument" });
const redHatMono = Red_Hat_Mono({ subsets: ["latin"], display: "swap", variable: "--font-redhat-mono" });

const title = "AAM Power — Genuine Motorcycle Spare Parts";
const description =
  "AAM Power genuine motorcycle spare parts — brake shoes, air filters, control cables, LED flasher relays, clutch & brake levers, wheel spokes and more. Multan, Pakistan.";

export const metadata: Metadata = {
  metadataBase: new URL(company.url),
  title: { default: title, template: `%s | AAM Power` },
  description,
  applicationName: "AAM Power",
  keywords: [
    "AAM Power",
    "motorcycle spare parts",
    "brake shoe",
    "motorcycle air filter",
    "control cables",
    "LED flasher relay",
    "clutch lever",
    "brake lever",
    "wheel spokes",
    "spark plug",
    "Multan",
    "Pakistan",
  ],
  alternates: { canonical: "/" },
  openGraph: { type: "website", url: "/", siteName: "AAM Power", title, description, locale: "en_PK" },
  twitter: { card: "summary_large_image", title, description },
  // NEXT_PUBLIC_SITE_NOINDEX=1 keeps a test copy of the site out of search engines.
  robots: process.env.NEXT_PUBLIC_SITE_NOINDEX === "1" ? { index: false, follow: false } : { index: true, follow: true },
  formatDetection: { telephone: false, address: false, email: false },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  width: "device-width",
  initialScale: 1,
};

/**
 * Runs before first paint: enables the scroll-reveal and hero-intro hidden
 * states only when motion is allowed, and reveals everything if the observer
 * or the hero animation never starts.
 */
const bootScript = `(function(){var d=document.documentElement;try{if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches)d.classList.add('reveal')}catch(e){}setTimeout(function(){if(!d.classList.contains('reveal-ready'))d.classList.add('reveal-off');if(!d.classList.contains('hero-ready')&&document.querySelector('[data-hero]'))d.classList.add('hero-off')},3000)})();`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      dir="ltr"
      data-scroll-behavior="smooth"
      className={`${alata.variable} ${instrument.variable} ${redHatMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script id="reveal-boot" dangerouslySetInnerHTML={{ __html: bootScript }} />
      </head>
      <body className="isolate flex min-h-screen flex-col bg-light-surface font-body text-light-on-surface">
        <BrandWatermark />
        <a
          href="#main"
          className="sr-only z-50 rounded bg-light-primary px-gutter-md py-gutter-sm font-label text-label-lg text-light-on-primary focus:not-sr-only focus:fixed focus:left-gutter-md focus:top-gutter-md"
        >
          Skip to content
        </a>
        <Header />
        <main id="main" className="flex flex-1 flex-col">
          {children}
        </main>
        <Footer />
        <RevealObserver />
      </body>
    </html>
  );
}
