import type { Metadata, Viewport } from "next";
import { Alata, Instrument_Sans, Red_Hat_Mono } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Loader } from "@/components/layout/Loader";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { company } from "@/data/company";

const alata = Alata({ weight: "400", subsets: ["latin"], display: "swap", variable: "--font-alata" });
const instrument = Instrument_Sans({ subsets: ["latin"], display: "swap", variable: "--font-instrument" });
const redHatMono = Red_Hat_Mono({ subsets: ["latin"], display: "swap", variable: "--font-redhat-mono" });

const title = "AAM POWER — Motorcycle Spare Parts | Brake Shoes, Air Filters & Levers";
const description =
  "AAM POWER® makes motorcycle spare parts in Multan, Pakistan — brake shoes, air filters, clutch & brake levers, control cables, LED flasher relays and wheel spokes built for a precise fit and a long working life.";

export const metadata: Metadata = {
  metadataBase: new URL(company.url),
  title: { default: title, template: `%s | ${company.name}` },
  description,
  applicationName: company.name,
  keywords: [
    "AAM POWER",
    "motorcycle spare parts",
    "brake shoe",
    "motorcycle air filter",
    "clutch lever",
    "brake lever",
    "control cables",
    "LED flasher relay",
    "wheel spokes and nipples",
    "Multan",
    "Pakistan",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: company.name,
    title,
    description,
    locale: "en_PK",
  },
  twitter: { card: "summary_large_image", title, description },
  robots: { index: true, follow: true },
  formatDetection: { telephone: false, address: false, email: false },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  width: "device-width",
  initialScale: 1,
};

/**
 * Runs before first paint:
 *  - `motion`      enables pre-reveal states (skipped for reduced-motion users)
 *  - `loader-skip` skips the loader on repeat visits within the session
 *  - failsafe      reveals everything if the animation system never boots
 */
const bootScript = `(function(){var d=document.documentElement;d.classList.add('js');try{if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches)d.classList.add('motion');if(sessionStorage.getItem('aam-loaded'))d.classList.add('loader-skip')}catch(e){}setTimeout(function(){if(!d.classList.contains('motion-ready'))d.classList.add('motion-off')},3500)})();`;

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
        <script id="motion-boot" dangerouslySetInnerHTML={{ __html: bootScript }} />
      </head>
      <body>
        <a
          href="#main"
          className="sr-only z-[200] rounded-sm bg-navy-900 px-4 py-3 font-semibold text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Skip to content
        </a>
        <Loader />
        <Header />
        <main id="main" data-inert-when-menu>
          {children}
        </main>
        <Footer />
        <MotionProvider />
      </body>
    </html>
  );
}
