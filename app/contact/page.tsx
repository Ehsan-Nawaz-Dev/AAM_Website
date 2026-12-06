import type { Metadata } from "next";
import { ContactForm } from "@/components/forms/ContactForm";
import { PageHeader } from "@/components/layout/PageHeader";
import { Icon, type IconName } from "@/components/ui/Icon";
import { IconTile } from "@/components/ui/IconTile";
import { company, socialLinks, whatsappLink } from "@/data/company";

const title = "Contact AAM Power";
const description = `Contact AAM POWER about motorcycle spare parts: WhatsApp ${company.whatsapp.display}, or visit us at ${company.location.address}.`;

export const metadata: Metadata = {
  title: "Contact Us",
  description,
  alternates: { canonical: "/contact" },
  openGraph: { url: "/contact", title: `${title} | AAM Power`, description },
  twitter: { title: `${title} | AAM Power`, description },
};

const card = "flex items-start gap-gutter-md rounded-md border border-light-outline-variant bg-light-surface-container-lowest p-gutter-lg";
const cardLink = "inline-flex items-center gap-gutter-xs self-start font-label text-label-lg text-light-primary hover:underline";

const socialIcon: Partial<Record<string, { icon: IconName; color: string }>> = {
  facebook: { icon: "facebook", color: "bg-facebook" },
  instagram: { icon: "instagram", color: "bg-instagram" },
  youtube: { icon: "youtube", color: "bg-youtube" },
};

/** Contact Us page (design: power_website_redesign/aam_power_contact_us). */
export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Get in touch"
        title={title}
        description="Ask about spare-part availability, bulk orders or product details. Message us on WhatsApp or visit us in Multan."
      />

      <div className="page-container py-gutter-xl">
        <div className="grid grid-cols-1 items-start gap-gutter-xl lg:grid-cols-12">
          {/* Contact Details */}
          <section aria-label="Contact details" className="flex flex-col gap-gutter-md lg:col-span-5" data-reveal>
            <div className={card}>
              <IconTile icon="locationOn" tone="navy" variant="solid" />
              <div className="flex flex-col gap-1">
                <h2 className="font-title text-title-md text-light-on-surface">Visit Us</h2>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  {company.location.address}, {company.location.region}, {company.location.country}
                </p>
                <a href={company.location.mapsUrl} target="_blank" rel="noopener noreferrer" className={`${cardLink} mt-gutter-xs`}>
                  Open in Google Maps
                  <Icon name="openInNew" className="text-[16px]" />
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </div>
            </div>

            <div className={card}>
              <span className="inline-flex size-10 shrink-0 items-center justify-center rounded bg-whatsapp text-[20px] text-white">
                <Icon name="whatsapp" />
              </span>
              <div className="flex flex-col gap-1">
                <h2 className="font-title text-title-md text-light-on-surface">WhatsApp</h2>
                <p className="font-mono text-mono-sm text-light-on-surface-variant">{company.whatsapp.international}</p>
                <p className="font-body text-body-md text-light-on-surface-variant">Chat with us about any spare part.</p>
                <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className={`${cardLink} mt-gutter-xs`}>
                  Start a Chat
                  <Icon name="openInNew" className="text-[16px]" />
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </div>
            </div>

            <div className={card}>
              <IconTile icon="public" tone="azure" variant="soft" />
              <div className="flex flex-col gap-1">
                <h2 className="font-title text-title-md text-light-on-surface">Follow Us</h2>
                <p className="font-body text-body-md text-light-on-surface-variant">Find AAM POWER on social media.</p>
                <ul className="mt-gutter-xs flex flex-wrap gap-gutter-sm">
                  {socialLinks.map((s) => {
                    const look = socialIcon[s.id];
                    if (!look) return null;
                    return (
                      <li key={s.id}>
                        <a
                          href={s.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-9 items-center gap-gutter-xs rounded-full border border-light-outline-variant bg-light-surface-container-lowest py-1 pl-1 pr-gutter-md font-label text-label-sm text-light-on-surface transition-colors duration-120 ease-state-change hover:border-light-primary"
                        >
                          <span className={`${look.color} inline-flex size-7 items-center justify-center rounded-full text-[15px] text-white`}>
                            <Icon name={look.icon} />
                          </span>
                          {s.name}
                          <span className="sr-only"> (opens in a new tab)</span>
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
          </section>

          {/* Inquiry Form */}
          <ContactForm />
        </div>
      </div>
    </>
  );
}
