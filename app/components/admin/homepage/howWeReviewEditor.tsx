"use client";

import type { HowWeReviewConfig } from "../../../lib/types";
import { inputClass } from "../ui/field";
import ListEditor from "../ui/listEditor";
import TextField from "../ui/textField";

interface Props {
  value: HowWeReviewConfig;
  onChange: (value: HowWeReviewConfig) => void;
}

export default function HowWeReviewEditor({ value, onChange }: Props) {
  const up = (patch: Partial<HowWeReviewConfig>) => onChange({ ...value, ...patch });

  return (
    <>
      <TextField label="Small label" value={value.eyebrow} onChange={(eyebrow) => up({ eyebrow })} />
      <div className="grid gap-5 sm:grid-cols-2">
        <TextField label="Headline" value={value.heading} onChange={(heading) => up({ heading })} />
        <TextField
          label="Italic ending"
          value={value.italic}
          onChange={(italic) => up({ italic })}
          hint="Shown in green italics under the headline."
        />
      </div>
      <TextField label="Paragraph" rows={3} value={value.body} onChange={(body) => up({ body })} />
      <div className="grid gap-5 sm:grid-cols-2">
        <TextField label="Button text" value={value.ctaLabel} onChange={(ctaLabel) => up({ ctaLabel })} />
        <TextField label="Button link" value={value.ctaHref} onChange={(ctaHref) => up({ ctaHref })} />
      </div>

      <div>
        <p className="mb-2 text-xs font-semibold tracking-wide uppercase">Steps</p>
        <ListEditor
          items={value.steps}
          onChange={(steps) => up({ steps })}
          blank={() => ({ title: "", text: "" })}
          addLabel="Add step"
          render={(step, set) => (
            <>
              <input
                placeholder="Step title"
                value={step.title}
                onChange={(e) => set({ ...step, title: e.target.value })}
                className={inputClass}
              />
              <textarea
                rows={2}
                placeholder="One line explaining it"
                value={step.text}
                onChange={(e) => set({ ...step, text: e.target.value })}
                className={inputClass}
              />
            </>
          )}
        />
      </div>

      <div>
        <p className="mb-2 text-xs font-semibold tracking-wide uppercase">Four policy links</p>
        <div className="space-y-3">
          {value.policies.map((p, i) => (
            <div key={i} className="grid gap-3 border border-line bg-surface p-4 sm:grid-cols-2">
              <input
                placeholder="Label"
                value={p.label}
                onChange={(e) =>
                  up({ policies: value.policies.map((x, idx) => (idx === i ? { ...x, label: e.target.value } : x)) })
                }
                className={inputClass}
              />
              <input
                placeholder="Link, e.g. /editorial-policy"
                value={p.href}
                onChange={(e) =>
                  up({ policies: value.policies.map((x, idx) => (idx === i ? { ...x, href: e.target.value } : x)) })
                }
                className={inputClass}
              />
            </div>
          ))}
        </div>
      </div>
    </>
  );
}