"use client";

import type { TrendingItem } from "../../../lib/types";
import { inputClass } from "../ui/field";
import ListEditor from "../ui/listEditor";

interface Props {
  items: TrendingItem[];
  onChange: (items: TrendingItem[]) => void;
}

export default function TrendingEditor({ items, onChange }: Props) {
  return (
    <ListEditor<TrendingItem>
      items={items}
      onChange={onChange}
      blank={() => ({ text: "", href: "/" })}
      addLabel="Add message"
      render={(item, set) => (
        <>
          <input
            placeholder="Message"
            value={item.text}
            onChange={(e) => set({ ...item, text: e.target.value })}
            className={inputClass}
          />
          <input
            placeholder="Link, e.g. /health/modern-health"
            value={item.href}
            onChange={(e) => set({ ...item, href: e.target.value })}
            className={inputClass}
          />
        </>
      )}
    />
  );
}