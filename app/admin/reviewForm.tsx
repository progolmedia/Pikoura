"use client";

import { useEffect, useRef, useState } from "react";
import { collection, onSnapshot, query, where } from "firebase/firestore";
import { db } from "../lib/firebase";
import { uploadImage } from "../lib/uploadImage";
import { CATEGORIES } from "../lib/categories";

export type ReviewDraft = {
  category: string;
  topic: string;
  title: string;
  dek: string;
  score: string;
  verdict: string;
  price: string;
  visitHref: string;
  image: string;
  pros: string;
  cons: string;
  body: string;
};

export default function ReviewForm({
  initial,
  onSave,
}: {
  initial?: Partial<ReviewDraft>;
  onSave: (draft: ReviewDraft) => Promise<void>;
}) {
  const [category, setCategory] = useState(initial?.category ?? "health");
  const [topic, setTopic] = useState(initial?.topic ?? "");
  const [topics, setTopics] = useState<{ slug: string; title: string }[]>([]);
  const [title, setTitle] = useState(initial?.title ?? "");
  const [dek, setDek] = useState(initial?.dek ?? "");
  const [score, setScore] = useState(initial?.score ?? "");
  const [verdict, setVerdict] = useState(initial?.verdict ?? "");
  const [price, setPrice] = useState(initial?.price ?? "");
  const [visitHref, setVisitHref] = useState(initial?.visitHref ?? "");
  const [image, setImage] = useState(initial?.image ?? "");
  const [pros, setPros] = useState(initial?.pros ?? "");
  const [cons, setCons] = useState(initial?.cons ?? "");
  const [body, setBody] = useState(initial?.body ?? "");
  const [saving, setSaving] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    return onSnapshot(query(collection(db, "topics"), where("category", "==", category)), (snap) => {
      setTopics(snap.docs.map((doc) => ({ slug: doc.data().slug, title: doc.data().title })));
    });
  }, [category]);

  const field = "w-full border-b border-line bg-transparent py-2 text-sm outline-none";

  return (
    <form
      className="mx-auto grid max-w-3xl gap-6 px-6 py-10"
      onSubmit={async (event) => {
        event.preventDefault();
        if (!title.trim()) return;
        setSaving(true);
        await onSave({ category, topic, title: title.trim(), dek, score, verdict, price, visitHref, image, pros, cons, body });
        setSaving(false);
      }}
    >
      <div className="flex flex-wrap gap-2">
        {CATEGORIES.map((item) => {
          const slug = item.href.replace(/^\//, "");
          return (
            <button key={slug} type="button" onClick={() => { setCategory(slug); setTopic(""); }} className={`rounded-full px-3 py-1.5 text-xs ${category === slug ? "bg-ink text-paper" : "bg-ink/5"}`}>
              {item.title}
            </button>
          );
        })}
      </div>

      <select value={topic} onChange={(event) => setTopic(event.target.value)} className="bg-transparent py-2 text-sm outline-none">
        <option value="">No topic</option>
        {topics.map((item) => (
          <option key={item.slug} value={item.slug}>{item.title}</option>
        ))}
      </select>

      <input value={title} onChange={(event) => setTitle(event.target.value)} placeholder="Modern Health review" className="bg-transparent font-serif text-4xl outline-none placeholder:text-ink/25" />
      <textarea value={dek} onChange={(event) => setDek(event.target.value)} rows={2} placeholder="The sentence under the title" className="resize-none bg-transparent text-lg outline-none" />
      <div className="grid gap-3 sm:grid-cols-3">
        <input className={field} placeholder="Score, 4.8" value={score} onChange={(event) => setScore(event.target.value)} />
        <input className={field} placeholder="Price" value={price} onChange={(event) => setPrice(event.target.value)} />
        <input className={field} placeholder="https:// offer link" value={visitHref} onChange={(event) => setVisitHref(event.target.value)} />
      </div>
      <textarea className={field} rows={3} placeholder="Verdict" value={verdict} onChange={(event) => setVerdict(event.target.value)} />

      <button type="button" onClick={() => fileRef.current?.click()} className="overflow-hidden bg-ink/5 text-left">
        {image ? <img src={image} alt="" className="aspect-[16/7] w-full object-cover" /> : <span className="grid aspect-[16/7] place-items-center text-sm text-subtle">Add a photo</span>}
      </button>
      <input ref={fileRef} hidden type="file" accept="image/*" onChange={async (event) => {
        const file = event.target.files?.[0];
        if (file) setImage(await uploadImage(file));
      }} />

      <textarea className={field} rows={4} placeholder="Pros, one per line" value={pros} onChange={(event) => setPros(event.target.value)} />
      <textarea className={field} rows={4} placeholder="Cons, one per line" value={cons} onChange={(event) => setCons(event.target.value)} />
      <textarea className={field} rows={8} placeholder="The review. One paragraph per line." value={body} onChange={(event) => setBody(event.target.value)} />

      <button disabled={saving} className="justify-self-start bg-ink px-5 py-2.5 text-xs font-bold tracking-wide text-paper uppercase">
        {saving ? "Saving" : "Save"}
      </button>
    </form>
  );
}