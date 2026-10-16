export interface TrendingItem {
  text: string;
  href: string;
}

/** Headlines that scroll in the Trending bar. Replace with Firebase data later. */
export const TRENDING: TrendingItem[] = [
  {
    text: "Two well-regarded online programs, compared on clinical access, support, price and overall experience.",
    href: "/health/weight-loss-programs",
  },
  {
    text: "The smart security systems that make a home feel simpler—not busier.",
    href: "/gadgets/smart-security-systems",
  },
  {
    text: "The best prepared meal services for quality, convenience and real value.",
    href: "/meal-delivery/prepared-meal-services",
  },
];