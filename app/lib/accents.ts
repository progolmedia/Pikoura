/**
 * Each magazine section has its own accent color.
 * Tailwind only generates classes it can see as full strings,
 * so we list them here instead of building them with `text-accent-${name}`.
 */
export type Accent = "blue" | "rose" | "orange";

export const ACCENT_TEXT: Record<Accent, string> = {
  blue: "text-accent-blue",
  rose: "text-accent-rose",
  orange: "text-accent-orange",
};

export const ACCENT_BORDER: Record<Accent, string> = {
  blue: "border-accent-blue",
  rose: "border-accent-rose",
  orange: "border-accent-orange",
};