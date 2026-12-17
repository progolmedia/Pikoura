"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ExternalLink } from "lucide-react";
import { listAllCategories } from "../../../lib/admin/categories";
import { blankPage, pageExists, savePage } from "../../../lib/admin/pages";
import { useUnsavedWarning } from "../../../lib/admin/useUnsavedWarning";
import { slugify } from "../../../lib/firestore/utils";
import type { ContentStatus, PageDoc } from "../../../lib/types";
import RichTextEditor from "../articles/richTextEditor";
import BrokenLinks, { useBrokenLinks } from "../ui/brokenLinks";
import Field, { inputClass } from "../ui/field";
import PageHeader from "../ui/pageHeader";
import Panel from "../ui/panel";
import SaveBar from "../ui/saveBar";
import { useToast } from "../ui/toast";

const RESERVED = ["admin", "login", "api", "_next", "editors-picks", "saved"];

export default function PageForm({ initial }: { initial?: PageDoc }) {
  const isNew = !initial;
  const router = useRouter();
  const toast = useToast();

  const [start] = useState(() => initial ?? blankPage());
  const [draft, setDraft] = useState<PageDoc>(start);
  const [saved, setSaved] = useState(() => JSON.stringify(start));
  const [slugTouched, setSlugTouched] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const { broken: brokenLinks, check: checkLinks } = useBrokenLinks();

  // check the links of a saved page as soon as it opens
  useEffect(() => {
    if (initial) checkLinks(initial);
  }, [initial, checkLinks]);

  const dirty = JSON.stringify(draft) !== saved;
  useUnsavedWarning(dirty);

  const set = (patch: Partial<PageDoc>) => setDraft((d) => ({ ...d, ...patch }));

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    const slug = draft.slug.trim();

    if (!draft.title.trim()) return setError("Give the page a title.");
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) || RESERVED.includes(slug))
      return setError("The web address must use lowercase letters, numbers and dashes, and can't be a reserved word.");
    if (draft.status === "published" && !draft.bodyHtml.replace(/<[^>]*>/g, "").trim())
      return setError("Write something before publishing this page.");

    setSaving(true);
    try {
      if (isNew) {
        if (await pageExists(slug)) {
          setError("A page with that web address already exists.");
          return;
        }
        const categories = await listAllCategories();
        if (categories.some((c) => c.slug === slug)) {
          setError("A category already uses that web address. Choose another.");
          return;
        }
      }
      const next = await savePage({ ...draft, slug }, isNew);
      setDraft(next);
      setSaved(JSON.stringify(next));
      checkLinks(next);
      toast(next.status === "published" ? "Saved. It will be live within a minute." : "Saved.");
      if (isNew) router.replace(`/admin/pages/${slug}`);
    } catch {
      setError("Could not save. Check your connection and permissions, then try again.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="mx-auto max-w-6xl">
      <PageHeader
        title={isNew ? "New page" : start.title}
        description={isNew ? "Not saved yet" : `/${start.slug}`}
        actions={
          !isNew && start.status === "published" ? (
            <Link
              href={`/${start.slug}`}
              target="_blank"
              className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-widest uppercase"
            >
              View on site <ExternalLink className="size-3.5" strokeWidth={1.5} />
            </Link>
          ) : undefined
        }
      />

      {error && (
        <p role="alert" className="mt-6 border-l-2 border-accent-rose bg-panel px-3 py-2 text-sm">
          {error}
        </p>
      )}
      <BrokenLinks links={brokenLinks} />

      <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_20rem]">
        <div className="min-w-0 space-y-6">
          <Field label="Title" htmlFor="title">
            <input
              id="title"
              value={draft.title}
              onChange={(e) =>
                setDraft((d) => ({
                  ...d,
                  title: e.target.value,
                  slug: isNew && !slugTouched ? slugify(e.target.value) : d.slug,
                }))
              }
              className={`${inputClass} font-serif text-2xl`}
            />
          </Field>
          <Field label="Page content">
            <RichTextEditor value={start.bodyHtml} onChange={(bodyHtml) => set({ bodyHtml })} />
          </Field>
        </div>

        <aside className="space-y-5 lg:sticky lg:top-24 lg:self-start">
          <Panel title="Publish">
            <Field label="Status" htmlFor="status">
              <select
                id="status"
                value={draft.status}
                onChange={(e) => set({ status: e.target.value as ContentStatus })}
                className={inputClass}
              >
                <option value="draft">Draft</option>
                <option value="published">Published</option>
              </select>
            </Field>
            <Field
              label="Web address"
              htmlFor="slug"
              hint={isNew ? `Will live at /${draft.slug || "…"}` : "The web address can't be changed after creation."}
            >
              <input
                id="slug"
                value={draft.slug}
                disabled={!isNew}
                onChange={(e) => {
                  setSlugTouched(true);
                  set({ slug: slugify(e.target.value) });
                }}
                className={inputClass}
              />
            </Field>
          </Panel>

          <Panel title="Search engines">
            <Field label="Description" htmlFor="desc" hint="Around 150 characters. Optional.">
              <textarea
                id="desc"
                rows={3}
                value={draft.description ?? ""}
                onChange={(e) => set({ description: e.target.value })}
                className={inputClass}
              />
            </Field>
          </Panel>
        </aside>
      </div>

      <SaveBar saving={saving} dirty={dirty} backHref="/admin/pages" />
    </form>
  );
}