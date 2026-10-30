"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { authorExists, blankAuthor, deleteAuthor, saveAuthor } from "../../../lib/admin/authors";
import { useUnsavedWarning } from "../../../lib/admin/useUnsavedWarning";
import { slugify } from "../../../lib/firestore/utils";
import type { AuthorDoc } from "../../../lib/types";
import ConfirmDialog from "../ui/confirmDialog";
import Field, { inputClass } from "../ui/field";
import ImageField from "../ui/imageField";
import PageHeader from "../ui/pageHeader";
import SaveBar from "../ui/saveBar";
import TextField from "../ui/textField";
import Toggle from "../ui/toggle";
import { useToast } from "../ui/toast";

export default function AuthorForm({ initial }: { initial?: AuthorDoc }) {
  const isNew = !initial;
  const router = useRouter();
  const toast = useToast();

  const [start] = useState(() => initial ?? blankAuthor());
  const [draft, setDraft] = useState<AuthorDoc>(start);
  const [saved, setSaved] = useState(() => JSON.stringify(start));
  const [slugTouched, setSlugTouched] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const dirty = JSON.stringify(draft) !== saved;
  useUnsavedWarning(dirty);

  const set = (patch: Partial<AuthorDoc>) => setDraft((d) => ({ ...d, ...patch }));

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    const slug = draft.slug.trim();

    if (!draft.name.trim()) return setError("Enter the person's name.");
    if (!draft.role.trim()) return setError("Enter their role, for example “Senior Health Editor”.");
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug))
      return setError("The web address must use lowercase letters, numbers and dashes.");

    setSaving(true);
    try {
      if (isNew && (await authorExists(slug))) {
        setError("An author with that web address already exists.");
        return;
      }
      const next = await saveAuthor({ ...draft, slug }, isNew);
      setDraft(next);
      setSaved(JSON.stringify(next));
      toast("Saved.");
      if (isNew) router.replace(`/admin/authors/${slug}`);
    } catch {
      setError("Could not save. Check your connection and permissions, then try again.");
    } finally {
      setSaving(false);
    }
  }

  async function onDelete() {
    setDeleting(true);
    try {
      await deleteAuthor(draft.slug);
      router.replace("/admin/authors");
    } catch {
      setConfirmOpen(false);
      setError("Could not delete. Try again.");
    } finally {
      setDeleting(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="mx-auto max-w-3xl">
      <PageHeader
        title={isNew ? "New author" : start.name}
        description="Saved people can be chosen on review and best-of pages."
      />

      {error && (
        <p role="alert" className="mt-6 border-l-2 border-accent-rose bg-panel px-3 py-2 text-sm">
          {error}
        </p>
      )}

      <div className="mt-8 space-y-5">
        <TextField
          label="Name"
          value={draft.name}
          onChange={(name) =>
            setDraft((d) => ({
              ...d,
              name,
              slug: isNew && !slugTouched ? slugify(name) : d.slug,
            }))
          }
        />
        <Field
          label="Web address"
          htmlFor="slug"
          hint={isNew ? "Used to identify this person. It can't be changed later." : "The web address can't be changed."}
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
        <TextField
          label="Role"
          value={draft.role}
          onChange={(role) => set({ role })}
          placeholder="Senior Health Editor"
          hint="Shown under the name on review and best-of pages."
        />
        <TextField
          label="Credentials"
          value={draft.credentials ?? ""}
          onChange={(credentials) => set({ credentials })}
          placeholder="MD, board-certified"
          hint="Optional. Added after the name when this person is the reviewer."
        />
        <TextField
          label="Short bio"
          rows={4}
          value={draft.bio ?? ""}
          onChange={(bio) => set({ bio })}
          hint="Saved for a future author page."
        />
        <Field label="Photo" hint="Optional. Shown in the round badge instead of initials. A square photo works best.">
          <ImageField value={draft.photo ?? ""} onChange={(photo) => set({ photo })} />
        </Field>
        <Toggle
          checked={draft.isReviewer}
          onChange={(isReviewer) => set({ isReviewer })}
          label="Can be chosen as an expert reviewer"
        />
      </div>

      <SaveBar
        saving={saving}
        dirty={dirty}
        backHref="/admin/authors"
        onDelete={isNew ? undefined : () => setConfirmOpen(true)}
      />

      <ConfirmDialog
        open={confirmOpen}
        title={`Delete “${start.name}”?`}
        message="Articles that already show this person keep the name and photo they were saved with."
        busy={deleting}
        onConfirm={onDelete}
        onCancel={() => setConfirmOpen(false)}
      />
    </form>
  );
}