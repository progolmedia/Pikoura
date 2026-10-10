import type { Accent } from "../lib/accents";
export interface Article {
  href: string;
  /** Small label above the title, e.g. "Health · Weight loss" */
  category: string;
  title: string;
  excerpt?: string;
  /** Path inside /public, e.g. "/images/articles/weight-loss.jpg" */
  image?: string;
  imageAlt?: string;
  readTime: string;
  author?: string;
  /** Out of 5. Shows the stars and the number. */
  rating?: number;
  updated?: string;
  /** Dark tag on the image corner, e.g. "Editor's pick" */
  badge?: string;
  /** "Expert reviewed" line with a round initials badge */
  review?: { initials: string; label: string; date: string };
  /** Text of the main button, e.g. "Read the guide" */
  ctaLabel?: string;
}

export interface Category {
  title: string;
  description: string;
  href: string;
  image?: string;
}

export interface Quote {
  text: string;
  author: string;
}

/** One of the Gadgets / Beauty / Meal delivery blocks. */
export interface MagazineSectionData {
  id: string;
  eyebrow: string;
  title: string;
  /** Section number shown on desktop, e.g. "03" */
  index: string;
  href: string;
  accent: Accent;
  /** true = the small articles are on the left, the big one on the right */
  mirrored?: boolean;
  /** true = thin line along the top of the section */
  bordered?: boolean;
  /** The big article */
  lead: Article;
  /** The two small articles (numbered 01 and 02) */
  items: Article[];
  quote: Quote;
}