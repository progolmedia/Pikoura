"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { saveHomepage } from "../../../lib/admin/homepage";
import { useUnsavedWarning } from "../../../lib/admin/useUnsavedWarning";
import { DEFAULT_HERO, DEFAULT_HOW_WE_REVIEW } from "../../../lib/homepageDefaults";
import type { ArticleDoc, CategoryDoc, HomepageConfig, HowWeReviewConfig } from "../../../lib/types";
import FormSection from "../ui/formSection";
import PageHeader from "../ui/pageHeader";
import BrokenLinks, { useBrokenLinks } from "../ui/brokenLinks";
import SaveBar from "../ui/saveBar";
import { useToast } from "../ui/toast";
import ArticleListEditor from "./articleListEditor";
import HowWeReviewEditor from "./howWeReviewEditor";
import HeroEditor from "./heroEditor";
import MagazineSectionsEditor from "./magazineSectionsEditor";

interface Props {
  initial: HomepageConfig;
  articles: ArticleDoc[];
  categories: CategoryDoc[];
}

export default function HomepageForm({ initial, articles, categories }: Props) {
  const toast = useToast();
  const [draft, setDraft] = useState<HomepageConfig>(initial);
  const [saved, setSaved] = useState(() => JSON.stringify(initial));
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const { broken: brokenLinks, check: checkLinks } = useBrokenLinks();

  // check the homepage's links as soon as it opens
  useEffect(() => {
    checkLinks(initial);
  }, [initial, checkLinks]);

  const dirty = JSON.stringify(draft) !== saved;
  useUnsavedWarning(dirty);

  const set = (patch: Partial<HomepageConfig>) => setDraft((d) => ({ ...d, ...patch }));
  const how = draft.howWeReview ?? DEFAULT_HOW_WE_REVIEW;
  const hero = draft.hero ?? DEFAULT_HERO;

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    if (!hero.headline.trim()) return setError("Add the hero headline.");

    if (draft.editorsPicks.filter(Boolean).length === 0)
      return setError("Choose at least one Editor's pick.");
    if (draft.healthArticles.filter(Boolean).length === 0)
      return setError("Choose at least one story for the Health section.");

    const seen = new Set<string>();
    for (let i = 0; i < draft.magazineSections.length; i++) {
      const s = draft.magazineSections[i];
      const slug = s.href.replace(/^\//, "");
      if (!slug) return setError(`Section ${i + 3}: choose a category.`);
      if (seen.has(slug)) return setError("Each category can have only one section.");
      seen.add(slug);
      if (!s.leadSlug) return setError(`Section ${i + 3}: choose a lead story.`);
      if (!s.quote.text.trim()) return setError(`Section ${i + 3}: add the quote.`);
    }

    if (!how.steps.some((s) => s.title.trim()))
      return setError("Add at least one step to the “How we review” band.");

    setSaving(true);
    try {
      const next = await saveHomepage(draft);
      setDraft(next);
      setSaved(JSON.stringify(next));
      checkLinks(next);
      toast("Saved. The homepage updates within a minute.");
    } catch {
      setError("Could not save. Check your connection and permissions, then try again.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="mx-auto max-w-3xl">
      <PageHeader
        title="Homepage"
        description="Choose which stories appear on the homepage and in what order. Only published articles can be featured."
        actions={
          <Link
            href="/"
            target="_blank"
            className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-widest uppercase"
          >
            View site <ExternalLink className="size-3.5" strokeWidth={1.5} />
          </Link>
        }
      />

      {error && (
        <p role="alert" className="mt-6 border-l-2 border-accent-rose bg-panel px-3 py-2 text-sm">
          {error}
        </p>
      )}
      <BrokenLinks links={brokenLinks} />

      <FormSection title="Hero" description="The big opening section at the top of the homepage.">
        <HeroEditor value={hero} onChange={(next) => set({ hero: next })} />
      </FormSection>

      <FormSection
        title="Editor's picks"
        description="The first story is the large card on the left. The others form the list on the right. Four stories in total looks best."
      >
        <ArticleListEditor
          articles={articles}
          items={draft.editorsPicks}
          onChange={(editorsPicks) => set({ editorsPicks })}
          firstLabel="Large story"
          otherLabel="Side story"
          addLabel="Add story"
        />
      </FormSection>

      <FormSection
        title="Health section"
        description="The first story is the large card with the white box. The others are the numbered rows. Four in total looks best."
      >
        <ArticleListEditor
          articles={articles}
          items={draft.healthArticles}
          onChange={(healthArticles) => set({ healthArticles })}
          firstLabel="Large card"
          otherLabel="Numbered story"
          addLabel="Add story"
        />
      </FormSection>

      <FormSection
        title="Magazine sections"
        description="These follow the Health section, in this order. Numbers, the alternating layout and the dividing lines are added for you."
      >
        <MagazineSectionsEditor
          sections={draft.magazineSections}
          onChange={(magazineSections) => set({ magazineSections })}
          articles={articles}
          categories={categories}
        />
      </FormSection>

      <FormSection
        title="“How we review” band"
        description="The dark band near the bottom of the homepage. It also appears at the bottom of every category page."
      >
        <HowWeReviewEditor value={how} onChange={(howWeReview: HowWeReviewConfig) => set({ howWeReview })} />
      </FormSection>

      <SaveBar saving={saving} dirty={dirty} backHref="/admin" />
    </form>
  );
}