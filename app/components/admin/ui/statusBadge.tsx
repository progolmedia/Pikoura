import type { ContentStatus } from "../../../lib/types";

const STYLES: Record<ContentStatus, string> = {
  published: "bg-sage text-primary border-sage-line",
  draft: "bg-panel text-subtle border-line",
  scheduled: "bg-surface text-accent-blue border-accent-blue",
  archived: "bg-surface text-accent-rose border-accent-rose",
};

export default function StatusBadge({ status }: { status: ContentStatus }) {
  return (
    <span
      className={`inline-block border px-2 py-0.5 text-[10px] font-semibold tracking-widest uppercase ${STYLES[status]}`}
    >
      {status}
    </span>
  );
}