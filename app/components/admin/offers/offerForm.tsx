"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { listAllCategories } from "../../../lib/admin/categories";
import {
  blankOffer,
  deleteOffer,
  fromDateInput,
  saveOffer,
  toDateInput,
} from "../../../lib/admin/offers";
import { useUnsavedWarning } from "../../../lib/admin/useUnsavedWarning";
import { offerState } from "../../../lib/offers/match";
import { parseVideo } from "../../../lib/offers/media";
import type { CategoryDoc, OfferDoc, OfferFrequency } from "../../../lib/types";
import OfferCard from "../../promo/offerCard";
import ConfirmDialog from "../ui/confirmDialog";
import Field, { inputClass } from "../ui/field";
import FormSection from "../ui/formSection";
import PageHeader from "../ui/pageHeader";
import Panel from "../ui/panel";
import SaveBar from "../ui/saveBar";
import TextField from "../ui/textField";
import Toggle from "../ui/toggle";
import { useToast } from "../ui/toast";
import MediaField from "./mediaField";

const FREQUENCY: { value: OfferFrequency; label: string }[] = [
  { value: "session", label: "Once per visit" },
  { value: "day", label: "Once a day" },
  { value: "week", label: "Once a week" },
];

const STATE_TEXT = {
  live: "Live on the site",
  scheduled: "Waiting for its start date",
  ended: "Past its end date",
  off: "Switched off",
} as const;

interface Props {
  initial?: OfferDoc;
  nextPriority?: number;
}

export default function OfferForm({ initial, nextPriority = 1 }: Props) {
  const isNew = !initial;
  const router = useRouter();
  const toast = useToast();

  const [start] = useState(() => initial ?? blankOffer(nextPriority));
  const [draft, setDraft] = useState<OfferDoc>(start);
  const [saved, setSaved] = useState(() => JSON.stringify(start));
  const [categories, setCategories] = useState<CategoryDoc[]>([]);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    listAllCategories().then(setCategories).catch(() => {});
  }, []);

  const dirty = JSON.stringify(draft) !== saved;
  useUnsavedWarning(dirty);

  const set = (patch: Partial<OfferDoc>) => setDraft((d) => ({ ...d, ...patch }));
  const setShowOn = (patch: Partial<OfferDoc["showOn"]>) =>
    setDraft((d) => ({ ...d, showOn: { ...d.showOn, ...patch } }));

  const toggleCategory = (slug: string) =>
    setDraft((d) => ({
      ...d,
      categorySlugs: d.categorySlugs.includes(slug)
        ? d.categorySlugs.filter((s) => s !== slug)
        : [...d.categorySlugs, slug],
    }));

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    const d = draft;

    if (!d.name.trim()) return setError("Give the offer a name so you can find it later.");
    if (!d.title.trim()) return setError("Add a headline.");
    if (!d.cta.trim()) return setError("Add the button text.");
    if (!d.href.trim()) return setError("Add the link the button should open.");
    if (!d.showOn.homepage && !d.showOn.categoryPages && !d.showOn.articlePages)
      return setError("Choose at least one place for the offer to appear.");
    if (d.media) {
      if (!d.media.src.trim()) return setError("Add the picture or video, or choose “No media”.");
      if (d.media.type === "video" && !parseVideo(d.media.src))
        return setError("That video link isn't valid.");
    }
    if (d.startsAt && d.endsAt && d.endsAt < d.startsAt)
      return setError("The end date can't be before the start date.");

    setSaving(true);
    try {
      const next = await saveOffer(d, isNew);
      setDraft(next);
      setSaved(JSON.stringify(next));
      toast("Saved. It reaches the live site within a minute.");
      if (isNew) router.replace(`/admin/offers/${next.id}`);
    } catch {
      setError("Could not save. Check your connection and permissions, then try again.");
    } finally {
      setSaving(false);
    }
  }

  async function onDelete() {
    setDeleting(true);
    try {
      await deleteOffer(draft.id);
      router.replace("/admin/offers");
    } catch {
      setConfirmOpen(false);
      setError("Could not delete. Try again.");
    } finally {
      setDeleting(false);
    }
  }

  const state = offerState(draft);

  return (
    <form onSubmit={onSubmit} className="mx-auto max-w-6xl">
      <PageHeader
        title={isNew ? "New offer" : start.name || "Offer"}
        description="A popup shown to visitors while they read. It only appears on the pages you choose below."
      />

      {error && (
        <p role="alert" className="mt-6 border-l-2 border-accent-rose bg-panel px-3 py-2 text-sm">
          {error}
        </p>
      )}

      <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_24rem]">
        {/* ---------- main column ---------- */}
        <div className="min-w-0">
          <TextField
            label="Offer name"
            value={draft.name}
            onChange={(name) => set({ name })}
            hint="Only you see this. For example: “TrimRx, Health pages, November”."
          />

          <FormSection title="What visitors see">
            <div className="grid gap-5 sm:grid-cols-2">
              <TextField label="Small label" value={draft.badge ?? ""} onChange={(badge) => set({ badge })} placeholder="Our top pick" hint="Optional chip above the headline." />
              <div className="grid grid-cols-2 gap-3">
                <TextField label="Score" narrow value={draft.score ?? ""} onChange={(score) => set({ score })} placeholder="9.6" hint="Optional." />
                <TextField label="Out of" narrow value={draft.scoreOutOf ?? ""} onChange={(scoreOutOf) => set({ scoreOutOf })} placeholder="10" />
              </div>
            </div>
            <TextField label="Headline" value={draft.title} onChange={(title) => set({ title })} />
            <TextField label="Message" rows={3} value={draft.body} onChange={(body) => set({ body })} hint="One or two short sentences work best." />
            <div className="grid gap-5 sm:grid-cols-2">
              <TextField label="Button text" value={draft.cta} onChange={(cta) => set({ cta })} />
              <TextField label="Button link" value={draft.href} onChange={(href) => set({ href })} placeholder="https://…" hint="Your affiliate link." />
            </div>
            <TextField label="“No thanks” text" value={draft.dismiss} onChange={(dismiss) => set({ dismiss })} />
          </FormSection>

          <FormSection
            title="Picture or video"
            description="Optional. Show the product being discussed. Without it, the popup is a clean, centered card."
          >
            <MediaField value={draft.media} onChange={(media) => set({ media })} />
          </FormSection>

          <FormSection title="Where it appears" description="The homepage stays clear unless you switch it on.">
            <div className="space-y-4">
              <Toggle checked={draft.showOn.categoryPages} onChange={(v) => setShowOn({ categoryPages: v })} label="Category pages (Health, Gadgets…)" />
              <Toggle checked={draft.showOn.articlePages} onChange={(v) => setShowOn({ articlePages: v })} label="Articles (reviews, best-of pages, guides)" />
              <Toggle checked={draft.showOn.homepage} onChange={(v) => setShowOn({ homepage: v })} label="Homepage" />
            </div>
            <Field
              label="Only for these categories"
              hint="Leave all unticked to show on every category. Doesn't apply to the homepage."
            >
              <div className="grid gap-2 sm:grid-cols-2">
                {categories.map((c) => (
                  <label key={c.slug} className="flex items-center gap-2 text-sm">
                    <input
                      type="checkbox"
                      checked={draft.categorySlugs.includes(c.slug)}
                      onChange={() => toggleCategory(c.slug)}
                      className="size-4 accent-primary"
                    />
                    {c.title}
                  </label>
                ))}
              </div>
            </Field>
          </FormSection>

          <FormSection title="Timing">
            <div className="grid gap-5 sm:grid-cols-2">
              <TextField
                label="Show after (seconds)"
                narrow
                value={String(draft.delaySeconds)}
                onChange={(v) => set({ delaySeconds: Math.min(120, Number(v.replace(/\D/g, "")) || 0) })}
                hint="Counted from when the page opens. 0 = straight away."
              />
              <Field label="How often" htmlFor="frequency" hint="After a visitor closes it, it stays away for this long.">
                <select
                  id="frequency"
                  value={draft.frequency}
                  onChange={(e) => set({ frequency: e.target.value as OfferFrequency })}
                  className={inputClass}
                >
                  {FREQUENCY.map((f) => (
                    <option key={f.value} value={f.value}>
                      {f.label}
                    </option>
                  ))}
                </select>
              </Field>
            </div>
            <Toggle
              checked={draft.exitIntent}
              onChange={(exitIntent) => set({ exitIntent })}
              label="Also show when a visitor's mouse leaves the page (desktop)"
            />
          </FormSection>

          <FormSection title="Schedule" description="Optional. Use it for promotions with a deadline.">
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Starts on" htmlFor="starts">
                <input id="starts" type="date" value={toDateInput(draft.startsAt)} onChange={(e) => set({ startsAt: fromDateInput(e.target.value) })} className={inputClass} />
              </Field>
              <Field label="Ends on" htmlFor="ends" hint="The offer stays until the end of this day.">
                <input id="ends" type="date" value={toDateInput(draft.endsAt)} onChange={(e) => set({ endsAt: fromDateInput(e.target.value, true) })} className={inputClass} />
              </Field>
            </div>
          </FormSection>
        </div>

        {/* ---------- side column ---------- */}
        <aside className="space-y-5 lg:sticky lg:top-24 lg:max-h-[calc(100vh-7rem)] lg:self-start lg:overflow-y-auto">
          <Panel title="Status">
            <Toggle checked={draft.enabled} onChange={(enabled) => set({ enabled })} label="Offer is on" />
            <p className="text-xs text-subtle">{STATE_TEXT[state]}</p>
            <TextField
              label="Priority"
              narrow
              value={String(draft.priority)}
              onChange={(v) => set({ priority: Number(v.replace(/\D/g, "")) || 1 })}
              hint="If two offers fit the same page, the lowest number is shown. Only one popup appears per page."
            />
          </Panel>

          <Panel title="Preview">
            <div className="bg-ink/5 p-3">
              <OfferCard offer={draft} preview />
            </div>
            <p className="text-xs text-subtle">
              A preview. Buttons don&apos;t work here. On a wide screen with media, the card sits
              side by side.
            </p>
          </Panel>
        </aside>
      </div>

      <SaveBar
        saving={saving}
        dirty={dirty}
        backHref="/admin/offers"
        onDelete={isNew ? undefined : () => setConfirmOpen(true)}
      />

      <ConfirmDialog
        open={confirmOpen}
        title={`Delete “${start.name}”?`}
        message="Visitors will stop seeing this popup. This can't be undone."
        busy={deleting}
        onConfirm={onDelete}
        onCancel={() => setConfirmOpen(false)}
      />
    </form>
  );
}