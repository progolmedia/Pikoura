export type Subject = { n: string; title: string; blurb: string; href: string };
export type SidePick = { kicker: string; title: string; href: string };

export type CategoryPageData = {
  slug: string;
  label: string;
  /** Words after the comma, rendered in mint italic. */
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

export const HEALTH: CategoryPageData = {
  slug: "health",
  label: "Health",
  italic: "responsibly researched.",
  lede:
    "Clear, careful guidance for complex health decisions—from online care to at-home products.",
  summary: [
    "Make more informed decisions about your health and wellbeing. We research and compare leading health programs, services, and treatments to help you understand your options before you choose.",
    "From weight loss and hair loss solutions to men’s sexual health, testosterone, peptides and sermorelin, women’s hormone care, and longevity and NAD+ programs, our guides bring together key information, expert perspectives, pricing, features, and practical comparisons in one place.",
    "Explore trusted reviews, comparisons, and research designed to help you choose with confidence.",
  ],
  subjects: [
    { n: "01", title: "Weight Loss", blurb: "Programs, clinical access and ongoing support.", href: "/health/weight-loss" },
    { n: "02", title: "Hair Loss", blurb: "Treatments, plans and online providers.", href: "/health/hair-loss" },
    { n: "03", title: "Men’s Sexual Health", blurb: "Private care, treatments and practical guidance.", href: "/health/mens-sexual-health" },
    { n: "04", title: "Testosterone", blurb: "Programs, clinical access and ongoing support.", href: "/health/testosterone" },
    { n: "05", title: "Peptides & Sermorelin", blurb: "Treatments, plans and online providers.", href: "/health/peptides" },
    { n: "06", title: "Women’s Hormones", blurb: "Private care, treatments and practical guidance.", href: "/health/womens-hormones" },
    { n: "07", title: "Longevity & NAD+", blurb: "Programs, clinical access and ongoing support.", href: "/health/longevity" },
  ],
  feature: {
    kicker: "Weight loss",
    title: "7 best online weight loss programs",
    dek: "Compared for clinical quality, support, total cost and accessibility.",
    score: "4.8",
    image: "/images/categories/health.png",
    href: "/health/weight-loss-programs",
  },
  picks: [
    { kicker: "Review", title: "Modern Health review", href: "/health/modern-health" },
    { kicker: "Best of", title: "Best online hair loss treatments", href: "/health/hair-loss-treatments" },
    { kicker: "Best of", title: "The complete guide to men’s hormone care", href: "/health/mens-hormone-care" },
  ],
};