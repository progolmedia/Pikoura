"use client";

import { useEffect, useRef, useState } from "react";
import { EditorContent, useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import TiptapLink from "@tiptap/extension-link";
import TiptapImage from "@tiptap/extension-image";
import Placeholder from "@tiptap/extension-placeholder";
import { TextStyle } from "@tiptap/extension-text-style";
import { Color } from "@tiptap/extension-color";
import Underline from "@tiptap/extension-underline";
import { Bold, ImagePlus, Italic, Link2, List, Underline as UnderlineIcon } from "lucide-react";
import { collection, onSnapshot, query, where } from "firebase/firestore";
import { uploadImage } from "../lib/uploadImage";
import { db } from "../lib/firebase";

const CATEGORIES = [
  ["health", "Health"],
  ["gadgets", "Gadgets"],
  ["beauty", "Beauty"],
  ["meal-delivery", "Meal delivery"],
  ["home-kitchen", "Home & Kitchen"],
  ["dental", "Dental"],
] as const;

export type PostDraft = {
  title: string;
  category: string;
  topic: string;
  excerpt: string;
  image: string;
  body: string;
  editorsPick: boolean;
  featured: boolean;
};

export default function PostEditor({
  initial,
  onSave,
}: {
  initial?: Partial<PostDraft>;
  onSave: (draft: PostDraft) => Promise<void>;
}) {
  const [title, setTitle] = useState(initial?.title ?? "");
  const [category, setCategory] = useState(initial?.category ?? "health");
  const [topic, setTopic] = useState(initial?.topic ?? "");
  const [topics, setTopics] = useState<{ slug: string; title: string }[]>([]);
  const [excerpt, setExcerpt] = useState(initial?.excerpt ?? "");
  const [image, setImage] = useState(initial?.image ?? "");
  const [editorsPick, setEditorsPick] = useState(initial?.editorsPick ?? false);
  const [featured, setFeatured] = useState(initial?.featured ?? false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [linkOpen, setLinkOpen] = useState(false);
  const [linkUrl, setLinkUrl] = useState("");
  const coverRef = useRef<HTMLInputElement>(null);
  const inlineRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    return onSnapshot(query(collection(db, "topics"), where("category", "==", category)), (snap) => {
      setTopics(snap.docs.map((doc) => ({ slug: doc.data().slug, title: doc.data().title })));
    });
  }, [category]);

  const editor = useEditor({
    immediatelyRender: false,
    extensions: [
      StarterKit,
      Underline,
      TextStyle,
      Color,
      TiptapLink.configure({ openOnClick: false, autolink: true }),
      TiptapImage,
      Placeholder.configure({ placeholder: "Start the story…" }),
    ],
    content: initial?.body || "",
    editorProps: {
      attributes: { class: "min-h-[480px] py-6 text-[17px] leading-8 outline-none" },
    },
  });

  async function onCover(file?: File) {
    if (!file) return;
    setError("");
    try {
      setImage(await uploadImage(file));
    } catch {
      setError("The photo could not be stored. Turn on Firebase Storage, then try again.");
    }
  }

  async function onInline(file?: File) {
    if (!file || !editor) return;
    setError("");
    try {
      const src = await uploadImage(file);
      editor.chain().focus().setImage({ src }).run();
    } catch {
      setError("The photo could not be stored. Turn on Firebase Storage, then try again.");
    }
  }

  function applyLink() {
    if (!editor) return;
    if (!linkUrl.trim()) editor.chain().focus().unsetLink().run();
    else editor.chain().focus().extendMarkRange("link").setLink({ href: linkUrl.trim() }).run();
    setLinkOpen(false);
    setLinkUrl("");
  }

  async function save() {
    if (!editor || !title.trim()) return;
    setSaving(true);
    await onSave({
      title: title.trim(),
      category,
      topic,
      excerpt: excerpt.trim(),
      image,
      body: editor.getHTML(),
      editorsPick,
      featured,
    });
    setSaving(false);
  }

  const tool = "grid size-8 place-items-center rounded-md text-ink hover:bg-ink/5";

  return (
    <div className="mx-auto grid max-w-[760px] gap-8 px-6 py-10">
      <input
        value={title}
        onChange={(event) => setTitle(event.target.value)}
        placeholder="Title"
        className="w-full bg-transparent font-serif text-5xl leading-none outline-none placeholder:text-ink/25"
      />

      <div className="flex flex-wrap gap-2">
        {CATEGORIES.map(([value, label]) => (
          <button
            key={value}
            type="button"
            onClick={() => setCategory(value)}
            className={`rounded-full px-3 py-1.5 text-xs ${category === value ? "bg-ink text-paper" : "bg-ink/5 text-body"}`}
          >
            {label}
          </button>
        ))}
      </div>

      <select value={topic} onChange={(event) => setTopic(event.target.value)} className="bg-transparent py-2 text-sm outline-none">
        <option value="">No topic</option>
        {topics.map((item) => (
          <option key={item.slug} value={item.slug}>{item.title}</option>
        ))}
      </select>

      <textarea
        value={excerpt}
        onChange={(event) => setExcerpt(event.target.value)}
        rows={2}
        placeholder="The sentence that appears on the card"
        className="w-full resize-none bg-transparent text-lg text-body outline-none placeholder:text-ink/30"
      />

      <button type="button" onClick={() => coverRef.current?.click()} className="overflow-hidden rounded-xl bg-ink/5 text-left">
        {image ? (
          <img src={image} alt="" className="aspect-[16/7] w-full object-cover" />
        ) : (
          <span className="grid aspect-[16/7] place-items-center text-sm text-subtle">Add the cover photo</span>
        )}
      </button>
      <input ref={coverRef} type="file" accept="image/*" hidden onChange={(event) => onCover(event.target.files?.[0])} />

      <div className="sticky top-0 z-10 -mx-6 border-y border-line bg-[#f7f6f3]/90 px-6 backdrop-blur">
        <div className="flex items-center gap-1 py-2">
          <button type="button" aria-label="Bold" className={tool} onClick={() => editor?.chain().focus().toggleBold().run()}><Bold className="size-4" /></button>
          <button type="button" aria-label="Italic" className={tool} onClick={() => editor?.chain().focus().toggleItalic().run()}><Italic className="size-4" /></button>
          <button type="button" aria-label="Underline" className={tool} onClick={() => editor?.chain().focus().toggleUnderline().run()}><UnderlineIcon className="size-4" /></button>
          <button type="button" className="px-2 text-xs font-semibold" onClick={() => editor?.chain().focus().toggleHeading({ level: 2 }).run()}>H2</button>
          <button type="button" aria-label="List" className={tool} onClick={() => editor?.chain().focus().toggleBulletList().run()}><List className="size-4" /></button>
          <button type="button" aria-label="Link" className={tool} onClick={() => setLinkOpen((open) => !open)}><Link2 className="size-4" /></button>
          <label className="grid size-8 cursor-pointer place-items-center" aria-label="Text color">
            <span className="font-serif text-sm">A</span>
            <input type="color" className="absolute size-0 opacity-0" onChange={(event) => editor?.chain().focus().setColor(event.target.value).run()} />
          </label>
          <button type="button" aria-label="Insert image" className={tool} onClick={() => inlineRef.current?.click()}><ImagePlus className="size-4" /></button>
          <input ref={inlineRef} type="file" accept="image/*" hidden onChange={(event) => onInline(event.target.files?.[0])} />
        </div>
        {linkOpen && (
          <div className="flex gap-2 pb-3">
            <input value={linkUrl} onChange={(event) => setLinkUrl(event.target.value)} placeholder="https://" className="flex-1 bg-transparent text-sm outline-none" />
            <button type="button" onClick={applyLink} className="text-xs font-bold tracking-wide uppercase">Apply</button>
          </div>
        )}
      </div>

      <EditorContent editor={editor} />

      <div className="flex flex-wrap items-center gap-6 border-t border-line pt-6 text-sm">
        <label className="flex items-center gap-2">
          <input type="checkbox" checked={editorsPick} onChange={(event) => setEditorsPick(event.target.checked)} />
          Editor's pick
        </label>
        <label className="flex items-center gap-2">
          <input type="checkbox" checked={featured} onChange={(event) => setFeatured(event.target.checked)} />
          Large card
        </label>
        <button type="button" onClick={save} disabled={saving} className="ml-auto bg-ink px-5 py-2.5 text-xs font-bold tracking-wide text-paper uppercase">
          {saving ? "Saving" : "Save"}
        </button>
      </div>
      {error && <p className="text-sm text-rating">{error}</p>}
    </div>
  );
}