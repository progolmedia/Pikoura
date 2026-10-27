"use client";

import { useState } from "react";
import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { saveSiteSettings } from "../../../lib/admin/siteSettings";
import { useUnsavedWarning } from "../../../lib/admin/useUnsavedWarning";
import { DEFAULT_FOOTER } from "../../../lib/siteDefaults";
import type { SiteSettings } from "../../../lib/types";
import FormSection from "../ui/formSection";
import PageHeader from "../ui/pageHeader";
import SaveBar from "../ui/saveBar";
import { useToast } from "../ui/toast";
import FooterEditor from "./footerEditor";
import NavEditor from "./navEditor";
import TrendingEditor from "./trendingEditor";

export default function SettingsForm({ initial }: { initial: SiteSettings }) {
  const toast = useToast();
  const [draft, setDraft] = useState<SiteSettings>(initial);
  const [saved, setSaved] = useState(() => JSON.stringify(initial));
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const dirty = JSON.stringify(draft) !== saved;
  useUnsavedWarning(dirty);

  const set = (patch: Partial<SiteSettings>) => setDraft((d) => ({ ...d, ...patch }));

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    const hasMenu = draft.navLinks.some((n) =>
      n.label.trim() &&
      (n.children ? n.children.some((c) => c.label.trim() && c.href.trim()) : n.href?.trim()),
    );
    if (!hasMenu) return setError("The header menu needs at least one item with a link.");

    setSaving(true);
    try {
      const next = await saveSiteSettings(draft);
      setDraft(next);
      setSaved(JSON.stringify(next));
      toast("Saved. The site updates within a minute.");
    } catch {
      setError("Could not save. Check your connection and permissions, then try again.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="mx-auto max-w-3xl">
      <PageHeader
        title="Site settings"
        description="The header menu, the footer and the scrolling line at the top of the homepage."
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

      <FormSection
        title="Header menu"
        description="New categories are not added here automatically, so add them when you create one. A dropdown groups several links under one label."
      >
        <NavEditor items={draft.navLinks} onChange={(navLinks) => set({ navLinks })} />
      </FormSection>

      <FormSection title="Footer" description="Footer links should point to pages that exist. Create them under Pages.">
        <FooterEditor
          columns={draft.footerColumns}
          onColumns={(footerColumns) => set({ footerColumns })}
          content={draft.footer ?? DEFAULT_FOOTER}
          onContent={(footer) => set({ footer })}
        />
      </FormSection>

      <FormSection
        title="Trending bar"
        description="Messages that scroll across the top of the homepage. Leave this empty to hide the bar."
      >
        <TrendingEditor items={draft.trending} onChange={(trending) => set({ trending })} />
      </FormSection>

      <SaveBar saving={saving} dirty={dirty} backHref="/admin" />
    </form>
  );
}