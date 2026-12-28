import type { HeroConfig, HowWeReviewConfig } from "./types";

export const DEFAULT_HOW_WE_REVIEW: HowWeReviewConfig = {
  eyebrow: "The standard behind every story",
  heading: "Good advice starts with",
  italic: "a better process.",
  body: "Our recommendations are shaped by research, expert context, careful comparison and clear editorial judgment. Commercial relationships never determine our verdicts.",
  ctaLabel: "How we review",
  ctaHref: "/how-we-review",
  steps: [
    { title: "Research", text: "We identify the questions, evidence and details that matter." },
    { title: "Compare", text: "We assess the market using consistent, transparent criteria." },
    { title: "Evaluate", text: "Editors weigh performance, experience, value and limitations." },
    { title: "Recommend", text: "We explain who each option is—and is not—right for." },
  ],
  policies: [
    { label: "Editorial Policy", href: "/editorial-policy" },
    { label: "Affiliate Disclosure", href: "/affiliate-disclosure" },
    { label: "Medical Review", href: "/medical-review" },
    { label: "Corrections Policy", href: "/corrections-policy" },
  ],
};

export const DEFAULT_HERO: HeroConfig = {
  eyebrow: "Independent consumer research",
  headline: "Smarter choices.",
  headlineItalic: "Better decisions.",
  body: "Independent reviews, comparisons and research to help you choose the products and services worth your time and money.",
  searchPlaceholder: "Search products, brands or categories...",
  trustPoints: ["Independently researched", "Evidence checked", "Always transparent"],
  slides: [{ src: "/images/hero.jpg", alt: "A woman reading in a sunlit, modern home" }],
  imageNote: "Evidence-led. Reader-first. Since 2026.",
  promiseLabel: "Our promise",
  promiseText: "Clear recommendations, rigorous standards, no hidden agenda.",
  promiseCtaLabel: "How we review",
  promiseCtaHref: "/how-we-review",
};