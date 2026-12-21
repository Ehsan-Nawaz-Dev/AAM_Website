import Link from "next/link";
import { catalogFilters, footerNav, storeNav } from "@/data/content";
import { company, socialLinks, whatsappLink } from "@/data/company";
import { countByTag } from "@/data/products";
import { cn } from "@/lib/cn";
import { tagToneClass } from "@/lib/tones";
import { Icon } from "@/components/ui/Icon";
import { Peaks } from "@/components/ui/Peaks";

const socialHover: Record<string, string> = {
  facebook: "hover:bg-facebook",
  instagram: "hover:bg-instagram",
  youtube: "hover:bg-youtube",
  whatsapp: "hover:bg-whatsapp",
};

const heading = "mb-gutter-sm font-mono text-mono-sm uppercase tracking-wider text-white/60";
const footerLink = "self-start font-body text-body-md text-white/80 transition-colors duration-120 ease-state-change hover:text-white";

/** Shared site footer: brand, product categories, company links and contact. */
export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative isolate overflow-hidden bg-light-inverse-surface text-light-inverse-on-surface">
      <div aria-hidden="true" className="brand-stripe h-1" />
      <Peaks className="pointer-events-none absolute -right-[8%] bottom-0 -z-10 w-[60%] text-white/[0.04]" strokeWidth={1.4} />

      <div className="page-container grid grid-cols-2 gap-x-gutter-lg gap-y-gutter-xl py-section md:grid-cols-12">
        {/* Brand */}
        <div className="col-span-2 flex flex-col gap-gutter-md md:col-span-12 lg:col-span-4">
          <div>
            <span className="font-display text-headline-md text-white">{company.mark}</span>
            <span className="mt-1 block font-label text-label-sm uppercase text-crimson-300">{company.tagline}</span>
          </div>
          <p className="max-w-sm font-body text-body-md text-white/75">
            Motorcycle spare parts made from quality materials for a precise fit and a long working life, from {company.location.city},{" "}
            {company.location.country}.
          </p>
          <p className="font-display text-title-lg text-gold-300">“{company.slogan}”</p>
          <ul className="flex flex-wrap gap-gutter-sm" aria-label="AAM POWER on social media">
            {socialLinks.map((s) => (
              <li key={s.id}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${s.name} ${s.handle} (opens in a new tab)`}
                  className={cn(
                    "inline-flex size-10 items-center justify-center rounded-full bg-white/10 text-[18px] text-white transition-colors duration-240 ease-state-change",
                    socialHover[s.id],
                  )}
                >
                  <Icon name={s.id} />
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Products */}
        <nav aria-label="Product categories" className="flex flex-col md:col-span-4 lg:col-span-3">
          <span className={heading}>Products</span>
          <ul className="flex flex-col gap-gutter-xs">
            {catalogFilters.slice(0, 6).map((f) => (
              <li key={f.tag} className={tagToneClass(f.tag)}>
                <Link href={`/products?category=${f.tag}`} className={cn(footerLink, "inline-flex items-center gap-gutter-xs")}>
                  <span aria-hidden="true" className="size-1.5 rounded-full bg-(--tone) ring-1 ring-white/40" />
                  {f.label}
                  <span className="font-mono text-mono-sm text-white/45">{countByTag(f.tag)}</span>
                </Link>
              </li>
            ))}
            <li>
              <Link href="/products" className="mt-gutter-xs inline-flex items-center gap-gutter-xs font-label text-label-lg text-white hover:underline">
                All spare parts
                <Icon name="arrowForward" className="text-[16px]" />
              </Link>
            </li>
          </ul>
        </nav>

        {/* Company */}
        <nav aria-label="Footer Navigation" className="flex flex-col md:col-span-3 lg:col-span-2">
          <span className={heading}>Company</span>
          <ul className="flex flex-col gap-gutter-xs">
            {footerNav.map((item) => (
              <li key={item.label}>
                <Link href={item.href} className={footerLink}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <span className={cn(heading, "mt-gutter-lg")}>Online Store</span>
          <ul className="flex flex-col gap-gutter-xs">
            {storeNav.map((item) => (
              <li key={item.label}>
                <a href={item.href} className={footerLink}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Contact */}
        <div className="col-span-2 flex flex-col gap-gutter-sm md:col-span-5 lg:col-span-3">
          <span className={heading}>Contact</span>
          <a href={company.location.mapsUrl} target="_blank" rel="noopener noreferrer" className={cn(footerLink, "flex gap-gutter-sm")}>
            <Icon name="locationOn" className="mt-0.5 shrink-0 text-[18px] text-crimson-300" />
            <span>
              {company.location.address}, {company.location.country}
              <span className="sr-only"> (opens Google Maps in a new tab)</span>
            </span>
          </a>
          <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className={cn(footerLink, "flex items-center gap-gutter-sm")}>
            <Icon name="whatsapp" className="shrink-0 text-[18px] text-[#4ade80]" />
            <span>
              {company.whatsapp.international}
              <span className="sr-only"> on WhatsApp (opens in a new tab)</span>
            </span>
          </a>
          <Link
            href="/#dealers"
            className="mt-gutter-sm inline-flex min-h-[44px] items-center justify-center gap-gutter-sm self-start rounded bg-light-secondary px-gutter-lg font-label text-label-lg text-white transition-colors duration-120 ease-state-change hover:bg-crimson-700"
          >
            Become a Dealer
            <Icon name="arrowForward" className="text-[18px]" />
          </Link>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="page-container flex flex-col gap-gutter-xs py-gutter-md font-label text-label-sm text-white/60 sm:flex-row sm:items-center sm:justify-between">
          <span>
            © {year} {company.mark}. All rights reserved.
          </span>
          <span>Motorcycle spare parts · {company.location.city}, {company.location.country}</span>
        </div>
      </div>
    </footer>
  );
}
