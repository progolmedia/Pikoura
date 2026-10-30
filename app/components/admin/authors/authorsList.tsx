"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Plus, Trash2 } from "lucide-react";
import { deleteAuthor, listAuthors } from "../../../lib/admin/authors";
import { initialsOf } from "../../../lib/admin/pageTidy";
import type { AuthorDoc } from "../../../lib/types";
import Avatar from "../../ui/avatar";
import ConfirmDialog from "../ui/confirmDialog";
import PageHeader from "../ui/pageHeader";
import { useToast } from "../ui/toast";

export default function AuthorsList() {
  const toast = useToast();
  const [items, setItems] = useState<AuthorDoc[] | null>(null);
  const [error, setError] = useState("");
  const [target, setTarget] = useState<AuthorDoc | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    listAuthors().then(setItems).catch(() => setError("Could not load authors."));
  }, []);

  async function onDelete() {
    if (!target) return;
    setBusy(true);
    try {
      await deleteAuthor(target.slug);
      setItems((prev) => (prev ?? []).filter((a) => a.slug !== target.slug));
      toast("Author deleted.");
      setTarget(null);
    } catch {
      toast("Could not delete that author.", "error");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="mx-auto max-w-4xl">
      <PageHeader
        title="Authors"
        description="The writers and expert reviewers behind your articles. Pick them from a list when you write a review or best-of page."
        actions={
          <Link
            href="/admin/authors/new"
            className="inline-flex items-center gap-2 bg-ink px-5 py-3 text-xs font-semibold tracking-widest text-cream uppercase"
          >
            <Plus className="size-4" /> New author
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
      ) : items.length === 0 ? (
        <p className="py-8 text-sm text-subtle">No authors yet. Add the first one.</p>
      ) : (
        <ul className="mt-6 divide-y divide-line border-y border-line">
          {items.map((a) => (
            <li key={a.slug} className="flex items-center gap-4 py-4">
              <Avatar initials={initialsOf(a.name)} photo={a.photo} className="size-11 text-sm" />
              <div className="min-w-0 flex-1">
                <Link href={`/admin/authors/${a.slug}`} className="font-medium hover:underline">
                  {a.name}
                </Link>
                <p className="truncate text-xs text-subtle">
                  {a.role}
                  {a.credentials ? ` · ${a.credentials}` : ""}
                </p>
              </div>
              {a.isReviewer && (
                <span className="border border-primary bg-sage px-2 py-0.5 text-[10px] font-semibold tracking-widest text-primary uppercase">
                  Reviewer
                </span>
              )}
              <button
                type="button"
                aria-label={`Delete ${a.name}`}
                onClick={() => setTarget(a)}
                className="grid size-8 place-items-center text-accent-rose hover:bg-ink/5"
              >
                <Trash2 className="size-4" strokeWidth={1.5} />
              </button>
            </li>
          ))}
        </ul>
      )}

      <ConfirmDialog
        open={target !== null}
        title={`Delete “${target?.name ?? ""}”?`}
        message="Articles that already show this person keep the name and photo they were saved with."
        busy={busy}
        onConfirm={onDelete}
        onCancel={() => setTarget(null)}
      />
    </div>
  );
}