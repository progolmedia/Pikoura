"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ExternalLink, Plus, Trash2 } from "lucide-react";
import { createStarterPages, deletePage, listPages, STARTER_PAGES } from "../../../lib/admin/pages";
import type { PageDoc } from "../../../lib/types";
import ConfirmDialog from "../ui/confirmDialog";
import PageHeader from "../ui/pageHeader";
import StatusBadge from "../ui/statusBadge";
import { useToast } from "../ui/toast";

const fmt = (ms: number) =>
  new Date(ms).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });

export default function PagesList() {
  const toast = useToast();
  const [items, setItems] = useState<PageDoc[] | null>(null);
  const [error, setError] = useState("");
  const [target, setTarget] = useState<PageDoc | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    listPages().then(setItems).catch(() => setError("Could not load pages."));
  }, []);

  const missing = items ? STARTER_PAGES.filter((p) => !items.some((i) => i.slug === p.slug)) : [];

  async function onAddStarters() {
    setBusy(true);
    try {
      const n = await createStarterPages();
      setItems(await listPages());
      toast(`${n} draft page${n === 1 ? "" : "s"} created.`);
    } catch {
      toast("Could not create the pages.", "error");
    } finally {
      setBusy(false);
    }
  }

  async function onDelete() {
    if (!target) return;
    setBusy(true);
    try {
      await deletePage(target.slug);
      setItems((prev) => (prev ?? []).filter((p) => p.slug !== target.slug));
      toast("Page deleted.");
      setTarget(null);
    } catch {
      toast("Could not delete that page.", "error");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="mx-auto max-w-5xl">
      <PageHeader
        title="Pages"
        description="Standalone pages such as About, Privacy and How we review. They live at their own address, for example /privacy."
        actions={
          <Link
            href="/admin/pages/new"
            className="inline-flex items-center gap-2 bg-ink px-5 py-3 text-xs font-semibold tracking-widest text-cream uppercase"
          >
            <Plus className="size-4" /> New page
          </Link>
        }
      />

      {error && (
        <p role="alert" className="mt-6 border-l-2 border-accent-rose bg-panel px-3 py-2 text-sm">
          {error}
        </p>
      )}

      {missing.length > 0 && (
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border border-line bg-surface p-4">
          <p className="max-w-xl text-sm text-body">
            Your footer and homepage link to {missing.length} page{missing.length === 1 ? "" : "s"} that
            {missing.length === 1 ? " doesn't" : " don't"} exist yet:{" "}
            {missing.map((p) => p.title).join(", ")}.
          </p>
          <button
            type="button"
            onClick={onAddStarters}
            disabled={busy}
            className="border border-ink px-4 py-2.5 text-[11px] font-semibold tracking-widest uppercase disabled:opacity-60"
          >
            Add them as drafts
          </button>
        </div>
      )}

      {items === null ? (
        <p className="py-8 text-sm text-subtle">Loading…</p>
      ) : items.length === 0 ? (
        <p className="py-8 text-sm text-subtle">No pages yet.</p>
      ) : (
        <table className="mt-6 w-full border-collapse text-left text-sm">
          <thead>
            <tr className="text-[11px] tracking-widest text-subtle uppercase">
              <th className="py-3 pr-4 font-medium">Title</th>
              <th className="px-4 py-3 font-medium">Address</th>
              <th className="px-4 py-3 font-medium">Status</th>
              <th className="px-4 py-3 font-medium">Updated</th>
              <th className="py-3 pl-4" />
            </tr>
          </thead>
          <tbody>
            {items.map((p) => (
              <tr key={p.slug} className="border-t border-line">
                <td className="py-4 pr-4">
                  <Link href={`/admin/pages/${p.slug}`} className="font-medium hover:underline">
                    {p.title}
                  </Link>
                </td>
                <td className="px-4 py-4 text-body">/{p.slug}</td>
                <td className="px-4 py-4">
                  <StatusBadge status={p.status} />
                </td>
                <td className="px-4 py-4 text-subtle">{fmt(p.updatedAt)}</td>
                <td className="py-4 pl-4">
                  <div className="flex justify-end gap-1">
                    {p.status === "published" && (
                      <Link
                        href={`/${p.slug}`}
                        target="_blank"
                        aria-label={`View ${p.title} on the site`}
                        className="grid size-8 place-items-center hover:bg-ink/5"
                      >
                        <ExternalLink className="size-4" strokeWidth={1.5} />
                      </Link>
                    )}
                    <button
                      type="button"
                      aria-label={`Delete ${p.title}`}
                      onClick={() => setTarget(p)}
                      className="grid size-8 place-items-center text-accent-rose hover:bg-ink/5"
                    >
                      <Trash2 className="size-4" strokeWidth={1.5} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      <ConfirmDialog
        open={target !== null}
        title={`Delete “${target?.title ?? ""}”?`}
        message="Links to this page will stop working. This can't be undone."
        busy={busy}
        onConfirm={onDelete}
        onCancel={() => setTarget(null)}
      />
    </div>
  );
}