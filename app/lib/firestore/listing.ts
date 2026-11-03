import { collection, getDocs, limit, query, where } from "firebase/firestore";
import { db } from "../firebase";
import { COL } from "./paths";
import type { Article, ArticleDoc } from "../types";

/** Only what a card needs, so big pages don't travel to the browser. */
export function toCard(a: ArticleDoc): Article {
  return {
    href: a.href,
    category: a.category,
    title: a.title,
    excerpt: a.excerpt,
    image: a.image,
    imageAlt: a.imageAlt,
    readTime: a.readTime,
    author: a.author,
    rating: a.rating,
    updated: a.updated,
    badge: a.badge,
  };
}

/** Every published article, newest first. */
export async function listPublished(max = 200): Promise<ArticleDoc[]> {
  try {
    const snap = await getDocs(
      query(collection(db, COL.articles), where("status", "==", "published"), limit(max)),
    );
    return snap.docs
      .map((d) => d.data() as ArticleDoc)
      .sort((a, b) => (b.publishedAt ?? 0) - (a.publishedAt ?? 0));
  } catch {
    return [];
  }
}