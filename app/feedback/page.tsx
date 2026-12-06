import type { Metadata } from "next";
import { FeedbackForm } from "@/components/forms/FeedbackForm";
import { PageHeader } from "@/components/layout/PageHeader";
import { Icon } from "@/components/ui/Icon";
import { IconTile } from "@/components/ui/IconTile";
import { company, whatsappLink } from "@/data/company";

const title = "Customer Feedback";
const description = "Share your experience with AAM Power spare parts and product quality.";

export const metadata: Metadata = {
  title: "Feedback",
  description,
  alternates: { canonical: "/feedback" },
  openGraph: { url: "/feedback", title: `${title} | AAM Power`, description },
  twitter: { title: `${title} | AAM Power`, description },
};

const tips = [
  { icon: "camera", tone: "azure", title: "Add a photo", text: "After sending your message, share photos of the part and its box in the same WhatsApp chat." },
  { icon: "wrench", tone: "gold", title: "Your motorcycle", text: "Tell us which motorcycle the part was fitted to." },
  { icon: "chat", tone: "crimson", title: "How it performed", text: "Share how the part fitted and how it has held up in use." },
] as const;

/** Feedback page (design: power_website_redesign/aam_power_feedback). */
export default function FeedbackPage() {
  return (
    <>
      <PageHeader eyebrow="Your feedback" title={title} description={description} />

      <div className="page-container py-gutter-xl">
        <div className="grid grid-cols-1 items-start gap-gutter-xl lg:grid-cols-12">
          <FeedbackForm />

          {/* Helpful details (the design's review column shows sample reviews, which are not real) */}
          <section aria-labelledby="tips-title" className="flex flex-col gap-gutter-md lg:col-span-5" data-reveal>
            <h2 id="tips-title" className="font-headline text-headline-md text-light-on-surface">
              Helpful Details
            </h2>
            {tips.map((t) => (
              <article key={t.title} className="flex items-start gap-gutter-md rounded-md border border-light-outline-variant bg-light-surface-container-lowest p-gutter-lg">
                <IconTile icon={t.icon} tone={t.tone} />
                <div className="flex flex-col gap-1">
                  <h3 className="font-title text-title-md text-light-on-surface">{t.title}</h3>
                  <p className="font-body text-body-md text-light-on-surface-variant">{t.text}</p>
                </div>
              </article>
            ))}

            <div className="relative isolate overflow-hidden rounded-md bg-light-primary p-gutter-lg text-light-on-primary">
              <div aria-hidden="true" className="glow tone-azure -right-24 -top-24 -z-10 size-64 opacity-40" />
              <div aria-hidden="true" className="glow tone-gold -bottom-28 -left-16 -z-10 size-56 opacity-30" />
              <h3 className="font-title text-title-md">Prefer to talk?</h3>
              <p className="mt-1 font-body text-body-md opacity-90">
                Message us directly on WhatsApp at <span className="font-mono text-mono-sm">{company.whatsapp.display}</span>.
              </p>
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-gutter-md inline-flex min-h-[44px] items-center gap-gutter-sm rounded bg-whatsapp px-gutter-lg py-gutter-sm font-label text-label-lg text-white transition-colors duration-120 ease-state-change hover:bg-[#116b33]"
              >
                <Icon name="whatsapp" className="text-[18px]" />
                Chat on WhatsApp
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
