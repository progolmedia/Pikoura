"use client";

import { inputClass } from "../ui/field";
import ListEditor from "../ui/listEditor";

interface Props {
  items: string[];
  onChange: (items: string[]) => void;
  addLabel: string;
  placeholder?: string;
  multiline?: boolean;
}

export default function StringList({ items, onChange, addLabel, placeholder, multiline }: Props) {
  return (
    <ListEditor<string>
      items={items}
      onChange={onChange}
      blank={() => ""}
      addLabel={addLabel}
      render={(text, set) =>
        multiline ? (
          <textarea
            rows={3}
            value={text}
            placeholder={placeholder}
            onChange={(e) => set(e.target.value)}
            className={inputClass}
          />
        ) : (
          <input
            value={text}
            placeholder={placeholder}
            onChange={(e) => set(e.target.value)}
            className={inputClass}
          />
        )
      }
    />
  );
}