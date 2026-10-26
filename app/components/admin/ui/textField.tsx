"use client";

import { useId } from "react";
import Field, { inputClass } from "./field";

interface Props {
  label: string;
  value: string;
  onChange: (value: string) => void;
  hint?: string;
  /** Set to make it a multi-line box. */
  rows?: number;
  placeholder?: string;
  narrow?: boolean;
  /** id of a <datalist> for suggestions. */
  list?: string;
}

export default function TextField({
  label,
  value,
  onChange,
  hint,
  rows,
  placeholder,
  narrow,
  list,
}: Props) {
  const id = useId();
  const cls = `${inputClass}${narrow ? " max-w-28" : ""}`;

  return (
    <Field label={label} hint={hint} htmlFor={id}>
      {rows ? (
        <textarea
          id={id}
          rows={rows}
          value={value}
          placeholder={placeholder}
          onChange={(e) => onChange(e.target.value)}
          className={cls}
        />
      ) : (
        <input
          id={id}
          value={value}
          placeholder={placeholder}
          list={list}
          onChange={(e) => onChange(e.target.value)}
          className={cls}
        />
      )}
    </Field>
  );
}