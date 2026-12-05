import Image from "next/image";
import { photos } from "@/data/images";
import { company, productInquiryMessage, whatsappLink } from "@/data/company";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { SplitWords } from "@/components/ui/SplitWords";
import { Icon } from "@/components/ui/Icon";

export function BrandBanner() {
  return (
    <section aria-labelledby="banner-title" className="relative isolate flex min-h-[80svh] items-end overflow-hidden bg-navy-950 lg:min-h-[86svh] lg:items-center">
      <div data-parallax="9" className="absolute inset-x-0 -inset-y-[11%] -z-20">
        <Image
          src={photos.bannerLevers}
          alt="Chrome AAM POWER clutch and brake levers photographed at a low angle"
          fill
          sizes="100vw"
          placeholder="blur"
          className="object-cover object-[78%_55%] lg:object-[62%_55%]"
        />
      </div>
      {/* Legibility overlays: navy from the left on desktop, from the bottom on mobile */}
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-navy-950/20" />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(0deg,rgb(0_11_36/0.96)_0%,rgb(0_11_36/0.82)_38%,rgb(0_11_36/0.15)_75%)] lg:bg-[linear-gradient(90deg,rgb(0_11_36/0.96)_0%,rgb(0_11_36/0.85)_34%,rgb(0_11_36/0.2)_62%,rgb(0_11_36/0)_80%)]"
      />

      <div className="shell relative py-20 lg:py-28">
        <div className="max-w-[38rem] text-white">
          <Eyebrow reveal="fade-up" className="text-crimson-300">
            {company.mark}
          </Eyebrow>
          <h2 id="banner-title" data-reveal="words" className="mt-6 font-display text-display">
            <SplitWords text="Every ride starts with the right part." />
          </h2>
          <p data-reveal="fade-up" className="mt-6 max-w-[32rem] text-lg leading-relaxed text-white/75">
            Levers with excellent grip, OEM-quality control cables and brake shoes built for controlled stops — parts made to keep
            your motorcycle performing, every day.
          </p>
          <div data-reveal="fade-up" className="mt-9 flex flex-wrap gap-3">
            <a href="/#products" className="btn btn-light">
              <span>Explore Our Products</span>
              <Icon name="arrowRight" className="btn-icon" />
            </a>
            <a href={whatsappLink(productInquiryMessage())} target="_blank" rel="noopener noreferrer" className="btn btn-ghost-light">
              <Icon name="whatsapp" className="btn-icon" />
              <span>Send an Inquiry</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
