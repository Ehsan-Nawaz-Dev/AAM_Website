/** Design buttons (design system: button-primary, button-with-icon). */
const base =
  "inline-flex min-h-[44px] items-center justify-center gap-gutter-sm rounded px-gutter-lg py-gutter-sm font-label text-label-lg transition-colors duration-120 ease-state-change";

/** Navy primary action. */
export const buttonPrimary = `${base} bg-light-primary text-light-on-primary hover:bg-light-primary-container`;

/** Crimson secondary action. */
export const buttonSecondary = `${base} bg-light-secondary text-light-on-secondary hover:bg-light-secondary-container`;

/** White outlined action. */
export const buttonOutline = `${base} border border-light-outline-variant bg-light-surface-container-lowest text-light-primary hover:bg-light-surface-container-low`;
