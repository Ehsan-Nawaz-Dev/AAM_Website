import { company, socialLinks, whatsappLink } from "@/data/company";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { SplitWords } from "@/components/ui/SplitWords";
import { Icon } from "@/components/ui/Icon";
import { Peaks } from "@/components/ui/Peaks";
import { InquiryForm } from "./InquiryForm";

export function Contact() {
  return (
    <section
      id="contact"
      data-nav-section="contact"
      aria-labelledby="contact-title"
      className="relative isolate overflow-hidden bg-navy-900 text-white"
    >
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(60%_70%_at_100%_0%,rgb(43_78_163/0.55)_0%,rgb(0_25_73/0)_70%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(45%_55%_at_0%_100%,rgb(187_0_29/0.22)_0%,rgb(0_25_73/0)_70%)]" />
        <div className="glow tone-azure right-[-10%] top-[-18%] size-[46rem] opacity-[0.22]" />
        <div className="glow tone-gold bottom-[-20%] left-[30%] size-[30rem] opacity-[0.09]" />
        <Peaks className="absolute -left-[20%] -top-[10%] w-[80%] text-white/[0.05]" />
      </div>

      <div className="shell grid gap-14 py-24 sm:py-28 lg:grid-cols-12 lg:gap-16 lg:py-36">
        <div className="lg:col-span-6">
          <Eyebrow reveal="fade-up" className="text-crimson-300">
            Contact Us
          </Eyebrow>
          <h2 id="contact-title" data-reveal="words" className="mt-6 font-display text-display">
            <SplitWords text="Looking for the right part? Let’s talk." />
          </h2>
          <p data-reveal="fade-up" className="mt-6 max-w-xl text-lg leading-relaxed text-white/75">
            Send us a product inquiry on WhatsApp or visit us in {company.location.city}. Tell us what you ride and what you need, and the
            {" "}{company.name} team will help you find the right part.
          </p>

          <ul data-reveal="stagger" className="mt-12 divide-y divide-white/10 border-y border-white/10">
            <li data-reveal-item className="flex items-start gap-5 py-6">
              <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-sm bg-whatsapp text-[1.35rem] text-navy-950">
                <Icon name="whatsapp" />
              </span>
              <div>
                <p className="font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-white/55">WhatsApp</p>
                <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="link-line mt-1 inline-block font-display text-2xl">
                  {company.whatsapp.display}
                </a>
              </div>
            </li>
            <li data-reveal-item className="flex items-start gap-5 py-6">
              <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-sm bg-azure-300 text-[1.35rem] text-navy-950">
                <Icon name="mapPin" />
              </span>
              <div>
                <p className="font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-white/55">{company.location.label}</p>
                <address className="mt-1 not-italic leading-relaxed text-white/90">
                  {company.location.address}, {company.location.country}
                </address>
                <a
                  href={company.location.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-azure-300 hover:text-white"
                >
                  Get directions <Icon name="arrowUpRight" />
                </a>
              </div>
            </li>
            <li data-reveal-item className="flex items-start gap-5 py-6">
              <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-sm bg-gold-300 text-[1.35rem] text-navy-950">
                <Icon name="message" />
              </span>
              <div>
                <p className="font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-white/55">Follow us</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {socialLinks
                    .filter((s) => s.id !== "whatsapp")
                    .map((s) => (
                      <a
                        key={s.id}
                        href={s.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm ring-1 ring-white/20 transition hover:bg-white hover:text-navy-900"
                      >
                        <Icon name={s.id} className="text-base" />
                        {s.name}
                        <span className="sr-only">: {s.handle} (opens in a new tab)</span>
                      </a>
                    ))}
                </div>
              </div>
            </li>
          </ul>
        </div>

        <div data-reveal="fade-up" data-reveal-delay="0.15" className="lg:col-span-6 lg:pl-4">
          <InquiryForm />
        </div>
      </div>
    </section>
  );
}
