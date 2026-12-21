import Image from "next/image";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Icon, type IconName } from "@/components/ui/Icon";
import { IconTile } from "@/components/ui/IconTile";
import { storeLink } from "@/data/company";
import { photos } from "@/data/images";
import type { Tone } from "@/lib/tones";

/** How ordering works at the online store: true of every order there. */
const steps: { icon: IconName; tone: Tone; title: string; text: string }[] = [
  { icon: "cart", tone: "navy", title: "Order online", text: "Choose parts and place the order. No card or advance payment." },
  { icon: "check", tone: "azure", title: "We call to confirm", text: "Our team calls to confirm every order before it is sent." },
  { icon: "cash", tone: "gold", title: "Cash on delivery", text: "Pay the courier in cash when your parcel arrives." },
];

/** "Shop online": the AAM POWER online store is a separate site; this section sends visitors there. */
export function StoreCta() {
  return (
    <section aria-labelledby="store-title" className="page-container py-section">
      <div className="grid grid-cols-1 items-center gap-gutter-xl overflow-hidden rounded-lg border border-light-outline-variant bg-light-surface-container-lowest shadow-sm lg:grid-cols-12" data-reveal>
        <div className="flex flex-col gap-gutter-md p-gutter-lg sm:p-gutter-xl lg:col-span-7">
          <Eyebrow>AAM POWER Online Store</Eyebrow>
          <h2 id="store-title" className="text-balance font-display text-headline-lg-mobile text-light-primary md:text-display-lg">
            Buy AAM POWER Parts Online
          </h2>
          <p className="max-w-xl text-pretty font-body text-body-lg text-light-on-surface-variant">
            Order spare parts from our online store, see today&rsquo;s deals and track your order.
          </p>
          <ul className="grid grid-cols-1 gap-gutter-md sm:grid-cols-3">
            {steps.map((s) => (
              <li key={s.title} className="flex flex-col gap-gutter-xs">
                <IconTile icon={s.icon} tone={s.tone} />
                <span className="font-title text-title-md text-light-on-surface">{s.title}</span>
                <span className="font-body text-body-md text-light-on-surface-variant">{s.text}</span>
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap gap-3 pt-gutter-xs">
            <a href={storeLink("/products")} className="btn btn-primary">
              <span>Shop Online</span>
              <Icon name="arrowForward" className="btn-icon" />
            </a>
            <a href={storeLink("/deals")} className="btn btn-outline">
              <span>See Today&rsquo;s Deals</span>
            </a>
          </div>
        </div>
        <div className="relative h-64 self-stretch lg:col-span-5 lg:h-auto">
          <Image src={photos.bannerLevers} alt="Pair of chrome AAM POWER levers photographed at a low angle" fill sizes="(min-width: 1024px) 40vw, 92vw" className="object-cover" />
        </div>
      </div>
    </section>
  );
}
