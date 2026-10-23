"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { doc, getDoc, serverTimestamp, updateDoc } from "firebase/firestore";
import ReviewForm, { type ReviewDraft } from "../../reviewForm";
import { db } from "../../../lib/firebase";

export default function EditReview() {
  const { id } = useParams<{ id: string }>();
  const [initial, setInitial] = useState<ReviewDraft | null>(null);

  useEffect(() => {
    getDoc(doc(db, "reviews", id)).then((snap) => {
      if (snap.exists()) setInitial(snap.data() as ReviewDraft);
    });
  }, [id]);

  async function onSave(draft: ReviewDraft) {
    const current = await getDoc(doc(db, "reviews", id));
    const href = current.data()?.href;
    await updateDoc(doc(db, "reviews", id), { ...draft, href, updated: serverTimestamp() });
  }

  if (!initial) return <p className="px-6 py-10 text-sm text-subtle">Loading…</p>;
  return <ReviewForm initial={initial} onSave={onSave} />;
}