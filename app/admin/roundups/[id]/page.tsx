"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { doc, getDoc, serverTimestamp, updateDoc } from "firebase/firestore";
import RoundupForm, { type RoundupDraft } from "../../roundupForm";
import { db } from "../../../lib/firebase";

export default function EditRoundup() {
  const { id } = useParams<{ id: string }>();
  const [initial, setInitial] = useState<RoundupDraft | null>(null);

  useEffect(() => {
    getDoc(doc(db, "roundups", id)).then((snap) => {
      if (snap.exists()) setInitial(snap.data() as RoundupDraft);
    });
  }, [id]);

  async function onSave(draft: RoundupDraft) {
    await updateDoc(doc(db, "roundups", id), {
      ...draft,
      href: `/${draft.category}/${draft.topic}/best-of`,
      updated: serverTimestamp(),
    });
  }

  if (!initial) return <p className="px-6 py-10 text-sm text-subtle">Loading…</p>;
  return <RoundupForm initial={initial} onSave={onSave} />;
}