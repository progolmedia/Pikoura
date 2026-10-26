"use client";

import type { ReviewPageData } from "../../../lib/types";
import TextField from "../ui/textField";

type Author = ReviewPageData["author"];
type Reviewer = ReviewPageData["reviewer"];

interface Props {
  author: Author;
  reviewer: Reviewer;
  onAuthor: (author: Author) => void;
  onReviewer: (reviewer: Reviewer) => void;
}

export default function BylineFields({ author, reviewer, onAuthor, onReviewer }: Props) {
  return (
    <div className="grid gap-5 sm:grid-cols-2">
      <TextField
        label="Written by"
        value={author.name}
        onChange={(name) => onAuthor({ ...author, name })}
        hint="The round initials badge is made from this name."
      />
      <TextField
        label="Writer's role"
        value={author.role}
        onChange={(role) => onAuthor({ ...author, role })}
        placeholder="Senior Health Editor"
      />
      <TextField
        label="Review line"
        value={reviewer.label}
        onChange={(label) => onReviewer({ ...reviewer, label })}
        placeholder="Expert reviewed"
      />
      <TextField
        label="Reviewed by"
        value={reviewer.team}
        onChange={(team) => onReviewer({ ...reviewer, team })}
        placeholder="Clinical review team"
      />
    </div>
  );
}