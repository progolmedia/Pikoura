"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  orderBy,
  query,
  updateDoc,
} from "firebase/firestore";
import { db } from "../../lib/firebase";

type Post = { id: string; title: string; href: string; category: string };
type Item = { id: string; text: string; href: string; postId: string; order: number };

export default function TrendingAdmin() {
  const q = (useSearchParams().get("q") ?? "").toLowerCase();
  const [posts, setPosts] = useState<Post[]>([]);
  const [items, setItems] = useState<Item[]>([]);

  useEffect(() => {
    const postsUnsub = onSnapshot(query(collection(db, "posts"), orderBy("updated", "desc")), (snap) => {
      setPosts(snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<Post, "id">) })));
    });
    const trendUnsub = onSnapshot(query(collection(db, "trending"), orderBy("order")), (snap) => {
      setItems(snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<Item, "id">) })));
    });
    return () => {
      postsUnsub();
      trendUnsub();
    };
  }, []);

  const chosen = new Set(items.map((item) => item.postId));
  const available = posts.filter(
    (post) => !chosen.has(post.id) && post.title.toLowerCase().includes(q),
  );

  async function add(post: Post) {
    const order = items.length ? Math.max(...items.map((item) => item.order)) + 1 : 1;
    await addDoc(collection(db, "trending"), {
      postId: post.id,
      text: post.title,
      href: post.href,
      order,
    });
  }

  async function move(item: Item, direction: -1 | 1) {
    const index = items.findIndex((row) => row.id === item.id);
    const other = items[index + direction];
    if (!other) return;
    await updateDoc(doc(db, "trending", item.id), { order: other.order });
    await updateDoc(doc(db, "trending", other.id), { order: item.order });
  }

  return (
    <div className="max-w-3xl">
      <p className="text-[11px] font-bold tracking-[0.16em] uppercase">Home page</p>
      <h1 className="pt-2 font-serif text-4xl">Trending</h1>
      <p className="max-w-xl pt-3 text-sm leading-6 text-body">
        Choose posts for the line under the header. A click on the site opens that post.
      </p>

      <section className="mt-10">
        <h2 className="text-[10px] font-bold tracking-[0.16em] text-subtle uppercase">On the bar</h2>
        <ul className="mt-3 divide-y divide-line border-t border-line">
          {items.map((item, index) => (
            <li key={item.id} className="flex items-center justify-between gap-4 py-4">
              <div className="min-w-0">
                <p className="truncate text-sm">{item.text}</p>
                <p className="pt-1 text-xs text-subtle">{String(index + 1).padStart(2, "0")}</p>
              </div>
              <div className="flex shrink-0 gap-4 text-xs text-body">
                <button type="button" onClick={() => move(item, -1)} className="hover:text-ink">Up</button>
                <button type="button" onClick={() => move(item, 1)} className="hover:text-ink">Down</button>
                <button type="button" onClick={() => deleteDoc(doc(db, "trending", item.id))} className="hover:text-ink">
                  Remove
                </button>
              </div>
            </li>
          ))}
          {items.length === 0 && <li className="py-6 text-sm text-subtle">Nothing on the bar yet.</li>}
        </ul>
      </section>

      <section className="mt-12">
        <h2 className="text-[10px] font-bold tracking-[0.16em] text-subtle uppercase">Posts</h2>
        <ul className="mt-3 divide-y divide-line border-t border-line">
          {available.map((post) => (
            <li key={post.id} className="flex items-center justify-between gap-4 py-4">
              <div className="min-w-0">
                <p className="truncate text-sm">{post.title}</p>
                <p className="pt-1 text-xs text-subtle capitalize">{post.category.replace("-", " ")}</p>
              </div>
              <button type="button" onClick={() => add(post)} className="shrink-0 text-xs font-bold tracking-wide uppercase">
                Add
              </button>
            </li>
          ))}
          {posts.length === 0 && <li className="py-6 text-sm text-subtle">Write a post first.</li>}
          {posts.length > 0 && available.length === 0 && (
            <li className="py-6 text-sm text-subtle">Every matching post is already on the bar.</li>
          )}
        </ul>
      </section>
    </div>
  );
}