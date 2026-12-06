/**
 * Accent tones (see the tone-* utilities in globals.css). Class names are
 * written out in full so Tailwind can find them when it scans the source.
 */
export type Tone = "crimson" | "azure" | "gold" | "navy";

export const toneClass: Record<Tone, string> = {
  crimson: "tone-crimson",
  azure: "tone-azure",
  gold: "tone-gold",
  navy: "tone-navy",
};

/** Hero carousel: each featured product line keeps one tone (sampled from its packaging). */
const productTone: Record<string, Tone> = {
  "brake-shoe": "azure",
  "air-filter": "gold",
  levers: "crimson",
};

export const productToneClass = (slug: string) => toneClass[productTone[slug] ?? "crimson"];

/** Catalog colour coding by part category. */
const categoryTone: Record<string, Tone> = {
  Braking: "crimson",
  Security: "crimson",
  Electrical: "gold",
  Filtration: "gold",
  Controls: "azure",
  Wheels: "azure",
  Drive: "azure",
  Engine: "navy",
  "Engine & Wheels": "navy",
};

export const categoryToneClass = (category: string) => toneClass[categoryTone[category] ?? "navy"];

/** Filter-chip colour coding by tag, matching the categories above. */
const tagTone: Record<string, Tone> = {
  brakes: "crimson",
  security: "crimson",
  electrical: "gold",
  ignition: "gold",
  cables: "azure",
  controls: "azure",
  wheels: "azure",
  drive: "azure",
  engine: "navy",
};

export const tagToneClass = (tag: string) => toneClass[tagTone[tag] ?? "navy"];
