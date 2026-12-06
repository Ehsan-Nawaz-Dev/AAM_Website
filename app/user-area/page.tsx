import type { Metadata } from "next";
import Link from "next/link";
import { buttonOutline } from "@/components/ui/button-styles";
import { Icon, type IconName } from "@/components/ui/Icon";
import { Peaks } from "@/components/ui/Peaks";
import { whatsappLink } from "@/data/company";

export const metadata: Metadata = {
  title: "User Area",
  description: "Orders and spare-part inquiries for AAM POWER customers.",
  alternates: { canonical: "/user-area" },
  robots: { index: false, follow: true },
};

const help: { icon: IconName; text: string }[] = [
  { icon: "inventory", text: "Check spare-part availability" },
  { icon: "camera", text: "Send photos to identify a part" },
  { icon: "description", text: "Ask for product details" },
];

/**
 * User Area (design: power_website_redesign/aam_power_user_area). The site
 * has no account system yet, so instead of the design's sign-in form this
 * page says so and points to WhatsApp, the company's verified channel.
 */
export default function UserAreaPage() {
  return (
    <div className="page-container flex flex-1 items-center justify-center py-section">
      <div className="grid w-full max-w-4xl grid-cols-1 items-stretch gap-gutter-xl lg:grid-cols-12">
        {/* Info Panel */}
        <section className="relative isolate flex flex-col justify-between gap-gutter-lg overflow-hidden rounded-lg bg-light-primary p-gutter-xl text-light-on-primary lg:col-span-5" data-reveal>
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
            <div className="glow tone-azure -right-32 -top-32 size-96 animate-drift opacity-40" />
            <div className="glow tone-gold -bottom-40 -left-24 size-80 animate-drift-slow opacity-30" />
            <div className="glow tone-crimson bottom-10 right-0 size-56 opacity-25" />
            <Peaks className="absolute -bottom-6 -right-10 w-[120%] text-white/[0.07]" strokeWidth={1.6} />
          </div>
          <div className="flex flex-col gap-gutter-md">
            <span className="inline-flex self-start rounded-full bg-light-secondary px-gutter-sm py-gutter-xs font-label text-label-sm uppercase text-light-on-secondary">
              User Area
            </span>
            <h1 className="text-balance font-display text-headline-lg-mobile md:text-headline-lg">Orders &amp; Part Inquiries</h1>
            <p className="text-pretty font-body text-body-md opacity-90">
              Online accounts are not open yet. Until then, our team handles orders and part questions directly on WhatsApp.
            </p>
          </div>
          <ul className="flex flex-col gap-gutter-md">
            {help.map((h) => (
              <li key={h.text} className="flex items-start gap-gutter-sm">
                <span className="inline-flex size-8 shrink-0 items-center justify-center rounded bg-white/10 text-[18px] text-gold-300">
                  <Icon name={h.icon} />
                </span>
                <span className="pt-1 font-body text-body-md opacity-90">{h.text}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Sign-in status card */}
        <section
          aria-labelledby="signin-title"
          className="relative flex flex-col justify-center gap-gutter-lg overflow-hidden rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-gutter-lg shadow-sm sm:p-gutter-xl lg:col-span-7"
          data-reveal
        >
          <span aria-hidden="true" className="brand-stripe absolute inset-x-0 top-0 h-1" />
          <div className="flex items-start gap-gutter-md">
            <span className="inline-flex size-11 shrink-0 items-center justify-center rounded bg-light-surface-container text-[22px] text-light-primary">
              <Icon name="lock" />
            </span>
            <div>
              <h2 id="signin-title" className="font-headline text-headline-md text-light-on-surface">
                Sign-In Coming Soon
              </h2>
              <p className="mt-1 font-body text-body-md text-light-on-surface-variant">
                Sign-in is not available on this website yet. For orders, availability and product questions, message us on WhatsApp.
              </p>
            </div>
          </div>
          <div className="flex flex-col gap-gutter-sm">
            <a
              href={whatsappLink("Hello AAM POWER, I would like to place an order / ask about a part.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-gutter-sm rounded bg-whatsapp px-gutter-lg py-gutter-sm font-label text-label-lg text-white transition-colors duration-120 ease-state-change hover:bg-[#116b33]"
            >
              <Icon name="whatsapp" className="text-[18px]" />
              Chat on WhatsApp
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
            <Link href="/products" className={`${buttonOutline} w-full`}>
              Browse Spare Parts
              <Icon name="arrowForward" className="text-[18px]" />
            </Link>
          </div>
          <div className="flex flex-col justify-between gap-gutter-sm border-t border-light-outline-variant pt-gutter-md sm:flex-row sm:items-center">
            <span className="font-body text-body-md text-light-on-surface-variant">Have a question about a part?</span>
            <Link href="/contact" className="font-label text-label-lg text-light-secondary hover:underline">
              Contact Us
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
