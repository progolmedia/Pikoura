import {
  collection,
  deleteDoc,
  doc,
  getCountFromServer,
  getDoc,
  getDocs,
  query,
  setDoc,
  where,
} from "firebase/firestore";
import { db } from "../firebase";
import { COL } from "../firestore/paths";
import { clean, slugify } from "../firestore/utils";
import type { CategoryDoc } from "../types";

export function blankCategory(order: number): CategoryDoc {
  return {
    slug: "",
    title: "",
    description: "",
    href: "",
    image: "",
    order,
    visible: true,
    page: {
      slug: "",
      label: "",
      italic: "",
      lede: "",
      summary: [""],
      subjects: [],
      feature: { kicker: "", title: "", dek: "", score: "4.5", image: "", href: "" },
      picks: [],
    },
  };
}

export async function listAllCategories(): Promise<CategoryDoc[]> {
  const snap = await getDocs(collection(db, COL.categories));
  return snap.docs.map((d) => d.data() as CategoryDoc).sort((a, b) => a.order - b.order);
}

export async function getCategoryDoc(slug: string): Promise<CategoryDoc | null> {
  const snap = await getDoc(doc(db, COL.categories, slug));
  return snap.exists() ? (snap.data() as CategoryDoc) : null;
}

export async function categoryExists(slug: string) {
  return (await getDoc(doc(db, COL.categories, slug))).exists();
}

export async function articleCountInCategory(slug: string) {
  const snap = await getCountFromServer(
    query(collection(db, COL.articles), where("categorySlug", "==", slug)),
  );
  return snap.data().count;
}

/** Tidies the form data, writes it, and returns exactly what was saved. */
export async function saveCategory(cat: CategoryDoc): Promise<CategoryDoc> {
  const subjects = cat.page.subjects
    .filter((s) => s.title.trim())
    .map((s, i) => ({
      n: String(i + 1).padStart(2, "0"),
      title: s.title.trim(),
      blurb: s.blurb.trim(),
      href: s.href.trim() || `/${cat.slug}/${slugify(s.title)}`,
    }));

  const next: CategoryDoc = {
    ...cat,
    title: cat.title.trim(),
    description: cat.description.trim(),
    href: `/${cat.slug}`,
    page: {
      ...cat.page,
      slug: cat.slug,
      label: cat.title.trim(),
      summary: cat.page.summary.map((p) => p.trim()).filter(Boolean),
      subjects,
      picks: cat.page.picks.filter((p) => p.title.trim()),
    },
  };

  await setDoc(doc(db, COL.categories, cat.slug), clean(next));
  return next;
}

export const deleteCategory = (slug: string) => deleteDoc(doc(db, COL.categories, slug));