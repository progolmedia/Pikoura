"use client";

import { useRef, useState } from "react";
import type { Editor } from "@tiptap/react";
import {
  AlignCenter,
  AlignLeft,
  AlignRight,
  Bold,
  Heading2,
  Heading3,
  Heading4,
  Highlighter,
  ImagePlus,
  Italic,
  Link2,
  List,
  ListOrdered,
  Loader2,
  Minus,
  Palette,
  Pilcrow,
  Quote,
  Redo2,
  RemoveFormatting,
  Strikethrough,
  Table,
  Underline,
  Undo2,
  Unlink,
  MousePointerClick
} from "lucide-react";
import { uploadImage } from "../../../lib/uploadImage";
import CtaDialog from "./ctaDialog";
import type { CtaAttrs } from "./ctaCard";

interface BtnProps {
  label: string;
  onClick: () => void;
  active?: boolean;
  disabled?: boolean;
  children: React.ReactNode;
}

function Btn({ label, onClick, active, disabled, children }: BtnProps) {
  return (
    <button
      type="button"
      title={label}
      aria-label={label}
      aria-pressed={active}
      disabled={disabled}
      onMouseDown={(e) => e.preventDefault()}
      onClick={onClick}
      className={`grid size-8 place-items-center border disabled:opacity-30 ${
        active ? "border-ink bg-ink text-cream" : "border-transparent hover:bg-ink/5"
      }`}
    >
      {children}
    </button>
  );
}

const Sep = () => <span className="mx-1 h-5 w-px bg-line" aria-hidden />;

function TableAction({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <button
      type="button"
      onMouseDown={(e) => e.preventDefault()}
      onClick={onClick}
      className="border border-line px-2 py-1 text-[11px] hover:bg-ink/5"
    >
      {label}
    </button>
  );
}

export default function EditorToolbar({ editor }: { editor: Editor }) {
  const fileInput = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const chain = () => editor.chain().focus();
  const [ctaOpen, setCtaOpen] = useState(false);
  const [ctaEditing, setCtaEditing] = useState(false);
  const [ctaInitial, setCtaInitial] = useState<Partial<CtaAttrs> | undefined>();

  function setLink() {
    const previous = editor.getAttributes("link").href as string | undefined;
    const url = window.prompt("Link address (leave empty to remove the link)", previous ?? "https://");
    if (url === null) return;
    const value = url.trim();
    if (value === "") {
      chain().extendMarkRange("link").unsetLink().run();
      return;
    }
    const href = /^(https?:\/\/|mailto:|\/|#)/i.test(value) ? value : `https://${value}`;
    chain().extendMarkRange("link").setLink({ href }).run();
  }

  async function onImage(file: File | undefined) {
    if (!file) return;
    if (!file.type.startsWith("image/") || file.size > 5 * 1024 * 1024) {
      window.alert("Choose an image under 5 MB.");
      return;
    }
    setUploading(true);
    try {
      const src = await uploadImage(file);
      const alt = window.prompt("Describe the image for people using screen readers (optional)") ?? "";
      chain().setImage({ src, alt }).run();
    } catch {
      window.alert("Upload failed. Check your connection and try again.");
    } finally {
      setUploading(false);
      if (fileInput.current) fileInput.current.value = "";
    }
  }

  const textColor = (editor.getAttributes("textStyle").color as string | undefined) ?? "#151a19";
  const markColor = (editor.getAttributes("highlight").color as string | undefined) ?? "#fff3a3";

  function openCta() {
    const editing = editor.isActive("ctaCard");
    setCtaEditing(editing);
    setCtaInitial(editing ? (editor.getAttributes("ctaCard") as CtaAttrs) : undefined);
    setCtaOpen(true);
  }

  function saveCta(attrs: CtaAttrs) {
    if (ctaEditing) {
      chain().updateAttributes("ctaCard", attrs).run();
    } else {
      chain().insertContent([{ type: "ctaCard", attrs }, { type: "paragraph" }]).run();
    }
    setCtaOpen(false);
  }

  return (
    <div className="sticky top-16 z-10 border-b border-line bg-surface">
      <div className="flex flex-wrap items-center gap-0.5 p-2">
        <Btn label="Undo" onClick={() => chain().undo().run()} disabled={!editor.can().undo()}>
          <Undo2 className="size-4" />
        </Btn>
        <Btn label="Redo" onClick={() => chain().redo().run()} disabled={!editor.can().redo()}>
          <Redo2 className="size-4" />
        </Btn>
        <Sep />
        <Btn label="Paragraph" onClick={() => chain().setParagraph().run()} active={editor.isActive("paragraph")}>
          <Pilcrow className="size-4" />
        </Btn>
        <Btn label="Heading" onClick={() => chain().toggleHeading({ level: 2 }).run()} active={editor.isActive("heading", { level: 2 })}>
          <Heading2 className="size-4" />
        </Btn>
        <Btn label="Subheading" onClick={() => chain().toggleHeading({ level: 3 }).run()} active={editor.isActive("heading", { level: 3 })}>
          <Heading3 className="size-4" />
        </Btn>
        <Btn
          label="Small heading" onClick={() => chain().toggleHeading({ level: 4 }).run()} active={editor.isActive("heading", { level: 4 })}>
          <Heading4 className="size-4" />
        </Btn>
        <Sep />
        <Btn label="Bold" onClick={() => chain().toggleBold().run()} active={editor.isActive("bold")}>
          <Bold className="size-4" />
        </Btn>
        <Btn label="Italic" onClick={() => chain().toggleItalic().run()} active={editor.isActive("italic")}>
          <Italic className="size-4" />
        </Btn>
        <Btn label="Underline" onClick={() => chain().toggleUnderline().run()} active={editor.isActive("underline")}>
          <Underline className="size-4" />
        </Btn>
        <Btn label="Strikethrough" onClick={() => chain().toggleStrike().run()} active={editor.isActive("strike")}>
          <Strikethrough className="size-4" />
        </Btn>
        <label title="Text color" className="relative grid size-8 cursor-pointer place-items-center hover:bg-ink/5">
          <Palette className="size-4" style={{ color: textColor }} />
          <input
            type="color"
            value={textColor}
            onChange={(e) => chain().setColor(e.target.value).run()}
            className="absolute inset-0 cursor-pointer opacity-0"
            aria-label="Text color"
          />
        </label>
        <label title="Highlight color" className="relative grid size-8 cursor-pointer place-items-center hover:bg-ink/5">
          <Highlighter className="size-4" />
          <span className="absolute right-1 bottom-1 left-1 h-0.5" style={{ background: markColor }} />
          <input
            type="color"
            value={markColor}
            onChange={(e) => chain().setHighlight({ color: e.target.value }).run()}
            className="absolute inset-0 cursor-pointer opacity-0"
            aria-label="Highlight color"
          />
        </label>
        <Btn
          label="Clear formatting"
          onClick={() => chain().unsetAllMarks().clearNodes().unsetColor().unsetHighlight().run()}
        >
          <RemoveFormatting className="size-4" />
        </Btn>
        <Sep />
        <Btn label="Align left" onClick={() => chain().setTextAlign("left").run()} active={editor.isActive({ textAlign: "left" })}>
          <AlignLeft className="size-4" />
        </Btn>
        <Btn label="Align center" onClick={() => chain().setTextAlign("center").run()} active={editor.isActive({ textAlign: "center" })}>
          <AlignCenter className="size-4" />
        </Btn>
        <Btn label="Align right" onClick={() => chain().setTextAlign("right").run()} active={editor.isActive({ textAlign: "right" })}>
          <AlignRight className="size-4" />
        </Btn>
        <Sep />
        <Btn label="Bulleted list" onClick={() => chain().toggleBulletList().run()} active={editor.isActive("bulletList")}>
          <List className="size-4" />
        </Btn>
        <Btn label="Numbered list" onClick={() => chain().toggleOrderedList().run()} active={editor.isActive("orderedList")}>
          <ListOrdered className="size-4" />
        </Btn>
        <Btn label="Quote" onClick={() => chain().toggleBlockquote().run()} active={editor.isActive("blockquote")}>
          <Quote className="size-4" />
        </Btn>
        <Btn label="Divider" onClick={() => chain().setHorizontalRule().run()}>
          <Minus className="size-4" />
        </Btn>
        <Sep />
        <Btn label="Add link" onClick={setLink} active={editor.isActive("link")}>
          <Link2 className="size-4" />
        </Btn>
        <Btn label="Remove link" onClick={() => chain().extendMarkRange("link").unsetLink().run()} disabled={!editor.isActive("link")}>
          <Unlink className="size-4" />
        </Btn>
        <Btn label="Insert image" onClick={() => fileInput.current?.click()} disabled={uploading}>
          {uploading ? <Loader2 className="size-4 animate-spin" /> : <ImagePlus className="size-4" />}
        </Btn>
        <Btn
          label="Insert table"
          onClick={() => chain().insertTable({ rows: 3, cols: 3, withHeaderRow: true }).run()}
        >
          <Table className="size-4" />
        </Btn>
        <Btn
          label={editor.isActive("ctaCard") ? "Edit call-to-action card" : "Insert call-to-action card"}
          onClick={openCta}
          active={editor.isActive("ctaCard")}
        >
          <MousePointerClick className="size-4" />
        </Btn>
      </div>

      {editor.isActive("table") && (
        <div className="flex flex-wrap items-center gap-1.5 border-t border-line bg-panel p-2">
          <span className="mr-1 text-[10px] tracking-widest text-subtle uppercase">Table</span>
          <TableAction label="Add row below" onClick={() => chain().addRowAfter().run()} />
          <TableAction label="Delete row" onClick={() => chain().deleteRow().run()} />
          <TableAction label="Add column right" onClick={() => chain().addColumnAfter().run()} />
          <TableAction label="Delete column" onClick={() => chain().deleteColumn().run()} />
          <TableAction label="Header row on/off" onClick={() => chain().toggleHeaderRow().run()} />
          <TableAction label="Merge cells" onClick={() => chain().mergeCells().run()} />
          <TableAction label="Split cell" onClick={() => chain().splitCell().run()} />
          <TableAction label="Delete table" onClick={() => chain().deleteTable().run()} />
        </div>
      )}

      <input
        ref={fileInput}
        type="file"
        accept="image/*"
        hidden
        onChange={(e) => onImage(e.target.files?.[0])}
      />
      {ctaOpen && (
        <CtaDialog
          initial={ctaInitial}
          editing={ctaEditing}
          onSave={saveCta}
          onClose={() => setCtaOpen(false)}
        />
      )}
    </div>
  );
}