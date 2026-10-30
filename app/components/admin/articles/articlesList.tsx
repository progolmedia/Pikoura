"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Copy, ExternalLink, Plus, Trash2 } from "lucide-react";
import { deleteArticle, duplicateArticle, listArticles } from "../../../lib/admin/articles";
import { useAuth } from "../../../lib/auth/authProvider";
import { can } from "../../../lib/auth/roles";
import type { ArticleDoc, ArticleKind } from "../../../lib/types";
import ConfirmDialog from "../ui/confirmDialog";
import { inputClass } from "../ui/field";
import PageHeader from "../ui/pageHeader";
import StatusBadge from "../ui/statusBadge";
import { useToast } from "../ui/toast";

const KIND_LABEL: Record<ArticleKind, string> = {
  guide: "Guide",
  review: "Review",
  roundup: "Best-of",
};

const fmt = (ms: number) =>
  new Date(ms).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });

export default function ArticlesList({
  initialKind = "all",
  title = "Articles",
  description = "Guides, reviews and best-of pages. Newest edits first.",
}: {
  initialKind?: string;
  title?: string;
  description?: string;
}) {
  const router = useRouter();
  const toast = useToast();
  const { user, profile } = useAuth();
  const canDelete = can(profile?.role, "content.delete");
  const onlyMine = !can(profile?.role, "content.publish");

  const [items, setItems] = useState<ArticleDoc[] | null>(null);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");
  const [kind, setKind] = useState(initialKind);
  const [cat, setCat] = useState("all");
  const [target, setTarget] = useState<ArticleDoc | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    listArticles().then(setItems).catch(() => setError("Could not load articles."));
  }, []);

  const visible = useMemo(() => {
    const q = search.trim().toLowerCase();
    return (items ?? [])
      .filter((a) => !onlyMine || a.authorUid === user?.uid)
      .filter((a) => status === "all" || a.status === status)
      .filter((a) => kind === "all" || a.kind === kind)
      .filter((a) => cat === "all" || a.categorySlug === cat)
      .filter((a) => !q || a.title.toLowerCase().includes(q));
  }, [items, onlyMine, user?.uid, search, status, kind, cat]);

  const categorySlugs = useMemo(
    () => Array.from(new Set((items ?? []).map((a) => a.categorySlug))).sort(),
    [items],
  );

  async function onDuplicate(a: ArticleDoc) {
    if (!user) return;
    try {
      const slug = await duplicateArticle(a, user.uid);
      toast("Draft copy created.");
      router.push(`/admin/articles/${slug}`);
    } catch {
      toast("Could not duplicate that article.", "error");
    }
  }

  async function onDelete() {
    if (!target) return;
    setBusy(true);
    try {
      await deleteArticle(target.slug);
      setItems((prev) => (prev ?? []).filter((a) => a.slug !== target.slug));
      toast("Article deleted.");
      setTarget(null);
    } catch {
      toast("Could not delete that article.", "error");
    } finally {
      setBusy(false);
    }
  }

  const selectClass = `${inputClass} sm:w-auto`;
  const primary = "inline-flex items-center gap-2 bg-ink px-5 py-3 text-xs font-semibold tracking-widest text-cream uppercase";
  const outline = "inline-flex items-center gap-2 border border-ink px-5 py-3 text-xs font-semibold tracking-widest uppercase";

  return (
    <div className="mx-auto max-w-6xl">
      <PageHeader
        title={title}
        description={description}
        actions={
          <>
            {(initialKind === "all" || initialKind === "guide") && (
              <Link href="/admin/articles/new?kind=guide" className={primary}>
                <Plus className="size-4" /> New guide
              </Link>
            )}
            {(initialKind === "all" || initialKind === "review") && (
              <Link
                href="/admin/articles/new?kind=review"
                className={initialKind === "review" ? primary : outline}
              >
                <Plus className="size-4" /> New review
              </Link>
            )}
            {(initialKind === "all" || initialKind === "roundup") && (
              <Link href="/admin/articles/new?kind=roundup" className={outline}>
                <Plus className="size-4" /> New best-of
              </Link>
            )}
          </>
        }
      />

      <div className="mt-6 flex flex-wrap gap-3">
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by title…"
          aria-label="Search by title"
          className={`${inputClass} sm:max-w-xs`}
        />
        <select value={status} onChange={(e) => setStatus(e.target.value)} aria-label="Status" className={selectClass}>
          <option value="all">All statuses</option>
          <option value="draft">Draft</option>
          <option value="published">Published</option>
          <option value="archived">Archived</option>
        </select>
        {initialKind === "all" && (
          <select value={kind} onChange={(e) => setKind(e.target.value)} aria-label="Type" className={selectClass}>
            <option value="all">All types</option>
            <option value="guide">Guides</option>
            <option value="review">Reviews</option>
            <option value="roundup">Best-of</option>
          </select>
        )}
        <select value={cat} onChange={(e) => setCat(e.target.value)} aria-label="Category" className={selectClass}>
          <option value="all">All categories</option>
          {categorySlugs.map((s) => (
            <option key={s} value={s}>
              {s.replace(/-/g, " ")}
            </option>
          ))}
        </select>
      </div>

      {error && (
        <p role="alert" className="mt-6 border-l-2 border-accent-rose bg-panel px-3 py-2 text-sm">
          {error}
        </p>
      )}

      {items === null ? (
        <p className="py-8 text-sm text-subtle">Loading…</p>
      ) : visible.length === 0 ? (
        <p className="py-8 text-sm text-subtle">No articles match.</p>
      ) : (
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[760px] border-collapse text-left text-sm">
            <thead>
              <tr className="text-[11px] tracking-widest text-subtle uppercase">
                <th className="py-3 pr-4 font-medium">Title</th>
                <th className="px-4 py-3 font-medium">Type</th>
                <th className="px-4 py-3 font-medium">Category</th>
                <th className="px-4 py-3 font-medium">Status</th>
                <th className="px-4 py-3 font-medium">Updated</th>
                <th className="py-3 pl-4" />
              </tr>
            </thead>
            <tbody>
              {visible.map((a) => (
                <tr key={a.slug} className="border-t border-line">
                  <td className="py-4 pr-4">
                    <Link href={`/admin/articles/${a.slug}`} className="font-medium hover:underline">
                      {a.title}
                    </Link>
                  </td>
                  <td className="px-4 py-4 text-body">{KIND_LABEL[a.kind]}</td>
                  <td className="px-4 py-4 text-body capitalize">{a.categorySlug.replace(/-/g, " ")}</td>
                  <td className="px-4 py-4">
                    <StatusBadge status={a.status} />
                  </td>
                  <td className="px-4 py-4 text-subtle">{fmt(a.updatedAt)}</td>
                  <td className="py-4 pl-4">
                    <div className="flex justify-end gap-1">
                      {a.status === "published" && (
                        <Link
                          href={a.href}
                          target="_blank"
                          aria-label={`View ${a.title} on the site`}
                          className="grid size-8 place-items-center hover:bg-ink/5"
                        >
                          <ExternalLink className="size-4" strokeWidth={1.5} />
                        </Link>
                      )}
                      <button
                        type="button"
                        aria-label={`Duplicate ${a.title}`}
                        onClick={() => onDuplicate(a)}
                        className="grid size-8 place-items-center hover:bg-ink/5"
                      >
                        <Copy className="size-4" strokeWidth={1.5} />
                      </button>
                      {canDelete && (
                        <button
                          type="button"
                          aria-label={`Delete ${a.title}`}
                          onClick={() => setTarget(a)}
                          className="grid size-8 place-items-center text-accent-rose hover:bg-ink/5"
                        >
                          <Trash2 className="size-4" strokeWidth={1.5} />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <ConfirmDialog
        open={target !== null}
        title={`Delete “${target?.title ?? ""}”?`}
        message="It disappears from the site. This can't be undone."
        busy={busy}
        onConfirm={onDelete}
        onCancel={() => setTarget(null)}
      />
    </div>
  );
}