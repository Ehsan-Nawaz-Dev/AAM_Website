/**
 * Accent tones used by the hero carousel (see globals.css). Class names are
 * written out in full so Tailwind can find them when it scans the source.
 */
export type Tone = "crimson" | "azure" | "gold";

const toneClass: Record<Tone, string> = {
  crimson: "tone-crimson",
  azure: "tone-azure",
  gold: "tone-gold",
};

/** Each featured product line keeps one tone (sampled from its packaging). */
const productTone: Record<string, Tone> = {
  "brake-shoe": "azure",
  "air-filter": "gold",
  levers: "crimson",
};

export const productToneClass = (slug: string) => toneClass[productTone[slug] ?? "crimson"];
