import { ContactForm, businessTopics } from "@/components/forms/ContactForm";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Icon } from "@/components/ui/Icon";
import { Peaks } from "@/components/ui/Peaks";
import { catalogFilters } from "@/data/content";
import { company, whatsappLink } from "@/data/company";
import { catalog } from "@/data/products";

const dealerMessage = "Hello AAM POWER, I would like to become an AAM POWER dealer.";
const distributorMessage = "Hello AAM POWER, I would like to discuss becoming an AAM POWER distributor.";

const points = [
  `${catalog.length} spare parts across ${catalogFilters.length} categories, from brakes to drive`,
  "Parts supplied in AAM POWER branded boxes and packs",
  `Direct contact with the AAM POWER team in ${company.location.city}`,
];

/** "Grow Your Business with AAM POWER": dealer and distributor inquiries (WhatsApp + form). */
export function DealerCta() {
  return (
    <section id="dealers" aria-labelledby="dealers-title" className="relative isolate overflow-hidden bg-light-primary py-section text-white">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-y-0 right-0 hidden w-1/2 bg-light-primary-container lg:block" />
        <div className="glow tone-crimson -left-40 top-1/3 size-[34rem] opacity-30" />
        <div className="glow tone-gold -top-40 left-1/3 size-[26rem] opacity-20" />
        <Peaks className="absolute -bottom-12 -left-[10%] w-[70%] text-white/[0.06]" strokeWidth={1.4} />
      </div>

      <div className="page-container grid grid-cols-1 items-center gap-gutter-xl lg:grid-cols-12 lg:gap-x-16">
        <div className="flex flex-col gap-gutter-md lg:col-span-6" data-reveal>
          <Eyebrow color="text-gold-300">Dealers &amp; distributors</Eyebrow>
          <h2 id="dealers-title" className="text-balance font-display text-headline-lg-mobile md:text-display-lg">
            Grow Your Business with {company.name}
          </h2>
          <p className="text-pretty font-body text-body-lg text-white/80">
            Stock a spare-parts brand built on quality materials. Talk to our team about becoming an {company.name} dealer or distributor in your
            city.
          </p>
          <ul className="flex flex-col gap-gutter-sm">
            {points.map((p) => (
              <li key={p} className="flex gap-gutter-sm font-body text-body-md text-white/90">
                <span className="mt-0.5 inline-flex size-6 shrink-0 items-center justify-center rounded bg-white/10 text-[14px] text-gold-300">
                  <Icon name="check" strokeWidth={2.6} />
                </span>
                {p}
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap gap-gutter-sm pt-gutter-sm">
            <a
              href={whatsappLink(dealerMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center justify-center gap-gutter-sm rounded bg-light-secondary px-gutter-lg font-label text-label-lg text-white transition-colors duration-120 ease-state-change hover:bg-crimson-700"
            >
              <Icon name="whatsapp" className="text-[18px]" />
              Become a Dealer
              <span className="sr-only"> on WhatsApp (opens in a new tab)</span>
            </a>
            <a
              href={whatsappLink(distributorMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center justify-center gap-gutter-sm rounded px-gutter-lg font-label text-label-lg text-white ring-1 ring-white/40 transition-colors duration-120 ease-state-change ring-inset hover:bg-white hover:text-light-primary"
            >
              <Icon name="whatsapp" className="text-[18px]" />
              Distributor Inquiry
              <span className="sr-only"> on WhatsApp (opens in a new tab)</span>
            </a>
          </div>
          <p className="font-body text-body-md text-white/70">
            Or message us on WhatsApp at{" "}
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="font-label text-label-lg text-white underline-offset-4 hover:underline">
              {company.whatsapp.display}
            </a>
            .
          </p>
        </div>

        <div className="text-light-on-surface lg:col-span-6">
          <ContactForm
            title="Send a Business Inquiry"
            intro="Hello AAM POWER, I have a dealer / distributor inquiry."
            topics={businessTopics}
            business
            messagePlaceholder="Tell us about your shop or business, the parts you are interested in and your area..."
            className="shadow-xl"
          />
        </div>
      </div>
    </section>
  );
}
