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
} from "firebase/firestore";
import { db } from "../../lib/firebase";

type ArticleDoc = {
  id: string;
  title: string;
  href: string;
  category: string;
  excerpt: string;
  image: string;
  readTime: string;
  author: string;
  placement: string;
  role: string;
  order: number;
};

const col = collection(db, "articles");

const empty = {
  title: "",
  href: "",
  category: "",
  excerpt: "",
  image: "",
  readTime: "",
  author: "",
  placement: "editors-pick",
  role: "side",
};

export default function ArticlesAdmin() {
  const q = (useSearchParams().get("q") ?? "").toLowerCase();
  const [items, setItems] = useState<ArticleDoc[]>([]);
  const [form, setForm] = useState(empty);

  useEffect(() => {
    return onSnapshot(query(col, orderBy("order")), (snap) => {
      setItems(snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<ArticleDoc, "id">) })));
    });
  }, []);

  const shown = items.filter((item) => item.title.toLowerCase().includes(q));

  function set<K extends keyof typeof empty>(key: K, value: string) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  async function add(event: React.FormEvent) {
    event.preventDefault();
    if (!form.title.trim() || !form.href.trim()) return;
    const order = items.length ? Math.max(...items.map((item) => item.order)) + 1 : 1;
    await addDoc(col, {
      title: form.title.trim(),
      href: form.href.trim(),
      category: form.category.trim(),
      excerpt: form.excerpt.trim(),
      image: form.image.trim(),
      readTime: form.readTime.trim(),
      author: form.author.trim(),
      placement: form.placement,
      role: form.role,
      order,
    });
    setForm(empty);
  }

  const field = "border border-line bg-paper px-3 py-2 text-sm outline-none";

  return (
    <div>
      <p className="text-[11px] font-bold tracking-[0.14em] uppercase">Stories</p>
      <h1 className="pt-2 font-serif text-4xl">Articles</h1>
      <p className="max-w-xl pt-2 text-sm text-body">
        Placement decides which block on the home page shows the story. Role "featured" is the large card. Role "side" is a row beside it.
      </p>

      <form onSubmit={add} className="mt-8 grid gap-3 border border-line bg-surface p-4">
        <input className={field} placeholder="Title" value={form.title} onChange={(e) => set("title", e.target.value)} />
        <input className={field} placeholder="/health/best-online-weight-loss-programs" value={form.href} onChange={(e) => set("href", e.target.value)} />
        <input className={field} placeholder="Health · Weight loss" value={form.category} onChange={(e) => set("category", e.target.value)} />
        <textarea className={field} placeholder="Short excerpt" value={form.excerpt} onChange={(e) => set("excerpt", e.target.value)} />
        <input className={field} placeholder="/images/categories/health.png" value={form.image} onChange={(e) => set("image", e.target.value)} />
        <input className={field} placeholder="14 min read" value={form.readTime} onChange={(e) => set("readTime", e.target.value)} />
        <input className={field} placeholder="By The Brief team" value={form.author} onChange={(e) => set("author", e.target.value)} />
        <div className="grid gap-3 sm:grid-cols-2">
          <select className={field} value={form.placement} onChange={(e) => set("placement", e.target.value)}>
            <option value="editors-pick">Editor's picks</option>
            <option value="health">Health block</option>
            <option value="gadgets">Gadgets</option>
            <option value="beauty">Beauty</option>
            <option value="meal-delivery">Meal delivery</option>
          </select>
          <select className={field} value={form.role} onChange={(e) => set("role", e.target.value)}>
            <option value="featured">Featured</option>
            <option value="side">Side</option>
          </select>
        </div>
        <button type="submit" className="justify-self-start bg-ink px-4 py-2 text-xs font-bold tracking-wide text-paper uppercase">
          Add
        </button>
      </form>

      <ul className="mt-6 divide-y divide-line border-t border-line">
        {shown.map((item) => (
          <li key={item.id} className="flex flex-wrap items-center justify-between gap-3 py-4">
            <div>
              <p className="text-sm">{item.title}</p>
              <p className="pt-1 text-xs text-subtle">
                {item.placement} · {item.role}
              </p>
            </div>
            <button type="button" onClick={() => deleteDoc(doc(db, "articles", item.id))} className="border border-line px-3 py-2 text-xs">
              Delete
            </button>
          </li>
        ))}
        {shown.length === 0 && (
          <li className="py-6 text-sm text-subtle">No articles yet. Editor's picks keep the sample stories until you add one.</li>
        )}
      </ul>
    </div>
  );
}