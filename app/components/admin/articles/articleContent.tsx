"use client";

import type { ArticleDoc, ReviewPageData, RoundupPageData } from "../../../lib/types";
import Field from "../ui/field";
import ReviewContentEditor from "./reviewContentEditor";
import RichTextEditor from "./richTextEditor";
import RoundupContentEditor from "./roundupContentEditor";

interface Props {
  draft: ArticleDoc;
  initialBody: string;
  locked: boolean;
  onBody: (html: string) => void;
  patchReview: (fn: (p: ReviewPageData) => ReviewPageData) => void;
  patchRoundup: (fn: (p: RoundupPageData) => RoundupPageData) => void;
}

export default function ArticleContent({
  draft,
  initialBody,
  locked,
  onBody,
  patchReview,
  patchRoundup,
}: Props) {
  if (draft.kind === "review" && draft.reviewPage)
    return <ReviewContentEditor page={draft.reviewPage} patch={patchReview} disabled={locked} />;

  if (draft.kind === "roundup" && draft.roundupPage)
    return <RoundupContentEditor page={draft.roundupPage} patch={patchRoundup} />;

  if (draft.kind === "guide")
    return (
      <Field label="Article body">
        <RichTextEditor value={initialBody} disabled={locked} onChange={onBody} />
      </Field>
    );

  return (
    <p className="border-l-2 border-accent-rose bg-panel px-4 py-3 text-sm">
      This article has no page content saved. Create a new one instead.
    </p>
  );
}