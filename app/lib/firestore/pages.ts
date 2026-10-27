import { doc, getDoc } from "firebase/firestore";
import { db } from "../firebase";
import { COL } from "./paths";
import type { PageDoc } from "../types";

export async function getPublishedPage(slug: string): Promise<PageDoc | null> {
  try {
    const snap = await getDoc(doc(db, COL.pages, slug));
    const page = snap.exists() ? (snap.data() as PageDoc) : null;
    return page && page.status === "published" ? page : null;
  } catch {
    return null;
  }
}