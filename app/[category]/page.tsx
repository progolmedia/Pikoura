import { cache } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CategoryPage } from "../components/category/categoryPage";
import { StaticPage } from "../components/page/staticPage";
import { getCategory, getPublishedPage, listPublishedByCategory, toCard } from "../lib/firestore";
import { shareMetadata, textExcerpt } from "../lib/seo";
import { DEFAULT_PAGES } from "../lib/defaultPages";

export const revalidate = 60;

type Props = { params: Promise<{ category: string }> };

const articlesIn = cache((slug: string) => listPublishedByCategory(slug));

const load = cache(async (slug: string) => {
  const cat = await getCategory(slug);
  if (cat && cat.visible) return { type: "category" as const, cat };
  // a page written in the admin wins; otherwise a built-in page such as /terms
  const page = (await getPublishedPage(slug)) ?? DEFAULT_PAGES[slug] ?? null;
  return page ? { type: "page" as const, page } : null;
});

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category } = await params;
  const found = await load(category);
  if (!found) return {};

  if (found.type === "category") {
    const { cat } = found;
    const meta = shareMetadata({
      title: cat.title,
      description: cat.page.lede,
      path: `/${cat.slug}`,
      image: cat.image || cat.page.feature?.image,
    });
    // a category with no published articles yet is kept out of search results
    const articles = await articlesIn(category);
    return articles.length === 0 ? { ...meta, robots: { index: false, follow: true } } : meta;
  }

  const { page } = found;
  return shareMetadata({
    title: page.title,
    // a page with no description written uses the start of its own text
    description: page.description?.trim() || textExcerpt(page.bodyHtml),
    path: `/${page.slug}`,
  });
}

export default async function Page({ params }: Props) {
  const { category } = await params;
  const found = await load(category);
  if (!found) notFound();

  if (found.type === "page") return <StaticPage page={found.page} />;

  const articles = await articlesIn(category);
  const counts: Record<string, number> = {};
  for (const a of articles) {
    if (a.subjectSlug) counts[a.subjectSlug] = (counts[a.subjectSlug] ?? 0) + 1;
  }

  return (
    <CategoryPage data={found.cat.page} latest={articles.slice(0, 6).map(toCard)} counts={counts} />
  );
}