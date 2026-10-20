"use client";

import { useRouter } from "next/navigation";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import PostEditor, { type PostDraft } from "../../postEditor";
import { db } from "../../../lib/firebase";

function slugify(value: string) {
  return value.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

export default function NewPost() {
  const router = useRouter();

  async function onSave(draft: PostDraft) {
    const slug = slugify(draft.title);
    const ref = await addDoc(collection(db, "posts"), {
      ...draft,
      slug,
      href: `/${draft.category}/${slug}`,
      readTime: "5 min read",
      updated: serverTimestamp(),
    });
    router.push(`/admin/posts/${ref.id}`);
  }

  return <PostEditor onSave={onSave} />;
}