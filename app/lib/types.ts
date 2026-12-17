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

/* ---------- moved from your sample files ---------- */
export type Crumb = { label: string; href: string };

// category page
export type Subject = { n: string; title: string; blurb: string; href: string };
export type SidePick = { kicker: string; title: string; href: string };

export type CategoryPageData = {
  slug: string;
  label: string;
  italic: string;
  lede: string;
  summary: string[];
  subjects: Subject[];
  feature: {
    kicker: string;
    title: string;
    dek: string;
    score: string;
    image: string;
    href: string;
  };
  picks: SidePick[];
};

// review page
export type ReviewSection = { id: string; label: string };
export type ReviewFaq = { q: string; a: string };

export type ReviewPageData = {
  crumbs: Crumb[];
  updated: string;
  title: string;
  titleItalic: string;
  dek: string;
  score: string;
  author: PageAuthor;
  reviewer: PageReviewer;
  verdictTitle: string;
  verdict: string;
  verdictPoints: string[];
  price: string;
  priceNote: string;
  /** The usual price, shown crossed out next to `price`, e.g. "$69.99". */
  originalPrice?: string;
  /** Clean product photos for the gallery at the top. When empty, pictures from the review are used. */
  productImages?: string[];
  /** The "Quick highlights" box at the top. When empty, the verdict highlights are used. */
  highlights?: string[];
  visitHref: string;
  visitLabel: string;
  disclosure: string;
  quickTake: string[];
  bottomLine: string;
  likes: string[];
  caveats: string[];
  howItWorks: string;
  medicalNote?: string;
  faqs: ReviewFaq[];
  glance: { label: string; value: string }[];
  /** NEW: rich-text sections (Features, Pricing, Who it's for, Alternatives, Sources) */
  extraSections?: { id: string; label: string; html: string }[];
};

// best-of page
export type RoundupPick = {
  rank: number;
  name: string;
  kind: string;
  score: string;
  bestFor: string;
  price: string;
  visitHref: string;
  reviewHref: string;
  monogram: string;
  eyebrow: string;
  summary: string;
  reasons: string[];
  featured?: boolean;
  badge?: string;
};

export type RoundupPageData = {
  crumbs: Crumb[];
  updated: string;
  summaryTitle: string;
  summaryHeading: string;
  summary: string[];
  title: string;
  titleItalic: string;
  dek: string;
  author: PageAuthor;
  reviewer: PageReviewer;
  evaluated: string;
  picks: RoundupPick[];
};

// navigation
export interface NavItem { label: string; href: string }
export interface NavLink { label: string; href?: string; children?: NavItem[] }
export interface FooterColumn { title: string; links: NavItem[] }
export interface TrendingItem { text: string; href: string }

// ---- new ----
export type Role = "admin" | "editor" | "author";
export type ContentStatus = "draft" | "scheduled" | "published" | "archived";
export type ArticleKind = "roundup" | "review" | "guide";

export interface UserProfile {
  uid: string;
  email: string;
  name: string;
  role: Role;
  active: boolean;
  avatar?: string;
  createdAt: number;
}

export interface SeoFields {
  title?: string;
  description?: string;
  ogImage?: string;
}

/** Category card (homepage rail) + the full category page content. */
export interface CategoryDoc extends Category {
  slug: string;
  order: number;
  visible: boolean;
  page: CategoryPageData;
}

/** Every card on the site is an Article. Roundup/review pages carry their page data. */
export interface ArticleDoc extends Article {
  slug: string; // also the Firestore doc id
  kind: ArticleKind;
  status: ContentStatus;
  categorySlug: string;
  subjectSlug?: string;
  authorUid?: string;
  seo?: SeoFields;
  bodyHtml?: string; // rich text for "guide" kind
  roundupPage?: RoundupPageData; // kind === "roundup"
  reviewPage?: ReviewPageData; // kind === "review"
  /** A calculator shown on the page, see lib/calculators.ts. */
  calculator?: string;
  createdAt: number;
  updatedAt: number;
  publishedAt?: number;
}

export interface MagazineSectionConfig {
  id: string;
  eyebrow: string;
  title: string;
  index: string;
  href: string;
  accent: Accent;
  mirrored?: boolean;
  bordered?: boolean;
  leadSlug: string;
  itemSlugs: string[];
  quote: Quote;
}

export interface HomepageConfig {
  editorsPicks: string[]; // article slugs, first = big card
  healthArticles: string[]; // article slugs, first = big card
  magazineSections: MagazineSectionConfig[];
  howWeReview?: HowWeReviewConfig;
  hero?: HeroConfig;
}

export interface HowWeReviewConfig {
  eyebrow: string;
  heading: string;
  italic: string;
  body: string;
  ctaLabel: string;
  ctaHref: string;
  steps: { title: string; text: string }[];
  /** Always four links. */
  policies: NavItem[];
}

export interface SiteSettings {
  navLinks: NavLink[];
  footerColumns: FooterColumn[];
  trending: TrendingItem[];
  footer?: FooterContent;
}

export interface SiteOffer {
  enabled: boolean;
  score: string;
  scoreOutOf: string;
  title: string;
  body: string;
  cta: string;
  href: string;
  dismiss: string;
  delaySeconds?: number; // default 20
  exitIntent?: boolean; // default true
}

export interface OfferMedia {
  type: "image" | "video";
  src: string;
  alt?: string;
}

export type OfferFrequency = "session" | "day" | "week";

export interface OfferDoc {
  id: string;
  /** Internal name, only visible in the admin. */
  name: string;
  enabled: boolean;
  /** Lower number wins when two offers match the same page. */
  priority: number;
  badge?: string;
  score?: string;
  scoreOutOf?: string;
  title: string;
  body: string;
  cta: string;
  href: string;
  dismiss: string;
  media?: OfferMedia;
  delaySeconds: number;
  exitIntent: boolean;
  frequency: OfferFrequency;
  showOn: { homepage: boolean; categoryPages: boolean; articlePages: boolean };
  /** Empty = every category. */
  categorySlugs: string[];
  startsAt?: number;
  endsAt?: number;
  createdAt: number;
  updatedAt: number;
}

export interface HeroSlide {
  src: string;
  alt: string;
}

export interface HeroConfig {
  eyebrow: string;
  headline: string;
  headlineItalic: string;
  body: string;
  searchPlaceholder: string;
  trustPoints: string[];
  slides: HeroSlide[];
  imageNote: string;
  promiseLabel: string;
  promiseText: string;
  promiseCtaLabel: string;
  promiseCtaHref: string;
}

export interface FooterContent {
  tagline: string;
  copyright: string;
  disclaimer: string;
  region: string;
}

export interface PageDoc {
  slug: string;
  title: string;
  status: ContentStatus;
  bodyHtml: string;
  description?: string;
  createdAt: number;
  updatedAt: number;
  publishedAt?: number;
}

export interface SubscriberDoc {
  email: string;
  createdAt: number;
  source?: string;
}

export interface PageAuthor {
  initials: string;
  name: string;
  role: string;
  photo?: string;
  slug?: string;
}

export interface PageReviewer {
  initials: string;
  label: string;
  team: string;
  photo?: string;
  slug?: string;
}

export interface AuthorDoc {
  slug: string;
  name: string;
  role: string;
  credentials?: string;
  bio?: string;
  photo?: string;
  isReviewer: boolean;
  createdAt: number;
  updatedAt: number;
}