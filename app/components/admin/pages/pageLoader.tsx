"use client";

import { useEffect, useState } from "react";
import { getPageDoc } from "../../../lib/admin/pages";
import type { PageDoc } from "../../../lib/types";
import PageForm from "./pageForm";

export default function PageLoader({ slug }: { slug: string }) {
  const [page, setPage] = useState<PageDoc | null | undefined>(undefined);

  useEffect(() => {
    getPageDoc(slug).then(setPage).catch(() => setPage(null));
  }, [slug]);

  if (page === undefined) return <p className="text-sm text-subtle">Loading…</p>;
  if (page === null) return <p className="text-sm">That page was not found.</p>;
  return <PageForm initial={page} />;
}