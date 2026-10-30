export const COL = {
  users: "users",
  categories: "categories",
  articles: "articles",
  settings: "settings",
  subscribers: "subscribers",
  media: "media",
  offers: "offers",
  pages: "pages",
  authors: "authors",
} as const;

/** Documents inside the "settings" collection. */
export const SETTINGS = {
  site: "site",
  offer: "offer",
  homepage: "homepage",
} as const;