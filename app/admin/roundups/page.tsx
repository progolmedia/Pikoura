"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { collection, deleteDoc, doc, onSnapshot } from "firebase/firestore";
import { db } from "../../lib/firebase";

type Row = { id: string; title: string; href: string; category: string };

export default function RoundupsAdmin() {
  const [rows, setRows] = useState<Row[]>([]);

  useEffect(() => {
    return onSnapshot(collection(db, "roundups"), (snap) => {
      setRows(snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<Row, "id">) })));
    });
  }, []);

  return (
    <div className="max-w-3xl">
      <div className="flex items-end justify-between gap-4">
        <div>
          <p className="text-[11px] font-bold tracking-[0.16em] uppercase">Stories</p>
          <h1 className="pt-2 font-serif text-5xl">Best-of lists</h1>
        </div>
        <Link href="/admin/roundups/new" className="bg-ink px-4 py-2 text-xs font-bold tracking-wide text-paper uppercase">New list</Link>
      </div>
      <ul className="mt-8 border-t border-line">
        {rows.map((row) => (
          <li key={row.id} className="flex items-center justify-between gap-4 border-b border-line py-4">
            <div>
              <Link href={`/admin/roundups/${row.id}`} className="font-serif text-xl">{row.title}</Link>
              <p className="pt-1 text-xs text-subtle">{row.category}</p>
            </div>
            <div className="flex gap-4 text-xs">
              <Link href={row.href}>View</Link>
              <button type="button" onClick={() => deleteDoc(doc(db, "roundups", row.id))}>Delete</button>
            </div>
          </li>
        ))}
        {rows.length === 0 && <li className="py-8 text-sm text-subtle">No lists yet.</li>}
      </ul>
    </div>
  );
}