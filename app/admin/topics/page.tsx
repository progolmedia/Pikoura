"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { addDoc, collection, deleteDoc, doc, onSnapshot, orderBy, query, updateDoc } from "firebase/firestore";
import { db } from "../../lib/firebase";
import { CATEGORIES } from "../../lib/categories";

type Topic = {
  id: string;
  title: string;
  blurb: string;
  category: string;
  slug: string;
  href: string;
  order: number;
};

function slugify(value: string) {
  return value.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

export default function TopicsAdmin() {
  const q = (useSearchParams().get("q") ?? "").toLowerCase();
  const [category, setCategory] = useState("health");
  const [title, setTitle] = useState("");
  const [blurb, setBlurb] = useState("");
  const [topics, setTopics] = useState<Topic[]>([]);

  useEffect(() => {
    return onSnapshot(query(collection(db, "topics"), orderBy("order")), (snap) => {
      setTopics(snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<Topic, "id">) })));
    });
  }, []);

  const shown = topics.filter(
    (topic) => topic.category === category && topic.title.toLowerCase().includes(q),
  );

  async function add(event: React.FormEvent) {
    event.preventDefault();
    if (!title.trim()) return;
    const slug = slugify(title);
    const order = topics.length ? Math.max(...topics.map((topic) => topic.order)) + 1 : 1;
    await addDoc(collection(db, "topics"), {
      title: title.trim(),
      blurb: blurb.trim(),
      category,
      slug,
      href: `/${category}/${slug}`,
      order,
    });
    setTitle("");
    setBlurb("");
  }

  async function move(topic: Topic, direction: -1 | 1) {
    const index = shown.findIndex((row) => row.id === topic.id);
    const other = shown[index + direction];
    if (!other) return;
    await updateDoc(doc(db, "topics", topic.id), { order: other.order });
    await updateDoc(doc(db, "topics", other.id), { order: topic.order });
  }

  return (
    <div className="mx-auto max-w-3xl">
      <p className="text-[11px] font-bold tracking-[0.16em] text-primary uppercase">Stories</p>
      <h1 className="pt-2 font-serif text-5xl tracking-[-0.03em]">Topics</h1>
      <p className="max-w-lg pt-3 text-sm leading-6 text-body">
        A topic is a subject inside a category. Posts are chosen for it from the post editor.
      </p>

      <div className="mt-8 flex gap-2 overflow-x-auto">
        {CATEGORIES.map((item) => {
          const slug = item.href.replace(/^\//, "");
          return (
            <button
              key={slug}
              type="button"
              onClick={() => setCategory(slug)}
              className={`shrink-0 rounded-full px-3 py-1.5 text-xs ${category === slug ? "bg-ink text-paper" : "bg-ink/5 text-body"}`}
            >
              {item.title}
            </button>
          );
        })}
      </div>

      <form onSubmit={add} className="mt-8 grid gap-4">
        <input value={title} onChange={(event) => setTitle(event.target.value)} placeholder="Weight Loss" className="border-b border-line bg-transparent py-3 font-serif text-3xl outline-none placeholder:text-ink/25" />
        <input value={blurb} onChange={(event) => setBlurb(event.target.value)} placeholder="One sentence about this subject" className="border-b border-line bg-transparent py-3 text-sm outline-none placeholder:text-subtle" />
        <button type="submit" className="justify-self-start bg-ink px-5 py-2.5 text-xs font-bold tracking-wide text-paper uppercase">Add</button>
      </form>

      <ul className="mt-10">
        {shown.map((topic, index) => (
          <li key={topic.id} className="flex items-center gap-4 border-t border-line py-4 last:border-b">
            <span className="w-7 font-serif text-sm text-subtle">{String(index + 1).padStart(2, "0")}</span>
            <div className="min-w-0 flex-1">
              <p className="truncate font-serif text-xl">{topic.title}</p>
              <p className="truncate pt-1 text-sm text-subtle">{topic.blurb}</p>
            </div>
            <div className="flex gap-3 text-xs text-body">
              <button type="button" onClick={() => move(topic, -1)}>Up</button>
              <button type="button" onClick={() => move(topic, 1)}>Down</button>
              <button type="button" onClick={() => deleteDoc(doc(db, "topics", topic.id))}>Delete</button>
            </div>
          </li>
        ))}
        {shown.length === 0 && <li className="border-t border-line py-8 text-sm text-subtle">No topics in this category yet.</li>}
      </ul>
    </div>
  );
}