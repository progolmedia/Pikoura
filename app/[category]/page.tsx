import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CategoryPage } from "../components/category/categoryPage";
import { getCategory } from "../lib/firestore";

export const revalidate = 60;

type Props = { params: Promise<{ category: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category } = await params;
  const cat = await getCategory(category);
  return cat ? { title: cat.title, description: cat.page.lede } : {};
}

export default async function Page({ params }: Props) {
  const { category } = await params;
  const cat = await getCategory(category);
  if (!cat || !cat.visible) notFound();
  return <CategoryPage data={cat.page} />;
}