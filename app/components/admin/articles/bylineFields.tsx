"use client";

import { useEffect, useState } from "react";
import { listAuthors } from "../../../lib/admin/authors";
import { initialsOf } from "../../../lib/admin/pageTidy";
import type { AuthorDoc, PageAuthor, PageReviewer } from "../../../lib/types";
import Field, { inputClass } from "../ui/field";
import TextField from "../ui/textField";

interface Props {
  author: PageAuthor;
  reviewer: PageReviewer;
  onAuthor: (author: PageAuthor) => void;
  onReviewer: (reviewer: PageReviewer) => void;
}

export default function BylineFields({ author, reviewer, onAuthor, onReviewer }: Props) {
  const [people, setPeople] = useState<AuthorDoc[]>([]);

  useEffect(() => {
    listAuthors().then(setPeople).catch(() => {});
  }, []);

  const reviewers = people.filter((p) => p.isReviewer);

  function pickAuthor(slug: string) {
    const p = people.find((x) => x.slug === slug);
    if (!p) {
      onAuthor({ initials: author.initials, name: author.name, role: author.role });
      return;
    }
    onAuthor({
      initials: initialsOf(p.name),
      name: p.name,
      role: p.role,
      photo: p.photo,
      slug: p.slug,
    });
  }

  function pickReviewer(slug: string) {
    const p = people.find((x) => x.slug === slug);
    if (!p) {
      onReviewer({ initials: reviewer.initials, label: reviewer.label, team: reviewer.team });
      return;
    }
    onReviewer({
      label: reviewer.label,
      team: p.credentials ? `${p.name}, ${p.credentials}` : p.name,
      initials: initialsOf(p.name),
      photo: p.photo,
      slug: p.slug,
    });
  }

  return (
    <div className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field
          label="Saved author"
          htmlFor="saved-author"
          hint="Fills in the name, role and photo. Manage people under Authors."
        >
          <select
            id="saved-author"
            value={author.slug ?? ""}
            onChange={(e) => pickAuthor(e.target.value)}
            className={inputClass}
          >
            <option value="">Type it by hand</option>
            {people.map((p) => (
              <option key={p.slug} value={p.slug}>
                {p.name}
              </option>
            ))}
          </select>
        </Field>
        <Field
          label="Saved reviewer"
          htmlFor="saved-reviewer"
          hint="Only people marked as reviewers appear here."
        >
          <select
            id="saved-reviewer"
            value={reviewer.slug ?? ""}
            onChange={(e) => pickReviewer(e.target.value)}
            className={inputClass}
          >
            <option value="">Use the team name below</option>
            {reviewers.map((p) => (
              <option key={p.slug} value={p.slug}>
                {p.name}
              </option>
            ))}
          </select>
        </Field>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <TextField
          label="Written by"
          value={author.name}
          onChange={(name) => onAuthor({ initials: author.initials, name, role: author.role })}
          hint="The round badge is made from this name, or shows the saved photo."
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
          placeholder="Medically reviewed by"
        />
        <TextField
          label="Reviewed by"
          value={reviewer.team}
          onChange={(team) =>
            onReviewer({ initials: reviewer.initials, label: reviewer.label, team })
          }
          placeholder="Clinical review team"
        />
      </div>
    </div>
  );
}