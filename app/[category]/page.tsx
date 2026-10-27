import { cache } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CategoryPage } from "../components/category/categoryPage";
import { StaticPage } from "../components/page/staticPage";
import { getCategory, getPublishedPage } from "../lib/firestore";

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

  return found.type === "category" ? (
    <CategoryPage data={found.cat.page} />
  ) : (
    <StaticPage page={found.page} />
  );
}