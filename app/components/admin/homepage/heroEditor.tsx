"use client";

import type { HeroConfig, HeroSlide } from "../../../lib/types";
import { inputClass } from "../ui/field";
import ImageField from "../ui/imageField";
import ListEditor from "../ui/listEditor";
import TextField from "../ui/textField";
import StringList from "../articles/stringList";

interface Props {
  value: HeroConfig;
  onChange: (value: HeroConfig) => void;
}

export default function HeroEditor({ value, onChange }: Props) {
  const up = (patch: Partial<HeroConfig>) => onChange({ ...value, ...patch });

  return (
    <>
      <TextField label="Small label" value={value.eyebrow} onChange={(eyebrow) => up({ eyebrow })} />
      <div className="grid gap-5 sm:grid-cols-2">
        <TextField label="Headline" value={value.headline} onChange={(headline) => up({ headline })} />
        <TextField
          label="Italic second line"
          value={value.headlineItalic}
          onChange={(headlineItalic) => up({ headlineItalic })}
          hint="Shown in green italics."
        />
      </div>
      <TextField label="Paragraph" rows={3} value={value.body} onChange={(body) => up({ body })} />
      <TextField
        label="Search bar text"
        value={value.searchPlaceholder}
        onChange={(searchPlaceholder) => up({ searchPlaceholder })}
      />

      <div>
        <p className="mb-2 text-xs font-semibold tracking-wide uppercase">Trust points (ticked)</p>
        <StringList
          items={value.trustPoints}
          onChange={(trustPoints) => up({ trustPoints })}
          addLabel="Add point"
        />
      </div>

      <div>
        <p className="text-xs font-semibold tracking-wide uppercase">Photos</p>
        <p className="mt-1 mb-3 text-xs text-subtle">
          With more than one photo, they fade into each other every 5 seconds.
        </p>
        <ListEditor<HeroSlide>
          items={value.slides}
          onChange={(slides) => up({ slides })}
          blank={() => ({ src: "", alt: "" })}
          addLabel="Add photo"
          render={(slide, set) => (
            <>
              <ImageField value={slide.src} onChange={(src) => set({ ...slide, src })} />
              <input
                placeholder="Describe the photo (for screen readers)"
                value={slide.alt}
                onChange={(e) => set({ ...slide, alt: e.target.value })}
                className={inputClass}
              />
            </>
          )}
        />
      </div>

      <TextField
        label="Text over the photo"
        value={value.imageNote}
        onChange={(imageNote) => up({ imageNote })}
        hint="Small white text, top right of the photo. Leave empty to hide it."
      />

      <div className="grid gap-5 sm:grid-cols-2">
        <TextField label="Promise card label" value={value.promiseLabel} onChange={(promiseLabel) => up({ promiseLabel })} />
        <TextField label="Promise button text" value={value.promiseCtaLabel} onChange={(promiseCtaLabel) => up({ promiseCtaLabel })} />
      </div>
      <TextField label="Promise text" rows={2} value={value.promiseText} onChange={(promiseText) => up({ promiseText })} />
      <TextField label="Promise button link" value={value.promiseCtaHref} onChange={(promiseCtaHref) => up({ promiseCtaHref })} />
    </>
  );
}