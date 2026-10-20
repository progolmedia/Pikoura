"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { collection, deleteDoc, doc, onSnapshot, orderBy, query } from "firebase/firestore";
import { db } from "../../lib/firebase";

type Post = { id: string; title: string; href: string; category: string; editorsPick: boolean };

export default function PostsAdmin() {
  const q = (useSearchParams().get("q") ?? "").toLowerCase();
  const [posts, setPosts] = useState<Post[]>([]);

  useEffect(() => {
    return onSnapshot(query(collection(db, "posts"), orderBy("updated", "desc")), (snap) => {
      setPosts(snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<Post, "id">) })));
    });
  }, []);

  const shown = posts.filter((post) => post.title.toLowerCase().includes(q));

  return (
    <div>
      <div className="flex items-end justify-between gap-4">
        <div>
          <p className="text-[11px] font-bold tracking-[0.14em] uppercase">Stories</p>
          <h1 className="pt-2 font-serif text-4xl">Posts</h1>
        </div>
        <Link href="/admin/posts/new" className="bg-ink px-4 py-2 text-xs font-bold tracking-wide text-paper uppercase">
          New post
        </Link>
      </div>

      <ul className="mt-8 divide-y divide-line border-t border-line">
        {shown.map((post) => (
          <li key={post.id} className="flex flex-wrap items-center justify-between gap-3 py-4">
            <div>
              <Link href={`/admin/posts/${post.id}`} className="text-sm hover:underline">
                {post.title}
              </Link>
              <p className="pt-1 text-xs text-subtle">
                {post.category}
                {post.editorsPick ? " · Editor's pick" : ""}
              </p>
            </div>
            <button
              type="button"
              onClick={() => deleteDoc(doc(db, "posts", post.id))}
              className="border border-line px-3 py-2 text-xs"
            >
              Delete
            </button>
          </li>
        ))}
        {shown.length === 0 && <li className="py-6 text-sm text-subtle">No posts yet.</li>}
      </ul>
    </div>
  );
}