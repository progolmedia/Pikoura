import { collection, doc, getDoc, getDocs, query, where } from "firebase/firestore";
import { db } from "../firebase";
import { COL } from "./paths";
import type { ArticleDoc, ArticleKind } from "../types";

/** Any status. Admin use (rules only allow staff to read non-published). */
export async function getArticle(slug: string): Promise<ArticleDoc | null> {
  try {
    const snap = await getDoc(doc(db, COL.articles, slug));
    return snap.exists() ? (snap.data() as ArticleDoc) : null;
  } catch {
    return null; // permission-denied for drafts when signed out
  }
}

export async function getPublishedArticle(slug: string) {
  const article = await getArticle(slug);
  return article && article.status === "published" ? article : null;
}

/** Keeps the order you pass in, silently skips missing/unpublished. */
export async function getArticlesBySlugs(slugs: string[]): Promise<ArticleDoc[]> {
  const found = await Promise.all(slugs.map(getPublishedArticle));
  return found.filter((a): a is ArticleDoc => a !== null);
}

export async function listPublishedByCategory(
  categorySlug: string,
  kind?: ArticleKind,
): Promise<ArticleDoc[]> {
  const snap = await getDocs(
    query(
      collection(db, COL.articles),
      where("status", "==", "published"),
      where("categorySlug", "==", categorySlug),
    ),
  );
  return snap.docs
    .map((d) => d.data() as ArticleDoc)
    .filter((a) => !kind || a.kind === kind)
    .sort((a, b) => (b.publishedAt ?? 0) - (a.publishedAt ?? 0));
}