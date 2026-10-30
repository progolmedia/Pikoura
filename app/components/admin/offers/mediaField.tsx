"use client";

import { useRef, useState } from "react";
import { FolderOpen, Loader2, Upload } from "lucide-react";
import { parseVideo } from "../../../lib/offers/media";
import MediaPicker from "../media/mediaPicker";
import { uploadVideo } from "../../../lib/uploadMedia";
import type { OfferMedia } from "../../../lib/types";
import Field, { inputClass } from "../ui/field";
import ImageField from "../ui/imageField";

const OPTIONS = [
  { id: "none", label: "No media" },
  { id: "image", label: "Picture" },
  { id: "video", label: "Video" },
] as const;

interface Props {
  value?: OfferMedia;
  onChange: (value?: OfferMedia) => void;
}

export default function MediaField({ value, onChange }: Props) {
  const input = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [picking, setPicking] = useState(false);
  const type = value?.type ?? "none";

  function pick(next: (typeof OPTIONS)[number]["id"]) {
    setError("");
    if (next === "none") onChange(undefined);
    else if (next !== type) onChange({ type: next, src: "" });
  }

  async function onFile(file: File | undefined) {
    if (!file) return;
    setError("");
    if (!["video/mp4", "video/webm"].includes(file.type)) {
      setError("Choose an MP4 or WebM video.");
      return;
    }
    if (file.size > 25 * 1024 * 1024) {
      setError("The video must be under 25 MB. For longer videos, paste a YouTube or Vimeo link.");
      return;
    }
    setBusy(true);
    try {
      onChange({ type: "video", src: await uploadVideo(file) });
    } catch {
      setError("Upload failed. Check your connection and try again.");
    } finally {
      setBusy(false);
      if (input.current) input.current.value = "";
    }
  }

  const videoLinkBad = type === "video" && !!value?.src.trim() && !parseVideo(value.src);

  return (
    <div className="space-y-4">
      <div role="group" aria-label="Media type" className="inline-flex border border-line">
        {OPTIONS.map((o) => (
          <button
            key={o.id}
            type="button"
            aria-pressed={type === o.id}
            onClick={() => pick(o.id)}
            className={`px-4 py-2.5 text-xs font-semibold tracking-widest uppercase ${
              type === o.id ? "bg-ink text-cream" : "hover:bg-ink/5"
            }`}
          >
            {o.label}
          </button>
        ))}
      </div>

      {value?.type === "image" && (
        <>
          <ImageField value={value.src} onChange={(src) => onChange({ ...value, src })} />
          <Field label="Picture description" hint="For people using screen readers.">
            <input
              value={value.alt ?? ""}
              onChange={(e) => onChange({ ...value, alt: e.target.value })}
              className={inputClass}
            />
          </Field>
        </>
      )}

      {value?.type === "video" && (
        <>
          <div className="flex gap-2">
            <input
              value={value.src}
              onChange={(e) => onChange({ ...value, src: e.target.value })}
              placeholder="YouTube, Vimeo or .mp4 link, or upload a file →"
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
            <button
              type="button"
              onClick={() => setPicking(true)}
              className="inline-flex shrink-0 items-center gap-2 border border-ink px-4 text-[11px] font-semibold tracking-widest uppercase"
            >
              <FolderOpen className="size-4" />
              Library
            </button>
          </div>
          <input
            ref={input}
            type="file"
            accept="video/mp4,video/webm"
            hidden
            onChange={(e) => onFile(e.target.files?.[0])}
          />
          <p className="text-xs text-subtle">
            Paste a YouTube or Vimeo link, a direct video link, or upload an MP4 or WebM up to 25 MB.
            The video starts only when the visitor presses play.
          </p>
          {videoLinkBad && (
            <p className="text-xs text-accent-rose">That doesn&apos;t look like a valid video link.</p>
          )}
        </>
      )}
      {picking && (
        <MediaPicker
          kind="video"
          onPick={(src) => {
            onChange({ type: "video", src });
            setPicking(false);
          }}
          onClose={() => setPicking(false)}
        />
      )}
      {error && <p className="text-xs text-accent-rose">{error}</p>}
    </div>
  );
}