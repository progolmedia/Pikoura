import type { Article } from "../lib/types";

/** First item is the large featured article, the rest go in the side list. */
export const EDITORS_PICKS: Article[] = [
  {
    href: "/health/best-online-weight-loss-programs",
    category: "Health · Weight loss",
    title: "The best online weight loss programs, tested and compared",
    excerpt:
      "We evaluated clinical access, ongoing support, pricing and transparency to find the services that deliver responsible, sustainable care.",
    image: "/images/articles/weight-loss.jpg",
    imageAlt: "Woman in a calm, neutral wellness setting",
    readTime: "14 min read",
    rating: 4.8,
    updated: "Updated Oct. 2026",
    badge: "Editor's pick",
  },
  {
    href: "/gadgets/smart-home-devices-worth-adding",
    category: "Gadgets · Review",
    title: "The smart home devices that are actually worth adding",
    image: "/images/articles/smart-home.jpg",
    readTime: "8 min read",
    author: "By The Brief team",
  },
  {
    href: "/beauty/beauty-devices-for-your-routine",
    category: "Beauty · Review",
    title: "Seven beauty devices that earned a place in our routine",
    image: "/images/articles/beauty-devices.jpg",
    readTime: "10 min read",
    author: "By The Brief team",
  },
  {
    href: "/meal-delivery/services-for-every-week",
    category: "Nutrition · Review",
    title: "Meal delivery services for every kind of week",
    image: "/images/articles/meal-delivery.jpg",
    readTime: "12 min read",
    author: "By The Brief team",
  },
];