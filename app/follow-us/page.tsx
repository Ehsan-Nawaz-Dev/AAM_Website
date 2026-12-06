import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { FeaturedPartCard } from "@/components/products/FeaturedPartCard";
import { buttonOutline, buttonPrimary, buttonSecondary } from "@/components/ui/button-styles";
import { Icon, type IconName } from "@/components/ui/Icon";
import { socialLinks, type SocialId } from "@/data/company";
import { productBySlug } from "@/data/products";
import { cn } from "@/lib/cn";

const title = "Follow AAM Power";
const description = "Find AAM POWER on Facebook, Instagram, YouTube and WhatsApp.";

export const metadata: Metadata = {
  title: "Follow Us",
  description,
  alternates: { canonical: "/follow-us" },
  openGraph: { url: "/follow-us", title: `${title} | AAM Power`, description },
  twitter: { title: `${title} | AAM Power`, description },
};

/** Card copy per channel; links and handles come from the verified social links. */
const channels: Record<SocialId, { icon: IconName; tile: string; edge: string; chip: string; text: string; cta: string; button: string }> = {
  facebook: {
    icon: "facebook",
    tile: "bg-facebook",
    edge: "border-t-facebook",
    chip: "Official Page",
    text: "Our official Facebook page. Follow it to stay in touch with AAM POWER.",
    cta: "Follow on Facebook",
    button: buttonPrimary,
  },
  instagram: {
    icon: "instagram",
    tile: "bg-instagram",
    edge: "border-t-instagram",
    chip: "Instagram",
    text: "Follow @aam_power to keep AAM POWER in your feed.",
    cta: "Follow on Instagram",
    button: buttonSecondary,
  },
  youtube: {
    icon: "youtube",
    tile: "bg-youtube",
    edge: "border-t-youtube",
    chip: "Videos",
    text: "Subscribe to the AAM POWER channel on YouTube.",
    cta: "Visit YouTube Channel",
    button: buttonOutline,
  },
  whatsapp: {
    icon: "whatsapp",
    tile: "bg-whatsapp",
    edge: "border-t-whatsapp",
    chip: "Chat",
    text: "Message us about spare parts, availability and orders.",
    cta: "Chat on WhatsApp",
    button: buttonOutline,
  },
};

const featured = [productBySlug["flasher-relay"], productBySlug["brake-shoe"]];

/** Follow Us page (design: power_website_redesign/aam_power_follow_us). */
export default function FollowUsPage() {
  return (
    <>
      <PageHeader eyebrow="Official channels" title={title} description={description} />

      <div className="page-container py-gutter-xl">
        {/* Official Channels */}
        <section aria-label="Official channels" className="mb-section grid grid-cols-1 items-stretch gap-gutter-lg md:grid-cols-2" data-reveal>
          {socialLinks.map((s) => {
            const c = channels[s.id];
            return (
              <article
                key={s.id}
                className={cn(
                  "flex flex-col justify-between gap-gutter-md rounded-md border border-t-[3px] border-light-outline-variant bg-light-surface-container-lowest p-gutter-lg shadow-sm sm:p-gutter-xl",
                  c.edge,
                )}
              >
                <div className="flex flex-col gap-gutter-sm">
                  <div className="flex items-center justify-between gap-gutter-sm">
                    <span className={cn(c.tile, "inline-flex size-11 items-center justify-center rounded text-[24px] text-white")}>
                      <Icon name={c.icon} />
                    </span>
                    <span className="rounded-full bg-light-surface-container px-gutter-sm py-0.5 font-label text-label-sm text-light-primary">{c.chip}</span>
                  </div>
                  <h2 className="font-headline text-headline-md text-light-on-surface">
                    {s.name} ({s.handle})
                  </h2>
                  <p className="font-body text-body-md text-light-on-surface-variant">{c.text}</p>
                </div>
                <a href={s.href} target="_blank" rel="noopener noreferrer" className={cn(c.button, "self-start")}>
                  {c.cta}
                  <Icon name="openInNew" className="text-[18px]" />
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </article>
            );
          })}
        </section>

        {/* Featured Parts (in place of the design's sample product news) */}
        <section aria-labelledby="featured-title" className="pb-gutter-lg" data-reveal>
          <h2 id="featured-title" className="mb-gutter-md font-headline text-headline-md text-light-on-surface">
            Featured Parts
          </h2>
          <div className="grid grid-cols-1 gap-gutter-lg md:grid-cols-2">
            {featured.map((p) => (
              <FeaturedPartCard key={p.slug} product={p} />
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
