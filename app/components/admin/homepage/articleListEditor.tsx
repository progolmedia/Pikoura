"use client";

import type { ArticleDoc } from "../../../lib/types";
import Field from "../ui/field";
import ListEditor from "../ui/listEditor";
import ArticlePicker from "./articlePicker";

interface Props {
  articles: ArticleDoc[];
  items: string[];
  onChange: (items: string[]) => void;
  firstLabel: string;
  otherLabel: string;
  addLabel: string;
}

export default function ArticleListEditor({
  articles,
  items,
  onChange,
  firstLabel,
  otherLabel,
  addLabel,
}: Props) {
  return (
    <ListEditor<string>
      items={items}
      onChange={onChange}
      blank={() => ""}
      addLabel={addLabel}
      render={(slug, set, i) => (
        <Field label={i === 0 ? firstLabel : `${otherLabel} ${i}`}>
          <ArticlePicker articles={articles} value={slug} onChange={set} />
        </Field>
      )}
    />
  );
}