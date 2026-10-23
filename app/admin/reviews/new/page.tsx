"use client";

import { useRouter } from "next/navigation";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import ReviewForm, { type ReviewDraft } from "../../reviewForm";
import { db } from "../../../lib/firebase";

function slugify(value: string) {
  return value.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

export default function NewReview() {
  const router = useRouter();

  async function onSave(draft: ReviewDraft) {
    const slug = slugify(draft.title);
    const ref = await addDoc(collection(db, "reviews"), {
      ...draft,
      slug,
      href: `/${draft.category}/${slug}`,
      updated: serverTimestamp(),
    });
    router.push(`/admin/reviews/${ref.id}`);
  }

  return <ReviewForm onSave={onSave} />;
}