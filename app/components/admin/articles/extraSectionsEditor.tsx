"use client";

import { useState } from "react";
import { ArrowDown, ArrowUp, Plus, Trash2 } from "lucide-react";
import { slugify } from "../../../lib/firestore/utils";
import { inputClass } from "../ui/field";
import RichTextEditor from "./richTextEditor";

export interface ExtraSection {
  id: string;
  label: string;
  html: string;
}

const PRESETS = [
  { id: "features", label: "Features" },
  { id: "pricing", label: "Pricing" },
  { id: "who", label: "Who it's for" },
  { id: "alternatives", label: "Alternatives" },
  { id: "sources", label: "Sources" },
];

const RESERVED = ["quick-take", "pros-cons", "how-it-works", "faq"];

interface Props {
  sections: ExtraSection[];
  patch: (fn: (list: ExtraSection[]) => ExtraSection[]) => void;
  disabled?: boolean;
}

export default function ExtraSectionsEditor({ sections, patch, disabled }: Props) {
  const [choice, setChoice] = useState("custom");
  const available = PRESETS.filter((p) => !sections.some((s) => s.id === p.id));
  const selected = available.some((p) => p.id === choice) ? choice : "custom";

  function add() {
    const preset = PRESETS.find((p) => p.id === selected);
    let label = preset?.label ?? "";
    if (!preset) {
      label = (window.prompt("Name this section") ?? "").trim();
      if (!label) return;
    }
    patch((list) => {
      const used = list.map((s) => s.id);
      const base = preset?.id ?? (slugify(label) || "section");
      let id = base;
      let n = 2;
      while (used.includes(id) || RESERVED.includes(id)) id = `${base}-${n++}`;
      return [...list, { id, label, html: "" }];
    });
    setChoice("custom");
  }

  const move = (i: number, dir: -1 | 1) =>
    patch((list) => {
      const j = i + dir;
      if (j < 0 || j >= list.length) return list;
      const copy = [...list];
      [copy[i], copy[j]] = [copy[j], copy[i]];
      return copy;
    });

  const btn = "grid size-8 place-items-center border border-line hover:bg-ink/5 disabled:opacity-30";

  return (
    <div className="space-y-5">
      {sections.map((s, i) => (
        <div key={s.id} className="border border-line bg-surface p-4">
          <div className="flex items-center gap-2">
            <input
              aria-label="Section title"
              value={s.label}
              onChange={(e) =>
                patch((list) => list.map((x) => (x.id === s.id ? { ...x, label: e.target.value } : x)))
              }
              className={`${inputClass} font-serif text-xl`}
            />
            <button type="button" aria-label="Move up" disabled={i === 0} onClick={() => move(i, -1)} className={btn}>
              <ArrowUp className="size-4" />
            </button>
            <button
              type="button"
              aria-label="Move down"
              disabled={i === sections.length - 1}
              onClick={() => move(i, 1)}
              className={btn}
            >
              <ArrowDown className="size-4" />
            </button>
            <button
              type="button"
              aria-label="Remove section"
              onClick={() => {
                if (window.confirm(`Remove “${s.label}” and its content?`))
                  patch((list) => list.filter((x) => x.id !== s.id));
              }}
              className={`${btn} text-accent-rose`}
            >
              <Trash2 className="size-4" />
            </button>
          </div>
          <div className="mt-4">
            <RichTextEditor
              value={s.html}
              disabled={disabled}
              onChange={(html) =>
                patch((list) => list.map((x) => (x.id === s.id ? { ...x, html } : x)))
              }
            />
          </div>
        </div>
      ))}

      <div className="flex flex-wrap items-center gap-3">
        <select
          value={selected}
          onChange={(e) => setChoice(e.target.value)}
          aria-label="Section to add"
          className={`${inputClass} sm:w-auto`}
        >
          {available.map((p) => (
            <option key={p.id} value={p.id}>
              {p.label}
            </option>
          ))}
          <option value="custom">Custom section…</option>
        </select>
        <button
          type="button"
          onClick={add}
          className="inline-flex items-center gap-2 border border-ink px-4 py-2.5 text-[11px] font-semibold tracking-widest uppercase"
        >
          <Plus className="size-4" /> Add section
        </button>
      </div>
    </div>
  );
}