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

export const GADGETS: CategoryPageData = {
  slug: "gadgets",
  label: "Gadgets",
  italic: "quietly useful.",
  lede: "Devices tested for daily use, not just a spec sheet.",
  summary: [
    "We look at the gadgets people actually live with: audio, home security, wearables and the small tools that should disappear into a routine.",
    "Each guide compares setup, longevity, privacy and the real cost of owning it, then says who a product is for and who should skip it.",
    "Start with a topic below, or read the current recommendations.",
  ],
  subjects: [],
  feature: {
    kicker: "Audio",
    title: "The earbuds we would actually replace",
    dek: "Fit, call quality, battery and the cost of living with them for a year.",
    score: "4.6",
    image: "/images/categories/gadgets.png",
    href: "/gadgets",
  },
  picks: [],
};

export const BEAUTY: CategoryPageData = {
  slug: "beauty",
  label: "Beauty",
  italic: "without the noise.",
  lede: "Skincare and routines judged on ingredients, irritation and whether they earn a second bottle.",
  summary: [
    "Beauty coverage here is narrow on purpose. We review formulas people repurchase, not launch calendars.",
    "Guides cover serums, sunscreen, haircare and the routines that stay small.",
    "Pick a topic, then read how the current shortlist was scored.",
  ],
  subjects: [],
  feature: {
    kicker: "Skincare",
    title: "Serums that survive a full bottle",
    dek: "Texture, irritation, price per use and what the label actually promises.",
    score: "4.5",
    image: "/images/categories/beauty.png",
    href: "/beauty",
  },
  picks: [],
};

export const MEAL_DELIVERY: CategoryPageData = {
  slug: "meal-delivery",
  label: "Meal Delivery",
  italic: "for real weeks.",
  lede: "Prepared meals and kits compared on taste, labels, waste and what a week actually costs.",
  summary: [
    "Meal delivery only helps if it survives a busy week. We order, eat and track what gets finished.",
    "Guides cover prepared meals, kits and higher-protein plans, with portion size and cancellation terms called out plainly.",
    "Use the topics to narrow the kind of service, then read the current picks.",
  ],
  subjects: [],
  feature: {
    kicker: "Prepared meals",
    title: "The services worth a second box",
    dek: "Taste, sodium, packaging and the real weekly total.",
    score: "4.4",
    image: "/images/categories/meal-delivery.jpg",
    href: "/meal-delivery",
  },
  picks: [],
};

export const HOME_KITCHEN: CategoryPageData = {
  slug: "home-kitchen",
  label: "Home & Kitchen",
  italic: "built to stay.",
  lede: "Cookware, appliances and the few home tools that should still be here in five years.",
  summary: [
    "We test pieces you reach for on a weeknight: pans, kettles, storage and the appliances that replace a worse habit.",
    "Guides weigh heat, cleanup, repair and price against cheaper options that often do the same job.",
    "Choose a topic, then read what is worth buying again.",
  ],
  subjects: [],
  feature: {
    kicker: "Cookware",
    title: "The pan we reach for on a weeknight",
    dek: "Heat, weight, cleanup and whether it replaces a cheaper one.",
    score: "4.7",
    image: "/images/categories/home-kitchen.jpg",
    href: "/home-kitchen",
  },
  picks: [],
};

export const DENTAL: CategoryPageData = {
  slug: "dental",
  label: "Dental",
  italic: "kept simple.",
  lede: "Brushes, whitening and daily oral care compared on evidence, gentleness and a year of cost.",
  summary: [
    "Dental products are easy to overbuy. We focus on brushes, paste, whitening and the accessories that belong in a normal routine.",
    "Guides separate cosmetic claims from daily care, and note when a product is a comfort choice rather than a clinical one.",
    "Start with a topic, then read the current shortlist.",
  ],
  subjects: [],
  feature: {
    kicker: "Brushes",
    title: "Electric toothbrushes worth the refill cost",
    dek: "Cleaning feel, head price, noise and a year of ownership.",
    score: "4.6",
    image: "/images/categories/dental.png",
    href: "/dental",
  },
  picks: [],
};