import Image from "next/image";
import { brand } from "@/data/images";
import { navItems } from "@/data/content";
import { products } from "@/data/products";
import { company, socialLinks, whatsappLink } from "@/data/company";
import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/cn";

/** Each network's own colour on hover. */
const socialHover: Record<string, string> = {
  facebook: "hover:bg-[#1877f2]",
  instagram: "hover:bg-[linear-gradient(45deg,#f09433,#dc2743_50%,#bc1888)]",
  youtube: "hover:bg-[#ff0000]",
  whatsapp: "hover:bg-[#1da851]",
};

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-navy-950 text-white/70" data-inert-when-menu>
      <div aria-hidden="true" className="h-1 bg-spectrum" />
      <div className="shell pt-20 lg:pt-24">
        <div className="grid gap-12 pb-16 sm:grid-cols-2 lg:grid-cols-12 lg:gap-10">
          <div className="sm:col-span-2 lg:col-span-4">
            {/* The full-colour logo sits on a white plate rather than being recoloured for the dark footer. */}
            <span className="inline-flex bg-white px-5 py-3.5 chamfer-br [--cut-x:0.9rem] [--cut-y:1.5rem]">
              <Image src={brand.logo} alt={company.name} sizes="128px" className="h-[4.5rem] w-auto" />
            </span>
            <p className="mt-6 max-w-sm leading-relaxed">
              {company.mark} makes motorcycle spare parts — from brake shoes and air filters to levers, control cables, flasher relays and
              wheel spokes — in {company.location.city}, {company.location.country}.
            </p>
            <div className="mt-7 flex gap-2">
              {socialLinks.map((s) => (
                <a
                  key={s.id}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${company.name} on ${s.name} (opens in a new tab)`}
                  className={cn(
                    "inline-flex size-11 items-center justify-center rounded-full text-white ring-1 ring-white/20 transition hover:text-white hover:ring-transparent",
                    socialHover[s.id],
                  )}
                >
                  <Icon name={s.id} className="text-lg" />
                </a>
              ))}
            </div>
          </div>

          <nav aria-label="Footer" className="lg:col-span-2">
            <h2 className="font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-white">Navigation</h2>
            <ul className="mt-5 space-y-3">
              {navItems.map((item) => (
                <li key={item.section}>
                  <a href={item.href} className="link-line pb-0.5 transition-colors hover:text-white">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Products" className="lg:col-span-3">
            <h2 className="font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-white">Products</h2>
            <ul className="mt-5 space-y-3">
              {products.map((p) => (
                <li key={p.slug}>
                  <a href="/#products" className="link-line pb-0.5 transition-colors hover:text-white">
                    {p.name}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-3">
            <h2 className="font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-white">Contact</h2>
            <ul className="mt-5 space-y-4">
              <li>
                <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="group flex items-start gap-3 transition-colors hover:text-white">
                  <Icon name="whatsapp" className="mt-0.5 shrink-0 text-lg text-white" />
                  <span>
                    <span className="block text-white">{company.whatsapp.display}</span>
                    <span className="text-sm">WhatsApp</span>
                  </span>
                </a>
              </li>
              <li>
                <a href={company.location.mapsUrl} target="_blank" rel="noopener noreferrer" className="flex items-start gap-3 transition-colors hover:text-white">
                  <Icon name="mapPin" className="mt-0.5 shrink-0 text-lg text-white" />
                  <address className="not-italic leading-relaxed">{company.location.address}</address>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-4 border-t border-white/10 py-8 text-sm sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {company.name}. All rights reserved.
          </p>
          <p className="font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-white/45">
            {company.tagline} · {company.location.city}, {company.location.country}
          </p>
          <a href="#top" className="inline-flex items-center gap-2 font-semibold text-white">
            Back to top <Icon name="arrowUp" />
          </a>
        </div>
      </div>

      {/* Oversized wordmark */}
      <p aria-hidden="true" className="pointer-events-none -mb-[0.22em] select-none whitespace-nowrap text-center font-display text-[clamp(4.5rem,17.5vw,17rem)] leading-none tracking-[-0.04em] text-outline text-white/[0.12]">
        AAM POWER
      </p>
    </footer>
  );
}
