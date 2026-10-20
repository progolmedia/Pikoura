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
import { getDownloadURL, ref, uploadBytes } from "firebase/storage";
import { db, storage } from "../../lib/firebase";

type Slide = { id: string; src: string; alt: string; order: number };

const col = collection(db, "heroSlides");

export default function HeroAdmin() {
  const q = (useSearchParams().get("q") ?? "").toLowerCase();
  const [items, setItems] = useState<Slide[]>([]);
  const [file, setFile] = useState<File | null>(null);
  const [alt, setAlt] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    return onSnapshot(query(col, orderBy("order")), (snap) => {
      setItems(snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<Slide, "id">) })));
    });
  }, []);

  const shown = items.filter(
    (item) => item.alt.toLowerCase().includes(q) || item.src.toLowerCase().includes(q),
  );

  async function add(event: React.FormEvent) {
    event.preventDefault();
    if (!file || !alt.trim()) return;
    setSaving(true);
    try {
      const stored = ref(storage, `hero/${Date.now()}-${file.name}`);
      await uploadBytes(stored, file);
      const src = await getDownloadURL(stored);
      const order = items.length ? Math.max(...items.map((item) => item.order)) + 1 : 1;
      await addDoc(col, { src, alt: alt.trim(), order });
      setFile(null);
      setAlt("");
    } finally {
      setSaving(false);
    }
  }

  async function move(item: Slide, direction: -1 | 1) {
    const index = items.findIndex((row) => row.id === item.id);
    const other = items[index + direction];
    if (!other) return;
    await updateDoc(doc(db, "heroSlides", item.id), { order: other.order });
    await updateDoc(doc(db, "heroSlides", other.id), { order: item.order });
  }

  return (
    <div>
      <p className="text-[11px] font-bold tracking-[0.14em] uppercase">Home</p>
      <h1 className="pt-2 font-serif text-4xl">Hero slides</h1>
      <p className="max-w-xl pt-2 text-sm text-body">
        Choose a photo from your computer. It is stored in Firebase, then shown in the slideshow.
      </p>

      <form onSubmit={add} className="mt-8 grid gap-3 border border-line bg-surface p-4 sm:grid-cols-[1fr_1fr_auto]">
        <input
          type="file"
          accept="image/*"
          onChange={(event) => setFile(event.target.files?.[0] ?? null)}
          className="border border-line bg-paper px-3 py-2 text-sm"
        />
        <input
          value={alt}
          onChange={(event) => setAlt(event.target.value)}
          placeholder="Short description of the photo"
          className="border border-line bg-paper px-3 py-2 text-sm outline-none"
        />
        <button
          type="submit"
          disabled={saving}
          className="bg-ink px-4 py-2 text-xs font-bold tracking-wide text-paper uppercase disabled:opacity-50"
        >
          {saving ? "Uploading" : "Add"}
        </button>
      </form>

      <ul className="mt-6 divide-y divide-line border-t border-line">
        {shown.map((item) => (
          <li key={item.id} className="flex flex-wrap items-center justify-between gap-3 py-4">
            <div className="flex items-center gap-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={item.src} alt="" className="h-14 w-20 object-cover" />
              <p className="text-sm">{item.alt}</p>
            </div>
            <div className="flex gap-2 text-xs">
              <button type="button" onClick={() => move(item, -1)} className="border border-line px-3 py-2">Up</button>
              <button type="button" onClick={() => move(item, 1)} className="border border-line px-3 py-2">Down</button>
              <button type="button" onClick={() => deleteDoc(doc(db, "heroSlides", item.id))} className="border border-line px-3 py-2">Delete</button>
            </div>
          </li>
        ))}
        {shown.length === 0 && <li className="py-6 text-sm text-subtle">No slides yet.</li>}
      </ul>
    </div>
  );
}