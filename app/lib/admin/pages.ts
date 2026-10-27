import { collection, deleteDoc, doc, getDoc, getDocs, setDoc } from "firebase/firestore";
import { db } from "../firebase";
import { COL } from "../firestore/paths";
import { clean } from "../firestore/utils";
import { sanitizeHtml } from "./sanitize";
import type { PageDoc } from "../types";

/** The pages your footer, hero and homepage already link to. */
export const STARTER_PAGES = [
  { slug: "how-we-review", title: "How we review" },
  { slug: "editorial-policy", title: "Editorial policy" },
  { slug: "affiliate-disclosure", title: "Affiliate disclosure" },
  { slug: "medical-review", title: "Medical review" },
  { slug: "corrections-policy", title: "Corrections policy" },
  { slug: "about", title: "About" },
  { slug: "contact", title: "Contact" },
  { slug: "privacy", title: "Privacy policy" },
];

export function blankPage(): PageDoc {
  return {
    slug: "",
    title: "",
    status: "draft",
    bodyHtml: "",
    description: "",
    createdAt: 0,
    updatedAt: 0,
  };
}

export async function listPages(): Promise<PageDoc[]> {
  const snap = await getDocs(collection(db, COL.pages));
  return snap.docs.map((d) => d.data() as PageDoc).sort((a, b) => a.title.localeCompare(b.title));
}

export async function getPageDoc(slug: string): Promise<PageDoc | null> {
  const snap = await getDoc(doc(db, COL.pages, slug));
  return snap.exists() ? (snap.data() as PageDoc) : null;
}

export async function pageExists(slug: string) {
  return (await getDoc(doc(db, COL.pages, slug))).exists();
}

/** Tidies the form data, writes it, and returns exactly what was saved. */
export async function savePage(input: PageDoc, isNew: boolean): Promise<PageDoc> {
  const t = Date.now();
  const next: PageDoc = {
    ...input,
    title: input.title.trim(),
    bodyHtml: sanitizeHtml(input.bodyHtml),
    description: input.description?.trim() || undefined,
    createdAt: isNew ? t : input.createdAt,
    updatedAt: t,
    publishedAt: input.status === "published" ? (input.publishedAt ?? t) : input.publishedAt,
  };
  await setDoc(doc(db, COL.pages, input.slug), clean(next));
  return next;
}

export const deletePage = (slug: string) => deleteDoc(doc(db, COL.pages, slug));

/** Creates the standard pages that don't exist yet, as drafts. Returns how many. */
export async function createStarterPages(): Promise<number> {
  let created = 0;
  for (const p of STARTER_PAGES) {
    if (await pageExists(p.slug)) continue;
    const t = Date.now();
    const page: PageDoc = {
      slug: p.slug,
      title: p.title,
      status: "draft",
      bodyHtml: "<p>Write this page, then switch it to Published.</p>",
      createdAt: t,
      updatedAt: t,
    };
    await setDoc(doc(db, COL.pages, p.slug), clean(page));
    created++;
  }
  return created;
}