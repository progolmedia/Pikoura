import type { MetadataRoute } from "next";
import { collection, getDocs, query, where } from "firebase/firestore";
import { db } from "./lib/firebase";

// The one address Google should use. Everything below is built from it.
const SITE_URL = "https://www.pikoura.com";

// rebuilt at most once an hour
export const revalidate = 3600;

interface Row {
  slug: string;
  updatedAt?: number;
  categorySlug?: string;
}

async function read(name: string, field: string, value: string | boolean): Promise<Row[]> {
  try {
    const snap = await getDocs(query(collection(db, name), where(field, "==", value)));
    return snap.docs.map((d) => d.data() as Row);
  } catch {
    return [];
  }
}

const date = (ms?: number) => (ms ? new Date(ms) : undefined);

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [articles, pages, categories] = await Promise.all([
    read("articles", "status", "published"),
    read("pages", "status", "published"),
    read("categories", "visible", true),
  ]);

  const newest = (rows: Row[]) => {
    const times = rows.map((r) => r.updatedAt ?? 0);
    return times.length > 0 ? date(Math.max(...times)) : undefined;
  };

  const categorySlugs = new Set(categories.map((c) => c.slug));

  return [
    { url: SITE_URL, lastModified: newest(articles) },
    ...categories.map((c) => ({
      url: `${SITE_URL}/${c.slug}`,
      lastModified: newest(articles.filter((a) => a.categorySlug === c.slug)),
    })),
    ...articles.map((a) => ({
      url: `${SITE_URL}/${a.categorySlug}/${a.slug}`,
      lastModified: date(a.updatedAt),
    })),
    // a page that shares its address with a category is skipped, since the category wins
    ...pages
      .filter((p) => !categorySlugs.has(p.slug))
      .map((p) => ({
        url: `${SITE_URL}/${p.slug}`,
        lastModified: date(p.updatedAt),
      })),
  ];
}