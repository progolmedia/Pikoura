import { collection, deleteDoc, doc, getDoc, getDocs, setDoc } from "firebase/firestore";
import { db } from "../firebase";
import { COL } from "../firestore/paths";
import { clean } from "../firestore/utils";
import type { AuthorDoc } from "../types";

export function blankAuthor(): AuthorDoc {
  return {
    slug: "",
    name: "",
    role: "",
    credentials: "",
    bio: "",
    photo: "",
    isReviewer: false,
    createdAt: 0,
    updatedAt: 0,
  };
}

export async function listAuthors(): Promise<AuthorDoc[]> {
  const snap = await getDocs(collection(db, COL.authors));
  return snap.docs.map((d) => d.data() as AuthorDoc).sort((a, b) => a.name.localeCompare(b.name));
}

export async function getAuthorDoc(slug: string): Promise<AuthorDoc | null> {
  const snap = await getDoc(doc(db, COL.authors, slug));
  return snap.exists() ? (snap.data() as AuthorDoc) : null;
}

export async function authorExists(slug: string) {
  return (await getDoc(doc(db, COL.authors, slug))).exists();
}

/** Tidies the form data, writes it, and returns exactly what was saved. */
export async function saveAuthor(input: AuthorDoc, isNew: boolean): Promise<AuthorDoc> {
  const t = Date.now();
  const next: AuthorDoc = {
    ...input,
    name: input.name.trim(),
    role: input.role.trim(),
    credentials: input.credentials?.trim() || undefined,
    bio: input.bio?.trim() || undefined,
    photo: input.photo || undefined,
    createdAt: isNew ? t : input.createdAt,
    updatedAt: t,
  };
  await setDoc(doc(db, COL.authors, input.slug), clean(next));
  return next;
}

export const deleteAuthor = (slug: string) => deleteDoc(doc(db, COL.authors, slug));