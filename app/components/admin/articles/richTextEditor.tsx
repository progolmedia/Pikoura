"use client";

import { useEffect } from "react";
import { EditorContent, useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import { Color, TextStyle } from "@tiptap/extension-text-style";
import Highlight from "@tiptap/extension-highlight";
import TextAlign from "@tiptap/extension-text-align";
import Image from "@tiptap/extension-image";
import { Table, TableCell, TableHeader, TableRow } from "@tiptap/extension-table";
import EditorToolbar from "./editorToolbar";
import { CtaCard } from "./ctaCard";

interface Props {
  /** Only the first value is used. After that the editor owns the content. */
  value: string;
  onChange: (html: string) => void;
  disabled?: boolean;
}

export default function RichTextEditor({ value, onChange, disabled }: Props) {
  const editor = useEditor({
    immediatelyRender: false,
    shouldRerenderOnTransaction: true,
    editable: !disabled,
    extensions: [
      StarterKit.configure({
        heading: { levels: [2, 3, 4] },
        link: {
          openOnClick: false,
          autolink: true,
          HTMLAttributes: { target: "_blank", rel: "noopener noreferrer" },
        },
      }),
      TextStyle,
      Color,
      Highlight.configure({ multicolor: true }),
      TextAlign.configure({ types: ["heading", "paragraph"] }),
      Image,
      Table,
      TableRow,
      TableHeader,
      TableCell,
      CtaCard
    ],
    content: value,
    editorProps: {
      attributes: { class: "rich-text min-h-[360px] px-4 py-4 outline-none" },
    },
    onUpdate: ({ editor }) => onChange(editor.isEmpty ? "" : editor.getHTML()),
  });

  useEffect(() => {
    editor?.setEditable(!disabled);
  }, [editor, disabled]);

  if (!editor) return <div className="min-h-[360px] border border-line bg-surface" />;

  const words = editor.getText().trim().split(/\s+/).filter(Boolean).length;

  return (
    <div className="border border-line bg-surface">
      {!disabled && <EditorToolbar editor={editor} />}
      <EditorContent editor={editor} />
      <p className="border-t border-line px-4 py-2 text-xs text-subtle">{words} words</p>
    </div>
  );
}