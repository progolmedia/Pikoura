"use client";

import { useState } from "react";
import { createPortal } from "react-dom";
import Field, { inputClass } from "../ui/field";
import ImageField from "../ui/imageField";
import Modal from "../ui/modal";
import TextField from "../ui/textField";
import type { CtaAttrs } from "./ctaCard";

interface Props {
  initial?: Partial<CtaAttrs>;
  editing: boolean;
  onSave: (attrs: CtaAttrs) => void;
  onClose: () => void;
}

function normalizeLink(url: string) {
  const v = url.trim();
  return /^(https?:\/\/|\/|mailto:)/i.test(v) ? v : `https://${v}`;
}

export default function CtaDialog({ initial, editing, onSave, onClose }: Props) {
  const [src, setSrc] = useState(initial?.src ?? "");
  const [title, setTitle] = useState(initial?.title ?? "");
  const [text, setText] = useState(initial?.text ?? "");
  const [label, setLabel] = useState(initial?.label ?? "Check the price");
  const [href, setHref] = useState(initial?.href ?? "");
  const [error, setError] = useState("");

  function save() {
    if (!title.trim()) return setError("Add a headline.");
    if (!label.trim()) return setError("Add the button text.");
    if (!href.trim()) return setError("Add the link the button should open.");

    onSave({
      src: src.trim(),
      alt: title.trim(),
      title: title.trim(),
      text: text.trim(),
      label: label.trim(),
      href: normalizeLink(href),
    });
  }

  // Rendered outside the article form on purpose, so pressing Enter here can't save the article.
  return createPortal(
    <Modal title={editing ? "Edit call-to-action card" : "Add a call-to-action card"} onClose={onClose}>
      <div className="space-y-4">
        {error && (
          <p role="alert" className="border-l-2 border-accent-rose bg-panel px-3 py-2 text-sm">
            {error}
          </p>
        )}

        <Field label="Picture (optional)">
          <ImageField value={src} onChange={setSrc} />
        </Field>
        <TextField label="Headline" value={title} onChange={setTitle} placeholder="Our top pick for dead zones" />
        <TextField
          label="Short text (optional)"
          rows={2}
          value={text}
          onChange={setText}
          hint="One sentence works best."
        />
        <div className="grid gap-4 sm:grid-cols-2">
          <TextField label="Button text" value={label} onChange={setLabel} />
          <Field label="Button link" htmlFor="cta-link">
            <input
              id="cta-link"
              value={href}
              onChange={(e) => setHref(e.target.value)}
              placeholder="https://…"
              className={inputClass}
            />
          </Field>
        </div>

        <div className="flex justify-end gap-3 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2.5 text-xs font-semibold tracking-widest uppercase"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={save}
            className="bg-ink px-5 py-2.5 text-xs font-semibold tracking-widest text-cream uppercase"
          >
            {editing ? "Update card" : "Insert card"}
          </button>
        </div>
      </div>
    </Modal>,
    document.body,
  );
}