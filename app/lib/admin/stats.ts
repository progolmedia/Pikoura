import {
  collection,
  getCountFromServer,
  getDocs,
  limit,
  orderBy,
  query,
  where,
  type QueryConstraint,
} from "firebase/firestore";
import { db } from "../firebase";
import { COL } from "../firestore/paths";
import type { ArticleDoc } from "../types";

async function count(col: string, ...constraints: QueryConstraint[]) {
  const snap = await getCountFromServer(query(collection(db, col), ...constraints));
  return snap.data().count;
}

export interface DashboardStats {
  published: number;
  drafts: number;
  scheduled: number;
  reviews: number;
  roundups: number;
  guides: number;
  categories: number;
  subscribers: number;
}

export async function getDashboardStats(): Promise<DashboardStats> {
  const [published, drafts, scheduled, reviews, roundups, guides, categories, subscribers] =
    await Promise.all([
      count(COL.articles, where("status", "==", "published")),
      count(COL.articles, where("status", "==", "draft")),
      count(COL.articles, where("status", "==", "scheduled")),
      count(COL.articles, where("kind", "==", "review")),
      count(COL.articles, where("kind", "==", "roundup")),
      count(COL.articles, where("kind", "==", "guide")),
      count(COL.categories),
      count(COL.subscribers),
    ]);

  return { published, drafts, scheduled, reviews, roundups, guides, categories, subscribers };
}

export async function getRecentArticles(n = 8): Promise<ArticleDoc[]> {
  const snap = await getDocs(
    query(collection(db, COL.articles), orderBy("updatedAt", "desc"), limit(n)),
  );
  return snap.docs.map((d) => d.data() as ArticleDoc);
}