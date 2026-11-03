import { cache } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CategoryPage } from "../components/category/categoryPage";
import { StaticPage } from "../components/page/staticPage";
import { getCategory, getPublishedPage, listPublishedByCategory, toCard } from "../lib/firestore";

export const revalidate = 60;

type Props = { params: Promise<{ category: string }> };

const load = cache(async (slug: string) => {
  const cat = await getCategory(slug);
  if (cat && cat.visible) return { type: "category" as const, cat };
  const page = await getPublishedPage(slug);
  return page ? { type: "page" as const, page } : null;
});

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category } = await params;
  const found = await load(category);
  if (!found) return {};
  return found.type === "category"
    ? { title: found.cat.title, description: found.cat.page.lede }
    : { title: found.page.title, description: found.page.description };
}

export default async function Page({ params }: Props) {
  const { category } = await params;
  const found = await load(category);
  if (!found) notFound();

  if (found.type === "page") return <StaticPage page={found.page} />;

  const articles = await listPublishedByCategory(category);
  const counts: Record<string, number> = {};
  for (const a of articles) {
    if (a.subjectSlug) counts[a.subjectSlug] = (counts[a.subjectSlug] ?? 0) + 1;
  }

  return (
    <CategoryPage data={found.cat.page} latest={articles.slice(0, 6).map(toCard)} counts={counts} />
  );
}