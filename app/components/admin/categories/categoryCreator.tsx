// categoryCreator.tsx
"use client";

import { useEffect, useState } from "react";
import { listAllCategories } from "../../../lib/admin/categories";
import CategoryForm from "./categoryForm";

export default function CategoryCreator() {
  const [nextOrder, setNextOrder] = useState<number | null>(null);

  useEffect(() => {
    listAllCategories()
      .then((all) => setNextOrder(Math.max(0, ...all.map((c) => c.order)) + 1))
      .catch(() => setNextOrder(1));
  }, []);

  if (nextOrder === null) return <p className="text-sm text-subtle">Loading…</p>;
  return <CategoryForm nextOrder={nextOrder} />;
}