import Link from "next/link";
import { footerNav } from "@/data/content";
import { company, socialLinks, whatsappLink } from "@/data/company";
import { Icon } from "@/components/ui/Icon";

const facebook = socialLinks.find((s) => s.id === "facebook");

/** Shared site footer (design: aam_power_home → "Shared Site Footer"). */
export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-light-inverse-surface text-light-inverse-on-surface">
      <div aria-hidden="true" className="brand-stripe h-1" />
      <div className="page-container grid grid-cols-1 gap-gutter-xl py-gutter-xl md:grid-cols-3">
        <div className="flex flex-col gap-gutter-sm">
          <span className="font-headline text-title-lg">{company.name}</span>
          <p className="font-body text-body-md opacity-80">
            Genuine motorcycle spare parts for riders and workshops, from {company.location.city}, {company.location.country}.
          </p>
          <span className="mt-gutter-xs font-label text-label-sm opacity-70">{year} © ALL RIGHTS RESERVED</span>
        </div>

        <nav className="flex flex-col gap-gutter-xs" aria-label="Footer Navigation">
          <span className="mb-gutter-xs font-label text-label-lg">Navigation</span>
          {footerNav.map((item) => (
            <Link key={item.label} href={item.href} className="self-start font-body text-body-md opacity-80 hover:opacity-100">
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex flex-col gap-gutter-xs">
          <span className="mb-gutter-xs font-label text-label-lg">Connect</span>
          <a
            href={company.location.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="self-start font-body text-body-md opacity-80 hover:opacity-100"
          >
            {company.location.address}, {company.location.country}
          </a>
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="self-start font-mono text-mono-sm opacity-80 hover:opacity-100"
          >
            WhatsApp {company.whatsapp.display}
          </a>
          {facebook ? (
            <a
              href={facebook.href}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-gutter-xs inline-flex items-center gap-gutter-xs self-start font-label text-label-lg opacity-90 hover:opacity-100"
            >
              <Icon name="public" className="text-[18px]" />
              <span>Facebook Official Page</span>
            </a>
          ) : null}
        </div>
      </div>
    </footer>
  );
}
