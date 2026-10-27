"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { inputClass } from "../ui/field";

export default function LinkBox({ link }: { link: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(link);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // the field is selectable, so it can still be copied by hand
    }
  }

  return (
    <div className="flex gap-2">
      <input
        readOnly
        value={link}
        aria-label="Password setup link"
        onFocus={(e) => e.currentTarget.select()}
        className={inputClass}
      />
      <button
        type="button"
        onClick={copy}
        className="inline-flex shrink-0 items-center gap-2 border border-ink px-4 text-[11px] font-semibold tracking-widest uppercase"
      >
        {copied ? <Check className="size-4" /> : <Copy className="size-4" />}
        {copied ? "Copied" : "Copy"}
      </button>
    </div>
  );
}