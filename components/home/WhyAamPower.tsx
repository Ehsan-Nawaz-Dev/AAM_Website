import Link from "next/link";
import { Icon, type IconName } from "@/components/ui/Icon";
import { IconTile } from "@/components/ui/IconTile";
import { catalogFilters } from "@/data/content";
import { company } from "@/data/company";
import { catalog } from "@/data/products";
import { cn } from "@/lib/cn";
import type { Tone } from "@/lib/tones";
import { SectionHeading } from "./SectionHeading";

type Point = { text: string; slug?: string; product?: string };

/** Benefits by audience. Product claims come from the official descriptions and link to their source line. */
const audiences: { icon: IconName; tone: Tone; title: string; lead: string; points: Point[]; featured?: boolean }[] = [
  {
    icon: "verified",
    tone: "crimson",
    title: "For Riders",
    lead: "Parts that make everyday riding safer and smoother.",
    points: [
      { text: "Soft, controlled braking that reduces the risk of skidding in sudden stops", slug: "brake-shoe", product: "Brake Shoe" },
      { text: "Enhanced grip with smooth, responsive lever action", slug: "levers", product: "Levers" },
      { text: "Quicker acceleration from efficient filtration and airflow", slug: "air-filter", product: "Air Filter" },
    ],
  },
  {
    icon: "wrench",
    tone: "azure",
    title: "For Mechanics & Workshops",
    lead: "Parts that fit right the first time.",
    featured: true,
    points: [
      { text: "A direct, seamless replacement for the original cables", slug: "control-cables", product: "Control Cables" },
      { text: "Plug-and-play LED flasher relay that fixes hyper flashing", slug: "flasher-relay", product: "Flasher Relay" },
      { text: "Virgin plastic caps for a perfect fit in 70cc models", slug: "air-filter", product: "Air Filter" },
    ],
  },
  {
    icon: "inventory",
    tone: "gold",
    title: "For Spare Parts Shops",
    lead: "One brand across the parts customers ask for.",
    points: [
      { text: `${catalog.length} spare parts across ${catalogFilters.length} categories, from brakes to drive` },
      { text: "Durable builds mean fewer replacements and lower maintenance costs for your customers", slug: "brake-shoe", product: "Brake Shoe" },
      { text: `Orders and stock questions answered directly on WhatsApp at ${company.whatsapp.display}` },
    ],
  },
];

/** "Why AAM POWER": benefits for riders, mechanics and retailers. */
export function WhyAamPower() {
  return (
    <section aria-labelledby="why-title" className="relative bg-light-surface-container-low py-section">
      <div className="page-container">
        <SectionHeading
          id="why-title"
          eyebrow="Why AAM POWER"
          title="Made for the People Who Ride, Repair and Sell"
          description="Each part is made from quality materials for a precise fit and a long working life — here is what that means for you."
          align="center"
          className="mx-auto"
        />

        <ul className="grid grid-cols-1 gap-gutter-lg md:grid-cols-3" data-reveal-stagger>
          {audiences.map((a) => (
            <li
              key={a.title}
              className={cn(
                "group relative flex flex-col gap-gutter-md overflow-hidden rounded-lg border p-gutter-lg transition-[translate,box-shadow] duration-350 ease-expo hover:-translate-y-1 hover:shadow-lg sm:p-gutter-xl",
                a.featured
                  ? "border-transparent bg-light-primary text-white shadow-md"
                  : "border-light-outline-variant bg-light-surface-container-lowest",
              )}
            >
              <span aria-hidden="true" className="brand-stripe absolute inset-x-0 top-0 h-1 origin-left scale-x-0 transition-transform duration-350 ease-expo group-hover:scale-x-100" />
              <IconTile icon={a.icon} tone={a.tone} variant="solid" size="lg" />
              <div>
                <h3 className={cn("font-headline text-headline-md", a.featured ? "text-white" : "text-light-on-surface")}>{a.title}</h3>
                <p className={cn("mt-1 font-body text-body-md", a.featured ? "text-white/75" : "text-light-on-surface-variant")}>{a.lead}</p>
              </div>
              <ul className="flex flex-col gap-gutter-md">
                {a.points.map((p) => (
                  <li key={p.text} className="flex gap-gutter-sm">
                    <Icon name="check" strokeWidth={2.4} className={cn("mt-0.5 shrink-0 text-[18px]", a.featured ? "text-gold-300" : "text-light-secondary")} />
                    <span className={cn("font-body text-body-md", a.featured ? "text-white/90" : "text-light-on-surface")}>
                      {p.text}
                      {p.slug ? (
                        <>
                          {" "}
                          <Link
                            href={`/products/${p.slug}`}
                            className={cn(
                              "whitespace-nowrap font-mono text-mono-sm uppercase hover:underline",
                              a.featured ? "text-azure-300" : "text-light-primary",
                            )}
                          >
                            {p.product}
                          </Link>
                        </>
                      ) : null}
                    </span>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
