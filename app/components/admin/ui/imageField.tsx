"use client";

import { useRef, useState } from "react";
import { Loader2, Upload, X } from "lucide-react";
import { uploadImage } from "../../../lib/uploadImage";
import { inputClass } from "./field";

interface Props {
  value: string;
  onChange: (url: string) => void;
}

export default function ImageField({ value, onChange }: Props) {
  const input = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function onFile(file: File | undefined) {
    if (!file) return;
    setError("");
    if (!file.type.startsWith("image/")) return setError("Choose an image file.");
    if (file.size > 5 * 1024 * 1024) return setError("The image must be under 5 MB.");
    setBusy(true);
    try {
      onChange(await uploadImage(file));
    } catch {
      setError("Upload failed. Check your connection and try again.");
    } finally {
      setBusy(false);
      if (input.current) input.current.value = "";
    }
  }

  return (
    <div>
      {value && (
        <div className="relative mb-3 w-full max-w-xs border border-line bg-panel">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={value} alt="" className="aspect-[4/3] w-full object-cover" />
          <button
            type="button"
            aria-label="Remove image"
            onClick={() => onChange("")}
            className="absolute top-2 right-2 grid size-7 place-items-center bg-ink text-cream"
          >
            <X className="size-4" />
          </button>
        </div>
      )}

      <div className="flex gap-2">
        <input
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Image address, or upload a file →"
          className={inputClass}
        />
        <button
          type="button"
          onClick={() => input.current?.click()}
          disabled={busy}
          className="inline-flex shrink-0 items-center gap-2 border border-ink px-4 text-[11px] font-semibold tracking-widest uppercase disabled:opacity-60"
        >
          {busy ? <Loader2 className="size-4 animate-spin" /> : <Upload className="size-4" />}
          Upload
        </button>
      </div>

      <input
        ref={input}
        type="file"
        accept="image/*"
        hidden
        onChange={(e) => onFile(e.target.files?.[0])}
      />
      {error && <p className="mt-2 text-xs text-accent-rose">{error}</p>}
    </div>
  );
}