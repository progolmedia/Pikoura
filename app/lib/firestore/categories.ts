import { collection, doc, getDoc, getDocs, query, where } from "firebase/firestore";
import { db } from "../firebase";
import { COL } from "./paths";
import type { CategoryDoc } from "../types";

export async function listCategories(): Promise<CategoryDoc[]> {
  const snap = await getDocs(
    query(collection(db, COL.categories), where("visible", "==", true)),
  );
  return snap.docs
    .map((d) => d.data() as CategoryDoc)
    .sort((a, b) => a.order - b.order);
}

export async function getCategory(slug: string): Promise<CategoryDoc | null> {
  try {
    const snap = await getDoc(doc(db, COL.categories, slug));
    return snap.exists() ? (snap.data() as CategoryDoc) : null;
  } catch {
    return null;
  }
}
/**
 * Slugs of the categories that have at least one published article, or null if the read
 * fails (callers then hide nothing). An empty category page is "little to no content" to
 * AdSense, so menus and the homepage leave those out until something is published.
 */
export async function categoriesWithArticles(): Promise<Set<string> | null> {
  try {
    const snap = await getDocs(
      query(collection(db, COL.articles), where("status", "==", "published")),
    );
    return new Set(snap.docs.map((d) => (d.data() as { categorySlug?: string }).categorySlug ?? ""));
  } catch {
    return null;
  }
}
