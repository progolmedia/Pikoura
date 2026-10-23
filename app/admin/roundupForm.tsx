"use client";

import { useEffect, useState } from "react";
import { collection, onSnapshot, query, where } from "firebase/firestore";
import { db } from "../lib/firebase";
import { CATEGORIES } from "../lib/categories";

export type Pick = {
  name: string;
  score: string;
  bestFor: string;
  price: string;
  visitHref: string;
  summary: string;
  reasons: string;
  featured: boolean;
};

export type RoundupDraft = {
  category: string;
  topic: string;
  title: string;
  titleItalic: string;
  dek: string;
  summary: string;
  evaluated: string;
  picks: Pick[];
};

const emptyPick = (): Pick => ({
  name: "",
  score: "",
  bestFor: "",
  price: "",
  visitHref: "",
  summary: "",
  reasons: "",
  featured: false,
});

export default function RoundupForm({
  initial,
  onSave,
}: {
  initial?: Partial<RoundupDraft>;
  onSave: (draft: RoundupDraft) => Promise<void>;
}) {
  const [category, setCategory] = useState(initial?.category ?? "health");
  const [topic, setTopic] = useState(initial?.topic ?? "");
  const [topics, setTopics] = useState<{ slug: string; title: string }[]>([]);
  const [title, setTitle] = useState(initial?.title ?? "");
  const [titleItalic, setTitleItalic] = useState(initial?.titleItalic ?? "");
  const [dek, setDek] = useState(initial?.dek ?? "");
  const [summary, setSummary] = useState(initial?.summary ?? "");
  const [evaluated, setEvaluated] = useState(initial?.evaluated ?? "");
  const [picks, setPicks] = useState<Pick[]>(initial?.picks?.length ? initial.picks : [emptyPick()]);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    return onSnapshot(query(collection(db, "topics"), where("category", "==", category)), (snap) => {
      setTopics(snap.docs.map((doc) => ({ slug: doc.data().slug, title: doc.data().title })));
    });
  }, [category]);

  function updatePick(index: number, next: Partial<Pick>) {
    setPicks((rows) => rows.map((row, i) => (i === index ? { ...row, ...next } : row)));
  }

  const field = "w-full border-b border-line bg-transparent py-2 text-sm outline-none";

  return (
    <form
      className="mx-auto grid max-w-3xl gap-6 px-6 py-10"
      onSubmit={async (event) => {
        event.preventDefault();
        if (!title.trim() || !topic) return;
        setSaving(true);
        await onSave({ category, topic, title: title.trim(), titleItalic: titleItalic.trim(), dek: dek.trim(), summary, evaluated: evaluated.trim(), picks });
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
        <option value="">Choose a topic</option>
        {topics.map((item) => (
          <option key={item.slug} value={item.slug}>{item.title}</option>
        ))}
      </select>

      <input value={title} onChange={(event) => setTitle(event.target.value)} placeholder="7 best online weight loss programs" className="bg-transparent font-serif text-4xl outline-none placeholder:text-ink/25" />
      <input value={titleItalic} onChange={(event) => setTitleItalic(event.target.value)} placeholder="for 2026" className="bg-transparent font-serif text-2xl text-primary italic outline-none placeholder:text-ink/25" />
      <textarea value={dek} onChange={(event) => setDek(event.target.value)} rows={2} placeholder="The sentence under the title" className="resize-none bg-transparent text-lg outline-none" />
      <textarea value={summary} onChange={(event) => setSummary(event.target.value)} rows={5} placeholder="Summary. One paragraph per line." className={field} />
      <input value={evaluated} onChange={(event) => setEvaluated(event.target.value)} placeholder="21 services evaluated" className={field} />

      <div className="grid gap-8 border-t border-line pt-6">
        {picks.map((pick, index) => (
          <div key={index} className="grid gap-3">
            <div className="flex items-center justify-between">
              <p className="font-serif text-xl">{String(index + 1).padStart(2, "0")}</p>
              <button type="button" className="text-xs" onClick={() => setPicks((rows) => rows.filter((_, i) => i !== index))}>Remove</button>
            </div>
            <input className={field} placeholder="Name" value={pick.name} onChange={(event) => updatePick(index, { name: event.target.value })} />
            <div className="grid gap-3 sm:grid-cols-3">
              <input className={field} placeholder="4.8" value={pick.score} onChange={(event) => updatePick(index, { score: event.target.value })} />
              <input className={field} placeholder="Best for" value={pick.bestFor} onChange={(event) => updatePick(index, { bestFor: event.target.value })} />
              <input className={field} placeholder="$99/mo" value={pick.price} onChange={(event) => updatePick(index, { price: event.target.value })} />
            </div>
            <input className={field} placeholder="https:// visit link" value={pick.visitHref} onChange={(event) => updatePick(index, { visitHref: event.target.value })} />
            <textarea className={field} rows={2} placeholder="Short summary" value={pick.summary} onChange={(event) => updatePick(index, { summary: event.target.value })} />
            <input className={field} placeholder="Reasons, separated by commas" value={pick.reasons} onChange={(event) => updatePick(index, { reasons: event.target.value })} />
            <label className="flex items-center gap-2 text-sm">
              <input type="checkbox" checked={pick.featured} onChange={(event) => updatePick(index, { featured: event.target.checked })} />
              Highlight this row
            </label>
          </div>
        ))}
        <button type="button" className="justify-self-start text-xs font-bold tracking-wide uppercase" onClick={() => setPicks((rows) => [...rows, emptyPick()])}>
          Add a pick
        </button>
      </div>

      <button disabled={saving} className="justify-self-start bg-ink px-5 py-2.5 text-xs font-bold tracking-wide text-paper uppercase">
        {saving ? "Saving" : "Save"}
      </button>
    </form>
  );
}