"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { doc, getDoc, serverTimestamp, updateDoc } from "firebase/firestore";
import PostEditor, { type PostDraft } from "../../postEditor";
import { db } from "../../../lib/firebase";

export default function EditPost() {
  const { id } = useParams<{ id: string }>();
  const [initial, setInitial] = useState<PostDraft | null>(null);

  useEffect(() => {
    getDoc(doc(db, "posts", id)).then((snap) => {
      if (snap.exists()) setInitial(snap.data() as PostDraft);
    });
  }, [id]);

  async function onSave(draft: PostDraft) {
    await updateDoc(doc(db, "posts", id), { ...draft, updated: serverTimestamp() });
  }

  if (!initial) return <p className="px-6 py-10 text-sm text-subtle">Loading…</p>;
  return <PostEditor initial={initial} onSave={onSave} />;
}