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