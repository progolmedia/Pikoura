"use client";

import { createContext, useCallback, useContext, useState } from "react";

type Kind = "success" | "error";
interface Item {
  id: number;
  message: string;
  kind: Kind;
}

const ToastContext = createContext<(message: string, kind?: Kind) => void>(() => {});

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<Item[]>([]);

  const push = useCallback((message: string, kind: Kind = "success") => {
    const id = Date.now() + Math.random();
    setItems((prev) => [...prev, { id, message, kind }]);
    window.setTimeout(() => setItems((prev) => prev.filter((t) => t.id !== id)), 4000);
  }, []);

  return (
    <ToastContext.Provider value={push}>
      {children}
      <div aria-live="polite" className="fixed right-4 bottom-24 z-[90] space-y-2">
        {items.map((t) => (
          <p
            key={t.id}
            className={`max-w-xs border-l-2 bg-surface px-4 py-3 text-sm shadow-lg ${
              t.kind === "success" ? "border-primary" : "border-accent-rose"
            }`}
          >
            {t.message}
          </p>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export const useToast = () => useContext(ToastContext);