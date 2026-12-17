import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  setDoc,
} from "firebase/firestore";
import { db } from "../firebase";
import { COL } from "../firestore/paths";
import { clean } from "../firestore/utils";
import { sanitizeHtml } from "./sanitize";
import { blankReviewPage, blankRoundupPage } from "./pageDefaults";
import { tidyReview, tidyRoundup } from "./pageTidy";
import type { ArticleDoc, ArticleKind } from "../types";

export function blankArticle(kind: ArticleKind = "guide"): ArticleDoc {
  return {
    slug: "",
    kind,
    status: "draft",
    categorySlug: "",
    subjectSlug: "",
    href: "",
    category: "",
    title: "",
    excerpt: "",
    image: "",
    imageAlt: "",
    readTime: "",
    author: "",
    badge: "",
    ctaLabel: "",
    bodyHtml: "",
    seo: { title: "", description: "", ogImage: "" },
    reviewPage: kind === "review" ? blankReviewPage() : undefined,
    roundupPage: kind === "roundup" ? blankRoundupPage() : undefined,
    createdAt: 0,
    updatedAt: 0,
  };
}

export async function listArticles(): Promise<ArticleDoc[]> {
  const snap = await getDocs(
    query(collection(db, COL.articles), orderBy("updatedAt", "desc"), limit(300)),
  );
  return snap.docs.map((d) => d.data() as ArticleDoc);
}

export async function getArticleDoc(slug: string): Promise<ArticleDoc | null> {
  const snap = await getDoc(doc(db, COL.articles, slug));
  return snap.exists() ? (snap.data() as ArticleDoc) : null;
}

export async function articleExists(slug: string) {
  return (await getDoc(doc(db, COL.articles, slug))).exists();
}

export function estimateReadTime(html: string) {
  const words = html.replace(/<[^>]*>/g, " ").trim().split(/\s+/).filter(Boolean).length;
  return `${Math.max(1, Math.round(words / 200))} min read`;
}

interface SaveOptions {
  isNew: boolean;
  uid: string;
  canPublish: boolean;
  categoryTitle: string;
}

/** Tidies the form data, writes it, and returns exactly what was saved. */
export async function saveArticle(
  input: ArticleDoc,
  { isNew, uid, canPublish, categoryTitle }: SaveOptions,
): Promise<ArticleDoc> {
  const t = Date.now();
  const when = new Date(t);
  const status = canPublish ? input.status : "draft";
  const href = `/${input.categorySlug}/${input.slug}`;

  const ctx = {
    href,
    categorySlug: input.categorySlug,
    categoryTitle,
    updatedLabel: `Updated ${when.toLocaleDateString("en-US", {
      month: "long",
      day: "numeric",
      year: "numeric",
    })}`,
  };

  const bodyHtml =
    input.kind === "guide" && input.bodyHtml ? sanitizeHtml(input.bodyHtml) : undefined;
  const reviewPage =
    input.kind === "review" && input.reviewPage ? tidyReview(input.reviewPage, ctx) : undefined;
  const roundupPage =
    input.kind === "roundup" && input.roundupPage
      ? tidyRoundup(input.roundupPage, ctx)
      : undefined;

  const seo = {
    title: input.seo?.title?.trim() || undefined,
    description: input.seo?.description?.trim() || undefined,
    ogImage: input.seo?.ogImage?.trim() || undefined,
  };

  const next: ArticleDoc = {
    ...input,
    title: input.title.trim(),
    href,
    category: input.category.trim() || input.categorySlug,
    excerpt: input.excerpt?.trim() || undefined,
    image: input.image || undefined,
    imageAlt: input.imageAlt?.trim() || undefined,
    badge: input.badge?.trim() || undefined,
    author: input.author?.trim() || undefined,
    ctaLabel: input.ctaLabel?.trim() || undefined,
    subjectSlug: input.subjectSlug || undefined,
    calculator: input.calculator || undefined,
    readTime: input.readTime.trim() || (bodyHtml ? estimateReadTime(bodyHtml) : "5 min read"),
    bodyHtml,
    reviewPage,
    roundupPage,
    rating: reviewPage ? Number(reviewPage.score) : input.rating,
    seo: Object.values(seo).some(Boolean) ? seo : undefined,
    status,
    authorUid: isNew ? uid : input.authorUid,
    createdAt: isNew ? t : input.createdAt,
    updatedAt: t,
    updated: `Updated ${when.toLocaleDateString("en-US", { month: "long", year: "numeric" })}`,
    publishedAt: status === "published" ? (input.publishedAt ?? t) : input.publishedAt,
  };

  await setDoc(doc(db, COL.articles, input.slug), clean(next));
  return next;
}

export const deleteArticle = (slug: string) => deleteDoc(doc(db, COL.articles, slug));

/** Makes a draft copy and returns the new slug. */
export async function duplicateArticle(src: ArticleDoc, uid: string): Promise<string> {
  let slug = `${src.slug}-copy`;
  let n = 2;
  while (await articleExists(slug)) slug = `${src.slug}-copy-${n++}`;

  const t = Date.now();
  const copy: ArticleDoc = {
    ...src,
    slug,
    href: `/${src.categorySlug}/${slug}`,
    title: `Copy of ${src.title}`,
    status: "draft",
    authorUid: uid,
    createdAt: t,
    updatedAt: t,
    publishedAt: undefined,
  };
  await setDoc(doc(db, COL.articles, slug), clean(copy));
  return slug;
}