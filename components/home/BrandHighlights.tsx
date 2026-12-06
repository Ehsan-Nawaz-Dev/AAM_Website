import { IconTile } from "@/components/ui/IconTile";
import type { IconName } from "@/components/ui/Icon";
import { company } from "@/data/company";
import type { Tone } from "@/lib/tones";

/** Brand highlights, each taken from the official product descriptions or verified company details. */
const highlights: { icon: IconName; tone: Tone; title: string; text: string }[] = [
  {
    icon: "verified",
    tone: "crimson",
    title: "Imported Raw Material",
    text: "Brake shoes and wheel spokes are made from imported raw material.",
  },
  {
    icon: "wrench",
    tone: "navy",
    title: "Machine-Made Precision",
    text: "Wheel spokes and nipples are made with advanced machinery and techniques.",
  },
  {
    icon: "check",
    tone: "azure",
    title: "Made to Fit",
    text: "Air filters and control cables are made to fit 70cc motorcycles.",
  },
  {
    icon: "whatsapp",
    tone: "gold",
    title: "Direct Support",
    text: `Ask about any part, stock or order on WhatsApp at ${company.whatsapp.display}.`,
  },
];

/** Strip of brand highlights directly under the hero. */
export function BrandHighlights() {
  return (
    <section aria-label="Why riders and workshops choose AAM POWER" className="border-b border-light-outline-variant bg-light-surface-container-lowest">
      <ul className="page-container grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4" data-reveal-stagger>
        {highlights.map((h) => (
          <li
            key={h.title}
            className="group flex items-start gap-gutter-md border-light-outline-variant py-gutter-lg max-sm:not-last:border-b sm:px-gutter-md sm:max-lg:nth-[-n+2]:border-b sm:max-lg:odd:border-r lg:not-last:border-r lg:py-gutter-xl lg:first:pl-0"
          >
            <IconTile icon={h.icon} tone={h.tone} className="transition-transform duration-240 ease-state-change group-hover:-translate-y-0.5" />
            <div>
              <h3 className="font-title text-title-md text-light-on-surface">{h.title}</h3>
              <p className="mt-1 font-body text-body-md text-light-on-surface-variant">{h.text}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
