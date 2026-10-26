// categoryEditor.tsx
"use client";

import { useEffect, useState } from "react";
import { getCategoryDoc } from "../../../lib/admin/categories";
import type { CategoryDoc } from "../../../lib/types";
import CategoryForm from "./categoryForm";

export default function CategoryEditor({ slug }: { slug: string }) {
  const [cat, setCat] = useState<CategoryDoc | null | undefined>(undefined);

  useEffect(() => {
    getCategoryDoc(slug).then(setCat).catch(() => setCat(null));
  }, [slug]);

  if (cat === undefined) return <p className="text-sm text-subtle">Loading…</p>;
  if (cat === null) return <p className="text-sm">That category was not found.</p>;
  return <CategoryForm initial={cat} />;
}