/**
 * Accent tones (see globals.css). Class names are written out in full so
 * Tailwind can find them when it scans the source.
 */
export type Tone = "crimson" | "azure" | "gold" | "flame" | "royal";

export const toneClass: Record<Tone, string> = {
  crimson: "tone-crimson",
  azure: "tone-azure",
  gold: "tone-gold",
  flame: "tone-flame",
  royal: "tone-royal",
};

/** Each product line keeps one tone everywhere it appears. */
const productTone: Record<string, Tone> = {
  "brake-shoe": "azure",
  "air-filter": "gold",
  levers: "crimson",
  "flasher-relay": "flame",
  "control-cables": "azure",
  "wheel-spokes": "royal",
};

const groupTone: Record<string, Tone> = {
  Braking: "azure",
  Filtration: "gold",
  Controls: "crimson",
  Electrical: "flame",
  Engine: "royal",
  "Engine & Wheels": "royal",
  Wheels: "gold",
  Drive: "gold",
  Security: "azure",
};

const cycle: Tone[] = ["crimson", "gold", "azure", "flame", "royal"];

/** Tone class for a product slug. */
export const productToneClass = (slug: string) => toneClass[productTone[slug] ?? "crimson"];

/** Tone class for a range group or category name. */
export const groupToneClass = (group: string) => toneClass[groupTone[group] ?? "royal"];

/** Tone class for the i-th item of a list without inherent tones. */
export const cycleToneClass = (i: number) => toneClass[cycle[i % cycle.length]];
