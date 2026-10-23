"use client";

import { useRouter } from "next/navigation";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import RoundupForm, { type RoundupDraft } from "../../roundupForm";
import { db } from "../../../lib/firebase";

export default function NewRoundup() {
  const router = useRouter();

  async function onSave(draft: RoundupDraft) {
    const ref = await addDoc(collection(db, "roundups"), {
      ...draft,
      href: `/${draft.category}/${draft.topic}/best-of`,
      updated: serverTimestamp(),
    });
    router.push(`/admin/roundups/${ref.id}`);
  }

  return <RoundupForm onSave={onSave} />;
}