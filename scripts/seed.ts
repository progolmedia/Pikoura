import { readFileSync } from "node:fs";
import { initializeApp, cert } from "firebase-admin/app";
import { getFirestore } from "firebase-admin/firestore";
import { getAuth } from "firebase-admin/auth";

import { CATEGORIES } from "../app/lib/categories";
import { HEALTH_ARTICLES, EDITORS_PICKS } from "../app/lib/articles";
import { MAGAZINE_SECTIONS } from "../app/lib/sections";
import { NAV_LINKS, FOOTER_COLUMNS } from "../app/lib/navigation";
import { TRENDING } from "../app/lib/trending";
import { SITE_OFFER } from "../app/lib/site-offer";
import { HEALTH, GADGETS, BEAUTY, MEAL_DELIVERY, HOME_KITCHEN, DENTAL } from "../app/lib/category-pages";
import { MODERN_HEALTH } from "../app/lib/reviews";
import { WEIGHT_LOSS_BEST_OF } from "../app/lib/roundups";
import type { Article, ArticleDoc, CategoryDoc, HomepageConfig } from "../app/lib/types";

const ADMIN_EMAIL = process.env.ADMIN_EMAIL; // the account you created in the console
if (!ADMIN_EMAIL) throw new Error("Set ADMIN_EMAIL, e.g. ADMIN_EMAIL=you@mail.com");

const key = JSON.parse(readFileSync("scripts/serviceAccount.json", "utf8"));
initializeApp({ credential: cert(key) });
const db = getFirestore();
db.settings({ ignoreUndefinedProperties: true });

const t = Date.now();
const slugOf = (href: string) => href.split("/").filter(Boolean).pop()!;
const catOf = (href: string) => href.split("/").filter(Boolean)[0];

// ---- articles: collect every card, de-duplicate by slug (fields merge) ----
const articles = new Map<string, ArticleDoc>();
let n = 0;
function addArticle(a: Article, kind: ArticleDoc["kind"] = "guide") {
  const slug = slugOf(a.href);
  const next: ArticleDoc = {
    ...a,
    slug,
    kind,
    status: "published",
    categorySlug: catOf(a.href),
    createdAt: t,
    updatedAt: t,
    publishedAt: t - n++ * 60_000,
  };
  const prev = articles.get(slug);
  articles.set(slug, prev ? { ...next, ...prev } : next); // first one wins, gaps filled
}

[...EDITORS_PICKS, ...HEALTH_ARTICLES].forEach((a) => addArticle(a));
MAGAZINE_SECTIONS.forEach((s) => [s.lead, ...s.items].forEach((a) => addArticle(a)));

// the weight-loss roundup page data lives on the same doc as its card
const roundupSlug = "best-online-weight-loss-programs";
articles.set(roundupSlug, {
  ...articles.get(roundupSlug)!,
  kind: "roundup",
  subjectSlug: "weight-loss",
  roundupPage: WEIGHT_LOSS_BEST_OF,
});

// the Modern Health review
articles.set("modern-health", {
  slug: "modern-health",
  kind: "review",
  status: "published",
  categorySlug: "health",
  subjectSlug: "weight-loss",
  href: "/health/modern-health",
  category: "Weight loss · Review",
  title: "Modern Health review",
  excerpt: MODERN_HEALTH.dek,
  readTime: "8 min read",
  rating: Number(MODERN_HEALTH.score),
  reviewPage: MODERN_HEALTH,
  createdAt: t,
  updatedAt: t,
  publishedAt: t,
});

// ---- categories ----
const pages = [HEALTH, GADGETS, BEAUTY, MEAL_DELIVERY, HOME_KITCHEN, DENTAL];
const categories: CategoryDoc[] = CATEGORIES.map((c, i) => {
  const slug = catOf(c.href);
  return {
    ...c,
    slug,
    order: i + 1,
    visible: true,
    page: pages.find((p) => p.slug === slug)!,
  };
});

// ---- homepage ----
const homepage: HomepageConfig = {
  editorsPicks: EDITORS_PICKS.map((a) => slugOf(a.href)),
  healthArticles: HEALTH_ARTICLES.map((a) => slugOf(a.href)),
  magazineSections: MAGAZINE_SECTIONS.map(({ lead, items, ...s }) => ({
    ...s,
    leadSlug: slugOf(lead.href),
    itemSlugs: items.map((i) => slugOf(i.href)),
  })),
};

async function main() {
  const batch = db.batch();
  articles.forEach((a, slug) => batch.set(db.doc(`articles/${slug}`), a));
  categories.forEach((c) => batch.set(db.doc(`categories/${c.slug}`), c));
  batch.set(db.doc("settings/homepage"), homepage);
  batch.set(db.doc("settings/site"), {
    navLinks: NAV_LINKS,
    footerColumns: FOOTER_COLUMNS,
    trending: TRENDING,
  });
  batch.set(db.doc("settings/offer"), SITE_OFFER);

  // first admin
  const user = await getAuth().getUserByEmail(ADMIN_EMAIL!);
  batch.set(db.doc(`users/${user.uid}`), {
    uid: user.uid,
    email: user.email,
    name: user.displayName ?? "Admin",
    role: "admin",
    active: true,
    createdAt: t,
  });

  await batch.commit();
  console.log(`Seeded ${articles.size} articles, ${categories.length} categories.`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});