import { collection, getDocs, limit, query, where } from "firebase/firestore";
import { db } from "../firebase";
import { COL } from "./paths";
import type { ArticleDoc } from "../types";

export type SearchKind = "review" | "comparison" | "best-of" | "guide";

export interface SearchItem {
  title: string;
  href: string;
  kind: SearchKind;
  label: string;
  category: string;
  at: number;
}

const LABELS: Record<SearchKind, string> = {
  review: "Review",
  "best-of": "Best of",
  comparison: "Comparison",
  guide: "Guide",
};

export async function getSearchIndex(): Promise<SearchItem[]> {
  const snap = await getDocs(
    query(collection(db, COL.articles), where("status", "==", "published"), limit(300)),
  );

  return snap.docs
    .map((d) => d.data() as ArticleDoc)
    .map((a): SearchItem => {
      const kind: SearchKind =
        a.kind === "review"
          ? "review"
          : a.kind === "roundup"
            ? "best-of"
            : a.category.toLowerCase().includes("comparison")
              ? "comparison"
              : "guide";
      return {
        title: a.title,
        href: `/${a.categorySlug}/${a.slug}`,
        kind,
        label: LABELS[kind],
        category: a.category,
        at: a.publishedAt ?? 0,
      };
    })
    .sort((x, y) => y.at - x.at);
}