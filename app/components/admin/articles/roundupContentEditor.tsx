"use client";

import { useEffect, useState } from "react";
import { blankPick } from "../../../lib/admin/pageDefaults";
import { listArticles } from "../../../lib/admin/articles";
import type { RoundupPageData } from "../../../lib/types";
import FormSection from "../ui/formSection";
import ListEditor from "../ui/listEditor";
import TextField from "../ui/textField";
import Toggle from "../ui/toggle";
import BylineFields from "./bylineFields";
import StringList from "./stringList";

interface Props {
  page: RoundupPageData;
  patch: (fn: (p: RoundupPageData) => RoundupPageData) => void;
}

export default function RoundupContentEditor({ page, patch }: Props) {
  const up = (change: Partial<RoundupPageData>) => patch((p) => ({ ...p, ...change }));
  const [reviews, setReviews] = useState<{ title: string; href: string }[]>([]);

  useEffect(() => {
    listArticles()
      .then((all) =>
        setReviews(all.filter((a) => a.kind === "review").map((a) => ({ title: a.title, href: a.href }))),
      )
      .catch(() => {});
  }, []);

  return (
    <>
      <datalist id="review-links">
        {reviews.map((r) => (
          <option key={r.href} value={r.href}>
            {r.title}
          </option>
        ))}
      </datalist>

      <FormSection title="Page headline" description="The big heading above the ranked list.">
        <TextField label="Headline" value={page.title} onChange={(title) => up({ title })} hint="Example: “7 best online weight loss programs”" />
        <TextField label="Italic ending" value={page.titleItalic} onChange={(titleItalic) => up({ titleItalic })} hint="Shown in green italics. Example: “for 2026”" />
        <TextField label="Summary line" rows={2} value={page.dek} onChange={(dek) => up({ dek })} />
        <TextField label="“Evaluated” line" value={page.evaluated} onChange={(evaluated) => up({ evaluated })} placeholder="21 services evaluated" />
      </FormSection>

      <FormSection title="Category summary" description="The intro text at the top of the page.">
        <TextField label="Summary title" value={page.summaryTitle} onChange={(summaryTitle) => up({ summaryTitle })} placeholder="Weight Loss Category Summary" />
        <TextField label="Summary heading" value={page.summaryHeading} onChange={(summaryHeading) => up({ summaryHeading })} placeholder="Weight Loss" />
        <StringList items={page.summary} onChange={(summary) => up({ summary })} addLabel="Add paragraph" multiline />
      </FormSection>

      <FormSection title="Byline">
        <BylineFields
          author={page.author}
          reviewer={page.reviewer}
          onAuthor={(author) => up({ author })}
          onReviewer={(reviewer) => up({ reviewer })}
        />
      </FormSection>

      <FormSection
        title="Ranked picks"
        description="The order here is the ranking: the first pick is #1. Use the arrows to reorder."
      >
        <ListEditor
          items={page.picks}
          onChange={(picks) => up({ picks })}
          blank={blankPick}
          addLabel="Add pick"
          render={(pick, set, i) => (
            <>
              <p className="text-[11px] tracking-widest text-subtle uppercase">Pick #{i + 1}</p>
              <div className="grid gap-4 sm:grid-cols-2">
                <TextField label="Name" value={pick.name} onChange={(name) => set({ ...pick, name })} />
                <TextField label="Type label" value={pick.kind} onChange={(kind) => set({ ...pick, kind })} placeholder="Online program" />
                <TextField label="Small label" value={pick.eyebrow} onChange={(eyebrow) => set({ ...pick, eyebrow })} placeholder="Online weight management" />
                <TextField label="Logo letter" narrow value={pick.monogram} onChange={(monogram) => set({ ...pick, monogram })} hint="Blank = first letter of the name." />
                <TextField label="Rating (0–5)" narrow value={pick.score} onChange={(score) => set({ ...pick, score })} />
                <TextField label="Best for" value={pick.bestFor} onChange={(bestFor) => set({ ...pick, bestFor })} placeholder="Personalized support" />
                <TextField label="Price from" value={pick.price} onChange={(price) => set({ ...pick, price })} placeholder="$99/mo" />
                <TextField label="Affiliate link" value={pick.visitHref} onChange={(visitHref) => set({ ...pick, visitHref })} placeholder="https://…" />
              </div>
              <TextField
                label="Link to full review"
                list="review-links"
                value={pick.reviewHref}
                onChange={(reviewHref) => set({ ...pick, reviewHref })}
                hint="Start typing to pick one of your reviews. Leave empty to hide the link."
              />
              <TextField label="Summary" rows={3} value={pick.summary} onChange={(summary) => set({ ...pick, summary })} />
              <div>
                <p className="mb-2 text-xs font-semibold tracking-wide uppercase">Why it stands out</p>
                <StringList
                  items={pick.reasons}
                  onChange={(reasons) => set({ ...pick, reasons })}
                  addLabel="Add reason"
                  placeholder="Clear pricing"
                />
              </div>
              <Toggle
                checked={!!pick.featured}
                onChange={(on) =>
                  up({
                    picks: page.picks.map((p, idx) => ({
                      ...p,
                      featured: idx === i ? on : on ? false : p.featured,
                    })),
                  })
                }
                label="Highlight as the top pick"
              />
              {pick.featured && (
                <TextField label="Badge text" value={pick.badge ?? ""} onChange={(badge) => set({ ...pick, badge })} placeholder="Best overall" />
              )}
            </>
          )}
        />
      </FormSection>
    </>
  );
}