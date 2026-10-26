"use client";

import { blankSection } from "../../../lib/admin/homepage";
import type { Accent } from "../../../lib/accents";
import type { ArticleDoc, CategoryDoc, MagazineSectionConfig } from "../../../lib/types";
import Field, { inputClass } from "../ui/field";
import ListEditor from "../ui/listEditor";
import TextField from "../ui/textField";
import ArticlePicker from "./articlePicker";

const ACCENTS: { value: Accent; label: string }[] = [
  { value: "blue", label: "Blue" },
  { value: "rose", label: "Rose" },
  { value: "orange", label: "Orange" },
];

const slugOf = (s: MagazineSectionConfig) => s.href.replace(/^\//, "");

interface Props {
  sections: MagazineSectionConfig[];
  onChange: (sections: MagazineSectionConfig[]) => void;
  articles: ArticleDoc[];
  categories: CategoryDoc[];
}

export default function MagazineSectionsEditor({ sections, onChange, articles, categories }: Props) {
  const free = categories.find((c) => !sections.some((s) => slugOf(s) === c.slug)) ?? categories[0];

  return (
    <ListEditor<MagazineSectionConfig>
      items={sections}
      onChange={onChange}
      blank={() => blankSection(free)}
      addLabel="Add section"
      render={(s, set, i) => {
        const sides = [s.itemSlugs[0] ?? "", s.itemSlugs[1] ?? ""];
        const setSide = (idx: number, slug: string) => {
          const next = [...sides];
          next[idx] = slug;
          set({ ...s, itemSlugs: next });
        };

        function onCategory(slug: string) {
          const prev = categories.find((c) => c.slug === slugOf(s));
          const next = categories.find((c) => c.slug === slug);
          set({
            ...s,
            id: slug,
            href: slug ? `/${slug}` : "",
            title: !s.title || s.title === prev?.title ? (next?.title ?? s.title) : s.title,
          });
        }

        return (
          <>
            <p className="text-[11px] tracking-widest text-subtle uppercase">Section {i + 3}</p>

            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Category">
                <select
                  value={slugOf(s)}
                  onChange={(e) => onCategory(e.target.value)}
                  className={inputClass}
                >
                  <option value="">Choose…</option>
                  {categories.map((c) => (
                    <option key={c.slug} value={c.slug}>
                      {c.title}
                    </option>
                  ))}
                </select>
              </Field>
              <Field label="Accent color">
                <select
                  value={s.accent}
                  onChange={(e) => set({ ...s, accent: e.target.value as Accent })}
                  className={inputClass}
                >
                  {ACCENTS.map((a) => (
                    <option key={a.value} value={a.value}>
                      {a.label}
                    </option>
                  ))}
                </select>
              </Field>
              <TextField
                label="Small label"
                value={s.eyebrow}
                onChange={(eyebrow) => set({ ...s, eyebrow })}
                placeholder="Technology, considered"
              />
              <TextField label="Title" value={s.title} onChange={(title) => set({ ...s, title })} />
            </div>

            <Field label="Lead story (large)">
              <ArticlePicker articles={articles} value={s.leadSlug} onChange={(leadSlug) => set({ ...s, leadSlug })} />
            </Field>
            <Field label="Side story 1">
              <ArticlePicker articles={articles} value={sides[0]} onChange={(slug) => setSide(0, slug)} />
            </Field>
            <Field label="Side story 2">
              <ArticlePicker articles={articles} value={sides[1]} onChange={(slug) => setSide(1, slug)} />
            </Field>

            <TextField
              label="Quote"
              rows={2}
              value={s.quote.text}
              onChange={(text) => set({ ...s, quote: { ...s.quote, text } })}
            />
            <TextField
              label="Quote credit"
              value={s.quote.author}
              onChange={(author) => set({ ...s, quote: { ...s.quote, author } })}
            />
          </>
        );
      }}
    />
  );
}