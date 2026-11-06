"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  articleCountInCategory,
  blankCategory,
  categoryExists,
  deleteCategory,
  saveCategory,
} from "../../../lib/admin/categories";
import { useUnsavedWarning } from "../../../lib/admin/useUnsavedWarning";
import { slugify } from "../../../lib/firestore/utils";
import type { CategoryDoc } from "../../../lib/types";
import ConfirmDialog from "../ui/confirmDialog";
import Field, { inputClass } from "../ui/field";
import FormSection from "../ui/formSection";
import ImageField from "../ui/imageField";
import ListEditor from "../ui/listEditor";
import PageHeader from "../ui/pageHeader";
import SaveBar from "../ui/saveBar";
import Toggle from "../ui/toggle";
import { useToast } from "../ui/toast";

const RESERVED = ["admin", "login", "api", "_next", "editors-picks", "saved"];

interface Props {
  initial?: CategoryDoc;
  nextOrder?: number;
}

export default function CategoryForm({ initial, nextOrder = 1 }: Props) {
  const isNew = !initial;
  const router = useRouter();
  const toast = useToast();

  const [start] = useState(() => initial ?? blankCategory(nextOrder));
  const [draft, setDraft] = useState<CategoryDoc>(start);
  const [saved, setSaved] = useState(() => JSON.stringify(start));
  const [slugTouched, setSlugTouched] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const dirty = JSON.stringify(draft) !== saved;
  useUnsavedWarning(dirty);

  const setPage = (patch: Partial<CategoryDoc["page"]>) =>
    setDraft((d) => ({ ...d, page: { ...d.page, ...patch } }));
  const setFeature = (patch: Partial<CategoryDoc["page"]["feature"]>) =>
    setDraft((d) => ({ ...d, page: { ...d.page, feature: { ...d.page.feature, ...patch } } }));

  function onTitle(title: string) {
    setDraft((d) => ({
      ...d,
      title,
      slug: isNew && !slugTouched ? slugify(title) : d.slug,
    }));
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    const slug = draft.slug.trim();

    if (!draft.title.trim()) {
      setError("Give the category a name.");
      return;
    }
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) || RESERVED.includes(slug)) {
      setError("The web address must use lowercase letters, numbers and dashes, and can't be a reserved word.");
      return;
    }

    setSaving(true);
    try {
      if (isNew && (await categoryExists(slug))) {
        setError("A category with that web address already exists.");
        return;
      }
      const next = await saveCategory({ ...draft, slug });
      setDraft(next);
      setSaved(JSON.stringify(next));
      toast("Saved. It will be live on the site within a minute.");
      if (isNew) router.replace(`/admin/categories/${slug}`);
    } catch {
      setError("Could not save. Check your connection and permissions, then try again.");
    } finally {
      setSaving(false);
    }
  }

  async function onDelete() {
    setDeleting(true);
    try {
      const n = await articleCountInCategory(draft.slug);
      if (n > 0) {
        setConfirmOpen(false);
        setError(`This category still has ${n} article${n === 1 ? "" : "s"}. Move or delete them first.`);
        return;
      }
      await deleteCategory(draft.slug);
      router.replace("/admin/categories");
    } catch {
      setConfirmOpen(false);
      setError("Could not delete. Try again.");
    } finally {
      setDeleting(false);
    }
  }

  const { page } = draft;

  return (
    <form onSubmit={onSubmit} className="mx-auto max-w-3xl">
      <PageHeader
        title={isNew ? "New category" : start.title}
        description="What you change here updates the category page and its card on the homepage."
      />

      {error && (
        <p role="alert" className="mt-6 border-l-2 border-accent-rose bg-panel px-3 py-2 text-sm">
          {error}
        </p>
      )}

      <FormSection title="Basics">
        <Field label="Name" htmlFor="title">
          <input id="title" value={draft.title} onChange={(e) => onTitle(e.target.value)} className={inputClass} />
        </Field>
        <Field
          label="Web address"
          htmlFor="slug"
          hint={isNew ? `Your page will live at /${draft.slug || "…"}` : "The web address can't be changed after creation."}
        >
          <input
            id="slug"
            value={draft.slug}
            disabled={!isNew}
            onChange={(e) => {
              setSlugTouched(true);
              setDraft((d) => ({ ...d, slug: slugify(e.target.value) }));
            }}
            className={inputClass}
          />
        </Field>
        <Field label="Card description" htmlFor="description" hint="Shown under the name on the homepage category row.">
          <input
            id="description"
            value={draft.description}
            onChange={(e) => setDraft((d) => ({ ...d, description: e.target.value }))}
            className={inputClass}
          />
        </Field>
        <Field label="Card image">
          <ImageField value={draft.image ?? ""} onChange={(image) => setDraft((d) => ({ ...d, image }))} />
        </Field>
        <Field label="Order" htmlFor="order" hint="Lower numbers come first on the homepage.">
          <input
            id="order"
            type="number"
            min={1}
            value={draft.order}
            onChange={(e) => setDraft((d) => ({ ...d, order: Number(e.target.value) || 1 }))}
            className={`${inputClass} max-w-28`}
          />
        </Field>
        <Toggle
          checked={draft.visible}
          onChange={(visible) => setDraft((d) => ({ ...d, visible }))}
          label="Show this category on the site"
        />
      </FormSection>

      <FormSection title="Page header">
        <Field
          label="Highlighted words"
          htmlFor="italic"
          hint={`Shown in italic after "${draft.title || "Name"} services & products,"`}
        >
          <input id="italic" value={page.italic} onChange={(e) => setPage({ italic: e.target.value })} className={inputClass} />
        </Field>
        <Field label="Intro line" htmlFor="lede">
          <textarea id="lede" rows={2} value={page.lede} onChange={(e) => setPage({ lede: e.target.value })} className={inputClass} />
        </Field>
      </FormSection>

      <FormSection title="Category summary" description="The paragraphs people read before they choose a subject.">
        <ListEditor<string>
          items={page.summary}
          onChange={(summary) => setPage({ summary })}
          blank={() => ""}
          addLabel="Add paragraph"
          render={(text, set) => (
            <textarea rows={3} value={text} onChange={(e) => set(e.target.value)} className={inputClass} />
          )}
        />
      </FormSection>

      <FormSection title="Subjects" description="The numbered cards under “Explore”. Numbers are added for you.">
        <ListEditor
          items={page.subjects}
          onChange={(subjects) => setPage({ subjects })}
          blank={() => ({ n: "", title: "", blurb: "", href: "" })}
          addLabel="Add subject"
          render={(s, set) => (
            <>
              <input placeholder="Title" value={s.title} onChange={(e) => set({ ...s, title: e.target.value })} className={inputClass} />
              <input placeholder="Short description" value={s.blurb} onChange={(e) => set({ ...s, blurb: e.target.value })} className={inputClass} />
              <input placeholder="Link (leave blank to create one)" value={s.href} onChange={(e) => set({ ...s, href: e.target.value })} className={inputClass} />
            </>
          )}
        />
      </FormSection>

      <FormSection title="Featured top pick" description="The large story at the top of “Top picks”.">
        <Field label="Label" htmlFor="f-kicker">
          <input id="f-kicker" value={page.feature.kicker} onChange={(e) => setFeature({ kicker: e.target.value })} className={inputClass} />
        </Field>
        <Field label="Title" htmlFor="f-title">
          <input id="f-title" value={page.feature.title} onChange={(e) => setFeature({ title: e.target.value })} className={inputClass} />
        </Field>
        <Field label="Short description" htmlFor="f-dek">
          <input id="f-dek" value={page.feature.dek} onChange={(e) => setFeature({ dek: e.target.value })} className={inputClass} />
        </Field>
        <Field label="Rating (out of 5)" htmlFor="f-score">
          <input id="f-score" value={page.feature.score} onChange={(e) => setFeature({ score: e.target.value })} className={`${inputClass} max-w-28`} />
        </Field>
        <Field label="Link" htmlFor="f-href" hint="The full path of an article, for example /health/best-online-weight-loss-programs">
          <input id="f-href" value={page.feature.href} onChange={(e) => setFeature({ href: e.target.value })} className={inputClass} />
        </Field>
        <Field label="Image">
          <ImageField value={page.feature.image} onChange={(image) => setFeature({ image })} />
        </Field>
      </FormSection>

      <FormSection title="Side picks" description="The short list next to the featured pick.">
        <ListEditor
          items={page.picks}
          onChange={(picks) => setPage({ picks })}
          blank={() => ({ kicker: "", title: "", href: "" })}
          addLabel="Add pick"
          render={(p, set) => (
            <>
              <input placeholder="Label (Review, Best of…)" value={p.kicker} onChange={(e) => set({ ...p, kicker: e.target.value })} className={inputClass} />
              <input placeholder="Title" value={p.title} onChange={(e) => set({ ...p, title: e.target.value })} className={inputClass} />
              <input placeholder="Link, e.g. /health/modern-health" value={p.href} onChange={(e) => set({ ...p, href: e.target.value })} className={inputClass} />
            </>
          )}
        />
      </FormSection>

      <SaveBar saving={saving} dirty={dirty} backHref="/admin/categories" onDelete={isNew ? undefined : () => setConfirmOpen(true)} />

      <ConfirmDialog
        open={confirmOpen}
        title={`Delete “${start.title}”?`}
        message="This removes the category page and its homepage card. It can't be undone."
        busy={deleting}
        onConfirm={onDelete}
        onCancel={() => setConfirmOpen(false)}
      />
    </form>
  );
}