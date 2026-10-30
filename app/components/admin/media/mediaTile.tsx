"use client";

import { useState } from "react";
import { Check, Copy, ExternalLink, Trash2, Video } from "lucide-react";
import { formatSize, type MediaItem } from "../../../lib/admin/media";

interface Props {
  item: MediaItem;
  /** When set, the whole tile is a button that picks this file. */
  onSelect?: (item: MediaItem) => void;
  /** When set, shows copy, open and delete buttons. */
  onDelete?: (item: MediaItem) => void;
}

export default function MediaTile({ item, onSelect, onDelete }: Props) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(item.url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // the link can still be opened and copied by hand
    }
  }

  const preview = (
    <span className="relative block aspect-[4/3] w-full overflow-hidden bg-panel">
      {item.kind === "image" ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={item.url} alt="" loading="lazy" className="absolute inset-0 size-full object-cover" />
      ) : (
        <>
          <video
            src={`${item.url}#t=0.1`}
            preload="metadata"
            muted
            playsInline
            className="absolute inset-0 size-full object-cover"
          />
          <span className="absolute bottom-2 left-2 grid size-7 place-items-center rounded-full bg-ink/80 text-cream">
            <Video className="size-3.5" />
          </span>
        </>
      )}
    </span>
  );

  const caption = (
    <span className="block px-3 pt-2.5">
      <span className="block truncate text-xs font-medium" title={item.name}>
        {item.name}
      </span>
      <span className="block text-[11px] text-subtle">{formatSize(item.size)}</span>
    </span>
  );

  if (onSelect) {
    return (
      <li className="border border-line bg-surface">
        <button
          type="button"
          onClick={() => onSelect(item)}
          className="block w-full pb-3 text-left transition hover:bg-ink/5"
        >
          {preview}
          {caption}
        </button>
      </li>
    );
  }

  const btn = "grid size-8 place-items-center hover:bg-ink/5";

  return (
    <li className="border border-line bg-surface">
      {preview}
      {caption}
      <div className="flex items-center justify-end gap-0.5 px-2 pt-1 pb-2">
        <button type="button" aria-label="Copy link" title="Copy link" onClick={copy} className={btn}>
          {copied ? <Check className="size-4 text-primary" /> : <Copy className="size-4" strokeWidth={1.5} />}
        </button>
        <a
          href={item.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Open in a new tab"
          title="Open in a new tab"
          className={btn}
        >
          <ExternalLink className="size-4" strokeWidth={1.5} />
        </a>
        {onDelete && (
          <button
            type="button"
            aria-label={`Delete ${item.name}`}
            title="Delete"
            onClick={() => onDelete(item)}
            className={`${btn} text-accent-rose`}
          >
            <Trash2 className="size-4" strokeWidth={1.5} />
          </button>
        )}
      </div>
    </li>
  );
}