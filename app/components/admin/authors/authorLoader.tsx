"use client";

import { useEffect, useState } from "react";
import { getAuthorDoc } from "../../../lib/admin/authors";
import type { AuthorDoc } from "../../../lib/types";
import AuthorForm from "./authorForm";

export default function AuthorLoader({ slug }: { slug: string }) {
  const [author, setAuthor] = useState<AuthorDoc | null | undefined>(undefined);

  useEffect(() => {
    getAuthorDoc(slug).then(setAuthor).catch(() => setAuthor(null));
  }, [slug]);

  if (author === undefined) return <p className="text-sm text-subtle">Loading…</p>;
  if (author === null) return <p className="text-sm">That author was not found.</p>;
  return <AuthorForm initial={author} />;
}