import type { MagazineSectionData, Quote } from "../lib/types";

const EDITORIAL_QUOTE: Quote = {
  text: "We recommend less, so every recommendation can mean more.",
  author: "— The Brief editorial team",
};

const LEAD_EXCERPT =
  "Our editors filter the noise, compare the details and explain what is genuinely worth your attention.";

export const MAGAZINE_SECTIONS: MagazineSectionData[] = [
  {
    id: "gadgets",
    eyebrow: "Technology, considered",
    title: "Gadgets",
    index: "03",
    href: "/gadgets",
    accent: "blue",
    lead: {
      href: "/gadgets/smart-security-systems",
      category: "Tested & reviewed",
      title: "The smart security systems that make a home feel simpler—not busier",
      excerpt: LEAD_EXCERPT,
      image: "/images/articles/smart-home.jpg",
      imageAlt: "A laptop, headphones, camera and plant on a white desk",
      readTime: "12 min read",
      badge: "The Brief edit",
      ctaLabel: "Read our findings",
    },
    items: [
      {
        href: "/gadgets/kitchen-gadgets",
        category: "Best of 2026",
        title: "Kitchen gadgets worth the counter space",
        readTime: "12 min read",
        updated: "Updated this month",
      },
      {
        href: "/gadgets/car-tech",
        category: "Practical guide",
        title: "The best car tech for a calmer drive",
        readTime: "9 min read",
        updated: "Updated this month",
      },
    ],
    quote: EDITORIAL_QUOTE,
  },
  {
    id: "beauty",
    eyebrow: "Routines, refined",
    title: "Beauty",
    index: "04",
    href: "/beauty",
    accent: "rose",
    mirrored: true,
    bordered: true,
    lead: {
      href: "/beauty/skincare-tools",
      category: "Tested & reviewed",
      title: "High-performance skincare tools, tested beyond the first impression",
      excerpt: LEAD_EXCERPT,
      image: "/images/articles/beauty-devices.jpg",
      imageAlt: "Beauty devices and products on a pink background",
      readTime: "10 min read",
      badge: "The Brief edit",
      ctaLabel: "Read our findings",
    },
    items: [
      {
        href: "/beauty/hair-styling-tools",
        category: "Best of 2026",
        title: "Our edit of modern hair styling tools",
        readTime: "12 min read",
        updated: "Updated this month",
      },
      {
        href: "/beauty/grooming-essentials",
        category: "Practical guide",
        title: "The grooming essentials that deliver",
        readTime: "9 min read",
        updated: "Updated this month",
      },
    ],
    quote: EDITORIAL_QUOTE,
  },
  {
    id: "meal-delivery",
    eyebrow: "Dinner, solved",
    title: "Meal delivery",
    index: "05",
    href: "/meal-delivery",
    accent: "orange",
    bordered: true,
    lead: {
      href: "/meal-delivery/prepared-meal-services",
      category: "Tested & reviewed",
      title: "The best prepared meal services for quality, convenience and real value",
      excerpt: LEAD_EXCERPT,
      image: "/images/articles/meal-delivery.jpg",
      imageAlt: "Plates of prepared meals seen from above",
      readTime: "12 min read",
      badge: "The Brief edit",
      ctaLabel: "Read our findings",
    },
    items: [
      {
        href: "/meal-delivery/meal-kits",
        category: "Best of 2026",
        title: "Meal kits compared for every schedule",
        readTime: "12 min read",
        updated: "Updated this month",
      },
      {
        href: "/meal-delivery/nutrition-claims",
        category: "Practical guide",
        title: "How to read nutrition claims clearly",
        readTime: "9 min read",
        updated: "Updated this month",
      },
    ],
    quote: EDITORIAL_QUOTE,
  },
];