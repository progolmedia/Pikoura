"use client";

import { useEffect } from "react";
import { X } from "lucide-react";

interface Props {
  title: string;
  onClose: () => void;
  wide?: boolean;
  children: React.ReactNode;
}

export default function Modal({ title, onClose, wide, children }: Props) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-[85] overflow-y-auto bg-ink/50">
      <div
        className="flex min-h-full items-center justify-center p-4"
        onMouseDown={(e) => {
          if (e.target === e.currentTarget) onClose();
        }}
      >
        <div
          role="dialog"
          aria-modal="true"
          aria-label={title}
          className={`relative w-full bg-surface p-6 shadow-xl ${wide ? "max-w-4xl" : "max-w-md"}`}
        >
          <button
            type="button"
            aria-label="Close"
            onClick={onClose}
            className="absolute top-3 right-3 grid size-8 place-items-center hover:bg-ink/5"
          >
            <X className="size-4" />
          </button>
          <h2 className="pr-8 font-serif text-2xl">{title}</h2>
          <div className="mt-5">{children}</div>
        </div>
      </div>
    </div>
  );
}