"use client";

import { useEffect, useState } from "react";
import { CALCULATORS } from "../../../lib/calculators";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ExternalLink } from "lucide-react";
import {
  articleExists,
  blankArticle,
  deleteArticle,
  saveArticle,
} from "../../../lib/admin/articles";
import { listAllCategories } from "../../../lib/admin/categories";
import { blankReviewPage, blankRoundupPage } from "../../../lib/admin/pageDefaults";
import { useUnsavedWarning } from "../../../lib/admin/useUnsavedWarning";
import { useAuth } from "../../../lib/auth/authProvider";
import { can } from "../../../lib/auth/roles";
import { slugify } from "../../../lib/firestore/utils";
import type {
  ArticleDoc,
  ArticleKind,
  CategoryDoc,
  ContentStatus,
  ReviewPageData,
  RoundupPageData,
} from "../../../lib/types";
import BrokenLinks, { useBrokenLinks } from "../ui/brokenLinks";
import ConfirmDialog from "../ui/confirmDialog";
import Field, { inputClass } from "../ui/field";
import FormSection from "../ui/formSection";
import ImageField from "../ui/imageField";
import PageHeader from "../ui/pageHeader";
import Panel from "../ui/panel";
import SaveBar from "../ui/saveBar";
import { useToast } from "../ui/toast";
import ArticleContent from "./articleContent";

const STATUS_OPTIONS: { value: ContentStatus; label: string }[] = [
  { value: "draft", label: "Draft" },
  { value: "published", label: "Published" },
  { value: "archived", label: "Archived" },
];

const KIND_NAME = { guide: "Guide", review: "Review", roundup: "Best-of page" } as const;

const slugOfHref = (href: string) => href.split("/").filter(Boolean).pop() ?? "";

interface Props {
  initial?: ArticleDoc;
  kind?: ArticleKind;
}

export default function ArticleForm({ initial, kind = "guide" }: Props) {
  const isNew = !initial;
  const router = useRouter();
  const toast = useToast();
  const { user, profile } = useAuth();
  const canPublish = can(profile?.role, "content.publish");
  const canDelete = can(profile?.role, "content.delete");

  const [start] = useState(() => initial ?? blankArticle(kind));
  const [draft, setDraft] = useState<ArticleDoc>(start);
  const [saved, setSaved] = useState(() => JSON.stringify(start));
  const [categories, setCategories] = useState<CategoryDoc[]>([]);
  const [slugTouched, setSlugTouched] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const { broken: brokenLinks, check: checkLinks } = useBrokenLinks();

  // check the links of a saved article as soon as it opens
  useEffect(() => {
    if (initial) checkLinks(initial);
  }, [initial, checkLinks]);

  useEffect(() => {
    listAllCategories().then(setCategories).catch(() => setError("Could not load categories."));
  }, []);

  const dirty = JSON.stringify(draft) !== saved;
  useUnsavedWarning(dirty);

  const locked =
    !isNew &&
    !canPublish &&
    (start.status !== "draft" || (!!start.authorUid && start.authorUid !== user?.uid));

  const set = (patch: Partial<ArticleDoc>) => setDraft((d) => ({ ...d, ...patch }));
  const setSeo = (patch: NonNullable<ArticleDoc["seo"]>) =>
    setDraft((d) => ({ ...d, seo: { ...d.seo, ...patch } }));

  const patchReview = (fn: (p: ReviewPageData) => ReviewPageData) =>
    setDraft((d) => ({ ...d, reviewPage: fn(d.reviewPage ?? blankReviewPage()) }));
  const patchRoundup = (fn: (p: RoundupPageData) => RoundupPageData) =>
    setDraft((d) => ({ ...d, roundupPage: fn(d.roundupPage ?? blankRoundupPage()) }));

  const category = categories.find((c) => c.slug === draft.categorySlug);
  const subjects = category?.page.subjects ?? [];

  function onTitle(title: string) {
    setDraft((d) => ({ ...d, title, slug: isNew && !slugTouched ? slugify(title) : d.slug }));
  }

  function onCategory(slug: string) {
    const picked = categories.find((c) => c.slug === slug);
    setDraft((d) => ({
      ...d,
      categorySlug: slug,
      subjectSlug: "",
      category: d.category || picked?.title || "",
    }));
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    const slug = draft.slug.trim();

    if (!draft.title.trim()) return setError("Give the article a title.");
    if (!draft.categorySlug) return setError("Choose a category.");
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug))
      return setError("The web address must use lowercase letters, numbers and dashes.");
    if (slug === "all") return setError("The web address “all” is reserved. Choose another.");
    if (!user) return setError("You are signed out. Sign in again.");

    if (draft.kind === "review" && draft.reviewPage) {
      const s = Number(draft.reviewPage.score);
      if (!(s >= 0 && s <= 5)) return setError("The review rating must be a number from 0 to 5.");
    }
    if (draft.kind === "roundup" && !draft.roundupPage?.picks.some((p) => p.name.trim()))
      return setError("Add at least one named pick to the best-of page.");

    setSaving(true);
    try {
      if (isNew && (await articleExists(slug))) {
        setError("An article with that web address already exists.");
        return;
      }
      const next = await saveArticle(
        { ...draft, slug },
        {
          isNew,
          uid: user.uid,
          canPublish,
          categoryTitle: category?.title ?? draft.categorySlug,
        },
      );
      setDraft(next);
      setSaved(JSON.stringify(next));
      checkLinks(next);
      toast(next.status === "published" ? "Saved. It will be live within a minute." : "Saved.");
      if (isNew) router.replace(`/admin/articles/${slug}`);
    } catch {
      setError("Could not save. Check your connection and permissions, then try again.");
    } finally {
      setSaving(false);
    }
  }

  async function onDelete() {
    setDeleting(true);
    try {
      await deleteArticle(draft.slug);
      router.replace("/admin/articles");
    } catch {
      setConfirmOpen(false);
      setError("Could not delete. Try again.");
    } finally {
      setDeleting(false);
    }
  }

  const publicPath = `/${draft.categorySlug || "…"}/${draft.slug || "…"}`;

  return (
    <form onSubmit={onSubmit} className="mx-auto max-w-6xl">
      <PageHeader
        title={isNew ? `New ${KIND_NAME[draft.kind].toLowerCase()}` : start.title}
        description={`${KIND_NAME[draft.kind]} · ${isNew ? "not saved yet" : publicPath}`}
        actions={
          !isNew && start.status === "published" ? (
            <Link
              href={start.href}
              target="_blank"
              className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-widest uppercase"
            >
              View on site <ExternalLink className="size-3.5" strokeWidth={1.5} />
            </Link>
          ) : undefined
        }
      />

      {locked && (
        <p className="mt-6 border-l-2 border-primary bg-sage px-3 py-2 text-sm text-sage-text">
          Only editors can change this article. You can edit your own drafts.
        </p>
      )}
      {error && (
        <p role="alert" className="mt-6 border-l-2 border-accent-rose bg-panel px-3 py-2 text-sm">
          {error}
        </p>
      )}
      <BrokenLinks links={brokenLinks} />

      <fieldset disabled={locked} className="mt-8 grid gap-10 lg:grid-cols-[1fr_20rem]">
        {/* ---------- main column ---------- */}
        <div className="min-w-0 space-y-6">
          <Field label="Card title" htmlFor="title">
            <input
              id="title"
              value={draft.title}
              onChange={(e) => onTitle(e.target.value)}
              className={`${inputClass} font-serif text-2xl`}
            />
          </Field>

          <Field
            label="Short description"
            htmlFor="excerpt"
            hint="Shown on cards in lists. For guides it also appears under the title."
          >
            <textarea
              id="excerpt"
              rows={2}
              value={draft.excerpt ?? ""}
              onChange={(e) => set({ excerpt: e.target.value })}
              className={inputClass}
            />
          </Field>

          <ArticleContent
            draft={draft}
            initialBody={start.bodyHtml ?? ""}
            locked={locked}
            onBody={(bodyHtml) => set({ bodyHtml })}
            patchReview={patchReview}
            patchRoundup={patchRoundup}
          />

          <FormSection title="Card details" description="How this article looks when it appears in lists on the site.">
            <Field label="Label" htmlFor="label" hint="Small text above the title, for example “Health · Weight loss”.">
              <input id="label" value={draft.category} onChange={(e) => set({ category: e.target.value })} className={inputClass} />
            </Field>
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Badge" htmlFor="badge" hint="Optional, for example “Editor's pick”.">
                <input id="badge" value={draft.badge ?? ""} onChange={(e) => set({ badge: e.target.value })} className={inputClass} />
              </Field>
              <Field label="Button text" htmlFor="cta" hint="For example “Read the guide”.">
                <input id="cta" value={draft.ctaLabel ?? ""} onChange={(e) => set({ ctaLabel: e.target.value })} className={inputClass} />
              </Field>
              <Field label="Byline" htmlFor="author" hint="For example “By Pikoura team”.">
                <input id="author" value={draft.author ?? ""} onChange={(e) => set({ author: e.target.value })} className={inputClass} />
              </Field>
              <Field label="Read time" htmlFor="readtime" hint="Leave blank to work it out from the text.">
                <input id="readtime" value={draft.readTime} onChange={(e) => set({ readTime: e.target.value })} placeholder="8 min read" className={inputClass} />
              </Field>
              {draft.kind !== "review" && (
                <Field label="Rating (0–5)" htmlFor="rating" hint="Optional. Shows stars on large cards.">
                  <input
                    id="rating"
                    type="number"
                    step="0.1"
                    min={0}
                    max={5}
                    value={draft.rating ?? ""}
                    onChange={(e) => set({ rating: e.target.value === "" ? undefined : Number(e.target.value) })}
                    className={`${inputClass} max-w-28`}
                  />
                </Field>
              )}
            </div>
          </FormSection>

          <FormSection title="Search engines" description="Leave blank to use the title and short description.">
            <Field label="Page title" htmlFor="seo-title">
              <input id="seo-title" value={draft.seo?.title ?? ""} onChange={(e) => setSeo({ title: e.target.value })} className={inputClass} />
            </Field>
            <Field label="Description" htmlFor="seo-desc" hint="Around 150 characters works best.">
              <textarea id="seo-desc" rows={2} value={draft.seo?.description ?? ""} onChange={(e) => setSeo({ description: e.target.value })} className={inputClass} />
            </Field>
            <Field
              label="Social share image"
              hint="The picture shown when this link is shared. Best at 1200 × 630 pixels. Leave empty to use the cover image."
            >
              <ImageField value={draft.seo?.ogImage ?? ""} onChange={(ogImage) => setSeo({ ogImage })} />
            </Field>
          </FormSection>
        </div>

        {/* ---------- side column ---------- */}
        <aside className="space-y-5 lg:sticky lg:top-24 lg:self-start">
          <Panel title="Publish">
            <Field label="Status" htmlFor="status" hint={canPublish ? undefined : "Only editors can publish."}>
              <select
                id="status"
                value={canPublish ? draft.status : "draft"}
                disabled={!canPublish}
                onChange={(e) => set({ status: e.target.value as ContentStatus })}
                className={inputClass}
              >
                {STATUS_OPTIONS.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
            </Field>
          </Panel>

          <Panel title="Calculator">
            <Field
              label="Calculator on this page"
              htmlFor="calculator"
              hint="Shows a working calculator near the end of the article."
            >
              <select
                id="calculator"
                value={draft.calculator ?? ""}
                onChange={(e) => set({ calculator: e.target.value || undefined })}
                className={inputClass}
              >
                <option value="">None</option>
                {CALCULATORS.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.label}
                  </option>
                ))}
              </select>
            </Field>
          </Panel>

          <Panel title="Where it lives">
            <Field label="Category" htmlFor="category">
              <select id="category" value={draft.categorySlug} onChange={(e) => onCategory(e.target.value)} className={inputClass}>
                <option value="">Choose…</option>
                {categories.map((c) => (
                  <option key={c.slug} value={c.slug}>
                    {c.title}
                  </option>
                ))}
              </select>
            </Field>
            {subjects.length > 0 && (
              <Field label="Subject" htmlFor="subject">
                <select id="subject" value={draft.subjectSlug ?? ""} onChange={(e) => set({ subjectSlug: e.target.value })} className={inputClass}>
                  <option value="">None</option>
                  {subjects.map((s) => (
                    <option key={s.href} value={slugOfHref(s.href)}>
                      {s.title}
                    </option>
                  ))}
                </select>
              </Field>
            )}
            <Field
              label="Web address"
              htmlFor="slug"
              hint={isNew ? `Will live at ${publicPath}` : "The web address can't be changed after creation."}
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

          <Panel title="Cover image">
            <ImageField value={draft.image ?? ""} onChange={(image) => set({ image })} />
            <Field label="Image description" htmlFor="alt" hint="For people using screen readers.">
              <input id="alt" value={draft.imageAlt ?? ""} onChange={(e) => set({ imageAlt: e.target.value })} className={inputClass} />
            </Field>
          </Panel>
        </aside>
      </fieldset>

      <SaveBar
        saving={saving}
        dirty={dirty && !locked}
        backHref="/admin/articles"
        onDelete={isNew || !canDelete ? undefined : () => setConfirmOpen(true)}
      />

      <ConfirmDialog
        open={confirmOpen}
        title={`Delete “${start.title}”?`}
        message="It disappears from the site. If it is featured on the homepage, that spot is skipped. This can't be undone."
        busy={deleting}
        onConfirm={onDelete}
        onCancel={() => setConfirmOpen(false)}
      />
    </form>
  );
}