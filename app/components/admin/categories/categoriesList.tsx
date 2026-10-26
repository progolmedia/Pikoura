"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Plus } from "lucide-react";
import { listAllCategories } from "../../../lib/admin/categories";
import type { CategoryDoc } from "../../../lib/types";
import PageHeader from "../ui/pageHeader";

export default function CategoriesList() {
  const [items, setItems] = useState<CategoryDoc[] | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    listAllCategories().then(setItems).catch(() => setError("Could not load categories."));
  }, []);

  return (
    <div className="mx-auto max-w-5xl">
      <PageHeader
        title="Categories"
        description="Each category has its own page on the site. Edit its text, cards and top picks here."
        actions={
          <Link
            href="/admin/categories/new"
            className="inline-flex items-center gap-2 bg-ink px-5 py-3 text-xs font-semibold tracking-widest text-cream uppercase"
          >
            <Plus className="size-4" /> New category
          </Link>
        }
      />

      {error && (
        <p role="alert" className="mt-6 border-l-2 border-accent-rose bg-panel px-3 py-2 text-sm">
          {error}
        </p>
      )}

      {items === null ? (
        <p className="py-8 text-sm text-subtle">Loading…</p>
      ) : (
        <table className="mt-6 w-full border-collapse text-left text-sm">
          <thead>
            <tr className="text-[11px] tracking-widest text-subtle uppercase">
              <th className="py-3 pr-4 font-medium">Order</th>
              <th className="px-4 py-3 font-medium">Name</th>
              <th className="px-4 py-3 font-medium">Address</th>
              <th className="px-4 py-3 font-medium">On site</th>
              <th className="py-3 pl-4" />
            </tr>
          </thead>
          <tbody>
            {items.map((c) => (
              <tr key={c.slug} className="border-t border-line">
                <td className="py-4 pr-4 text-subtle">{c.order}</td>
                <td className="px-4 py-4 font-medium">{c.title}</td>
                <td className="px-4 py-4 text-body">/{c.slug}</td>
                <td className="px-4 py-4">
                  <span
                    className={`inline-block border px-2 py-0.5 text-[10px] font-semibold tracking-widest uppercase ${
                      c.visible ? "border-sage-line bg-sage text-primary" : "border-line bg-panel text-subtle"
                    }`}
                  >
                    {c.visible ? "Visible" : "Hidden"}
                  </span>
                </td>
                <td className="py-4 pl-4 text-right">
                  <Link href={`/admin/categories/${c.slug}`} className="text-xs tracking-widest uppercase underline">
                    Edit
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}