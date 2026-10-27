"use client";

import type { FooterColumn, FooterContent } from "../../../lib/types";
import { inputClass } from "../ui/field";
import ListEditor from "../ui/listEditor";
import TextField from "../ui/textField";
import LinkListEditor from "./linkListEditor";

interface Props {
  columns: FooterColumn[];
  onColumns: (columns: FooterColumn[]) => void;
  content: FooterContent;
  onContent: (content: FooterContent) => void;
}

export default function FooterEditor({ columns, onColumns, content, onContent }: Props) {
  const up = (patch: Partial<FooterContent>) => onContent({ ...content, ...patch });

  return (
    <>
      <TextField label="Tagline" rows={2} value={content.tagline} onChange={(tagline) => up({ tagline })} />
      <TextField label="Copyright line" value={content.copyright} onChange={(copyright) => up({ copyright })} />
      <TextField
        label="Small print"
        rows={3}
        value={content.disclaimer}
        onChange={(disclaimer) => up({ disclaimer })}
        hint="The disclaimer line at the very bottom."
      />
      <TextField label="Region label" narrow value={content.region} onChange={(region) => up({ region })} hint="Bottom right, for example “US · EN”." />

      <div>
        <p className="mb-2 text-xs font-semibold tracking-wide uppercase">Link columns</p>
        <ListEditor<FooterColumn>
          items={columns}
          onChange={onColumns}
          blank={() => ({ title: "", links: [] })}
          addLabel="Add column"
          render={(col, set) => (
            <>
              <input
                placeholder="Column title"
                value={col.title}
                onChange={(e) => set({ ...col, title: e.target.value })}
                className={inputClass}
              />
              <LinkListEditor
                items={col.links}
                onChange={(links) => set({ ...col, links })}
                addLabel="Add link"
              />
            </>
          )}
        />
      </div>
    </>
  );
}