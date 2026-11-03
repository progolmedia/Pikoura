"use client";

import { useRef, useState } from "react";
import { FolderOpen, Loader2, Upload, X } from "lucide-react";
import { uploadImage } from "../../../lib/uploadImage";
import { unwrapNextImageUrl } from "../../../lib/imageUrl";
import MediaPicker from "../media/mediaPicker";
import { inputClass } from "./field";

interface Props {
  value: string;
  onChange: (url: string) => void;
}

export default function ImageField({ value, onChange }: Props) {
  const input = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [picking, setPicking] = useState(false);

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

  const btn =
    "inline-flex shrink-0 items-center gap-2 border border-ink px-4 text-[11px] font-semibold tracking-widest uppercase disabled:opacity-60";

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

      <div className="flex flex-wrap gap-2">
        <input
          value={value}
          onChange={(e) => onChange(unwrapNextImageUrl(e.target.value))}
          placeholder="Image address, or upload / choose a file →"
          className={`${inputClass} min-w-0 flex-1 basis-48`}
        />
        <button type="button" onClick={() => input.current?.click()} disabled={busy} className={btn}>
          {busy ? <Loader2 className="size-4 animate-spin" /> : <Upload className="size-4" />}
          Upload
        </button>
        <button type="button" onClick={() => setPicking(true)} className={btn}>
          <FolderOpen className="size-4" />
          Library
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

      {picking && (
        <MediaPicker
          kind="image"
          onPick={(url) => {
            onChange(url);
            setPicking(false);
          }}
          onClose={() => setPicking(false)}
        />
      )}
    </div>
  );
}