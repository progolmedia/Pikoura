import Link from "next/link";
import { Loader2 } from "lucide-react";

interface Props {
  saving: boolean;
  dirty: boolean;
  backHref: string;
  onDelete?: () => void;
}

export default function SaveBar({ saving, dirty, backHref, onDelete }: Props) {
  return (
    <div className="sticky bottom-0 z-10 -mx-4 mt-12 flex flex-wrap items-center gap-4 border-t border-ink bg-paper/95 px-4 py-4 backdrop-blur-[14px] md:-mx-8 md:px-8">
      <button
        type="submit"
        disabled={saving || !dirty}
        className="inline-flex items-center gap-2 bg-ink px-6 py-3 text-xs font-semibold tracking-widest text-cream uppercase disabled:opacity-50"
      >
        {saving && <Loader2 className="size-4 animate-spin" />}
        {saving ? "Saving" : "Save changes"}
      </button>
      <Link href={backHref} className="text-xs tracking-widest uppercase underline">
        Back
      </Link>
      {dirty && <span className="text-xs text-subtle">Unsaved changes</span>}
      {onDelete && (
        <button
          type="button"
          onClick={onDelete}
          className="ml-auto text-xs tracking-widest text-accent-rose uppercase underline"
        >
          Delete
        </button>
      )}
    </div>
  );
}