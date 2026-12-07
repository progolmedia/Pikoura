"use client";

import type { ReviewPageData } from "../../../lib/types";
import { inputClass } from "../ui/field";
import FormSection from "../ui/formSection";
import ImageField from "../ui/imageField";
import ListEditor from "../ui/listEditor";
import TextField from "../ui/textField";
import BylineFields from "./bylineFields";
import ExtraSectionsEditor from "./extraSectionsEditor";
import StringList from "./stringList";

interface Props {
  page: ReviewPageData;
  patch: (fn: (p: ReviewPageData) => ReviewPageData) => void;
  disabled?: boolean;
}

export default function ReviewContentEditor({ page, patch, disabled }: Props) {
  const up = (change: Partial<ReviewPageData>) => patch((p) => ({ ...p, ...change }));

  return (
    <>
      <FormSection title="Review headline" description="The product name and heading at the top of the review page.">
        <TextField
          label="Headline"
          value={page.title}
          onChange={(title) => up({ title })}
          hint="Example: “Modern Health review:”"
        />
        <TextField
          label="Italic ending"
          value={page.titleItalic}
          onChange={(titleItalic) => up({ titleItalic })}
          hint="Shown in green italics. Example: “Is it worth it?”"
        />
        <TextField label="Summary line" rows={2} value={page.dek} onChange={(dek) => up({ dek })} />
        <TextField
          label="Rating (0–5)"
          narrow
          value={page.score}
          onChange={(score) => up({ score })}
          hint="This also sets the stars on the article's card."
        />
      </FormSection>

      <FormSection
        title="Product box"
        description="The top of the review: pictures on the left; name, price, summary line, highlights and button on the right. The price and button come from the verdict box below."
      >
        <div>
          <p className="mb-1 text-xs font-semibold tracking-wide uppercase">Product pictures</p>
          <p className="mb-3 text-xs text-subtle">
            Clean product shots work best. Leave empty to use the pictures already in the review.
          </p>
          <ListEditor<string>
            items={page.productImages ?? []}
            onChange={(productImages) => up({ productImages })}
            blank={() => ""}
            addLabel="Add picture"
            render={(src, set) => <ImageField value={src} onChange={set} />}
          />
        </div>
        <TextField
          label="Usual price (crossed out)"
          narrow
          value={page.originalPrice ?? ""}
          onChange={(originalPrice) => up({ originalPrice })}
          placeholder="$69.99"
          hint="Optional. Shown crossed out next to “Price from”."
        />
        <div>
          <p className="mb-2 text-xs font-semibold tracking-wide uppercase">Quick highlights</p>
          <StringList
            items={page.highlights ?? []}
            onChange={(highlights) => up({ highlights })}
            addLabel="Add highlight"
            placeholder="One bottle provides a 30-day supply"
          />
          <p className="mt-2 text-xs text-subtle">Leave empty to use the verdict box highlights.</p>
        </div>
      </FormSection>

      <FormSection title="Byline">
        <BylineFields
          author={page.author}
          reviewer={page.reviewer}
          onAuthor={(author) => up({ author })}
          onReviewer={(reviewer) => up({ reviewer })}
        />
      </FormSection>

      <FormSection title="Verdict box" description="The dark box under the headline.">
        <TextField label="Verdict headline" value={page.verdictTitle} onChange={(verdictTitle) => up({ verdictTitle })} />
        <TextField label="Verdict" rows={4} value={page.verdict} onChange={(verdict) => up({ verdict })} />
        <div>
          <p className="mb-2 text-xs font-semibold tracking-wide uppercase">Highlights (ticked)</p>
          <StringList
            items={page.verdictPoints}
            onChange={(verdictPoints) => up({ verdictPoints })}
            addLabel="Add highlight"
            placeholder="Strong clinical access"
          />
        </div>
        <div className="grid gap-5 sm:grid-cols-2">
          <TextField label="Price from" value={page.price} onChange={(price) => up({ price })} placeholder="$99" />
          <TextField label="After the price" value={page.priceNote} onChange={(priceNote) => up({ priceNote })} placeholder="/month" />
          <TextField label="Button text" value={page.visitLabel} onChange={(visitLabel) => up({ visitLabel })} placeholder="Visit Modern Health" />
          <TextField label="Affiliate link" value={page.visitHref} onChange={(visitHref) => up({ visitHref })} placeholder="https://…" />
        </div>
        <TextField
          label="Disclosure note"
          rows={2}
          value={page.disclosure}
          onChange={(disclosure) => up({ disclosure })}
          hint="The grey note above “The quick take”."
        />
      </FormSection>

      <FormSection title="The quick take">
        <StringList
          items={page.quickTake}
          onChange={(quickTake) => up({ quickTake })}
          addLabel="Add paragraph"
          multiline
        />
        <TextField label="Bottom line" rows={2} value={page.bottomLine} onChange={(bottomLine) => up({ bottomLine })} hint="The large green quote." />
      </FormSection>

      <FormSection title="Pros & cons">
        <div>
          <p className="mb-2 text-xs font-semibold tracking-wide uppercase">What we like</p>
          <StringList items={page.likes} onChange={(likes) => up({ likes })} addLabel="Add pro" />
        </div>
        <div>
          <p className="mb-2 text-xs font-semibold tracking-wide uppercase">Keep in mind</p>
          <StringList items={page.caveats} onChange={(caveats) => up({ caveats })} addLabel="Add con" />
        </div>
      </FormSection>

      <FormSection title="How it works">
        <TextField label="Explanation" rows={4} value={page.howItWorks} onChange={(howItWorks) => up({ howItWorks })} />
        <TextField
          label="Medical note (optional)"
          rows={3}
          value={page.medicalNote ?? ""}
          onChange={(medicalNote) => up({ medicalNote })}
          hint="The blue box. Leave empty to hide it."
        />
      </FormSection>

      <FormSection title="At a glance" description="The small summary table on the right of the page.">
        <ListEditor
          items={page.glance}
          onChange={(glance) => up({ glance })}
          blank={() => ({ label: "", value: "" })}
          addLabel="Add row"
          render={(row, set) => (
            <div className="grid gap-3 sm:grid-cols-2">
              <input placeholder="Label" value={row.label} onChange={(e) => set({ ...row, label: e.target.value })} className={inputClass} />
              <input placeholder="Value" value={row.value} onChange={(e) => set({ ...row, value: e.target.value })} className={inputClass} />
            </div>
          )}
        />
      </FormSection>

      <FormSection
        title="More sections"
        description="Features, pricing, who it's for, alternatives and sources. Each appears in the review's menu. Sections left empty are not saved."
      >
        <ExtraSectionsEditor
          sections={page.extraSections ?? []}
          disabled={disabled}
          patch={(fn) => patch((p) => ({ ...p, extraSections: fn(p.extraSections ?? []) }))}
        />
      </FormSection>

      <FormSection title="Frequently asked questions">
        <ListEditor
          items={page.faqs}
          onChange={(faqs) => up({ faqs })}
          blank={() => ({ q: "", a: "" })}
          addLabel="Add question"
          render={(faq, set) => (
            <>
              <input placeholder="Question" value={faq.q} onChange={(e) => set({ ...faq, q: e.target.value })} className={inputClass} />
              <textarea rows={3} placeholder="Answer" value={faq.a} onChange={(e) => set({ ...faq, a: e.target.value })} className={inputClass} />
            </>
          )}
        />
      </FormSection>
    </>
  );
}