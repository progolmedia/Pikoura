export type Crumb = { label: string; href: string };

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
  /** Sage row in the table and the colored rail on the card. */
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
  author: { initials: string; name: string; role: string };
  reviewer: { initials: string; label: string; team: string };
  evaluated: string;
  picks: RoundupPick[];
};

export const WEIGHT_LOSS_BEST_OF: RoundupPageData = {
  crumbs: [
    { label: "Home", href: "/" },
    { label: "Health", href: "/health" },
    { label: "Weight Loss", href: "/health/weight-loss" },
    { label: "Best of", href: "/health/weight-loss/best-of" },
  ],
  updated: "Updated October 21, 2026",
  summaryTitle: "Weight Loss Category Summary",
  summaryHeading: "Weight Loss",
  summary: [
    "Explore your options for weight loss with research-based guides, comparisons, and reviews of leading programs and services. We break down what each option offers, including pricing, features, treatment approaches, and key considerations, so you can better understand the choices available to you.",
    "From medical weight management and online programs to GLP-1-related services, our coverage helps you compare providers and find options that align with your needs and goals.",
    "Explore the latest weight loss programs, reviews, and comparisons, and make your next decision with confidence.",
  ],
  title: "7 best online weight loss programs",
  titleItalic: "for 2026",
  dek: "We compared clinical quality, support, total monthly cost and user experience to find the strongest options for different needs.",
  author: { initials: "AM", name: "Alex Morgan", role: "Senior Health Editor" },
  reviewer: { initials: "ER", label: "Expert reviewed", team: "Clinical review team" },
  evaluated: "21 services evaluated",
  picks: [
    {
      rank: 1,
      name: "Modern Health",
      kind: "Online program",
      score: "4.8",
      bestFor: "Best overall",
      price: "$99/mo",
      visitHref: "https://example.com",
      reviewHref: "/health/modern-health",
      monogram: "M",
      eyebrow: "Online weight management",
      summary:
        "Modern Health offers a polished care experience with clear access to support and a thoughtful approach to sustainable progress.",
      reasons: ["Accessible support", "Clear pricing", "Strong user experience"],
      featured: true,
      badge: "Best overall",
    },
    {
      rank: 2,
      name: "WellPath",
      kind: "Online program",
      score: "4.6",
      bestFor: "Personalized support",
      price: "$129/mo",
      visitHref: "https://example.com",
      reviewHref: "/health/wellpath",
      monogram: "W",
      eyebrow: "Online weight management",
      summary:
        "WellPath offers a polished care experience with clear access to support and a thoughtful approach to sustainable progress.",
      reasons: ["Accessible support", "Clear pricing", "Strong user experience"],
    },
    {
      rank: 3,
      name: "Form Health",
      kind: "Online program",
      score: "4.5",
      bestFor: "Clinical depth",
      price: "$199/mo",
      visitHref: "https://example.com",
      reviewHref: "/health/form-health",
      monogram: "F",
      eyebrow: "Online weight management",
      summary:
        "Form Health offers a polished care experience with clear access to support and a thoughtful approach to sustainable progress.",
      reasons: ["Accessible support", "Clear pricing", "Strong user experience"],
    },
    {
      rank: 4,
      name: "CareHouse",
      kind: "Online program",
      score: "4.3",
      bestFor: "Simple experience",
      price: "$89/mo",
      visitHref: "https://example.com",
      reviewHref: "/health/carehouse",
      monogram: "C",
      eyebrow: "Online weight management",
      summary:
        "CareHouse keeps the path short: a simple plan, plain pricing, and support that stays easy to reach.",
      reasons: ["Low friction", "Clear pricing", "Easy to start"],
    },
  ],
};