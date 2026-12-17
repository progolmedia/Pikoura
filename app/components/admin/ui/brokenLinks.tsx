"use client";

import { useCallback, useState } from "react";
import { findBrokenLinks } from "../../../lib/admin/linkCheck";

/** Checks the links in some saved content and remembers which ones lead nowhere. */
export function useBrokenLinks() {
  const [broken, setBroken] = useState<string[]>([]);
  const check = useCallback((value: unknown) => {
    findBrokenLinks(value).then(setBroken).catch(() => setBroken([]));
  }, []);
  return { broken, check };
}

/** A warning listing links to Pikoura pages that don't exist. Google counts broken links against the site. */
export default function BrokenLinks({ links }: { links: string[] }) {
  if (links.length === 0) return null;
  return (
    <div role="status" className="mt-6 border-l-2 border-accent-rose bg-panel px-4 py-3 text-sm">
      <p className="font-semibold">
        {links.length === 1 ? "1 link goes" : `${links.length} links go`} to a page that doesn&rsquo;t exist
      </p>
      <p className="mt-1 text-xs text-subtle">
        Broken links can stop Google AdSense approving the site. Fix or remove these, then save again.
      </p>
      <ul className="mt-2 space-y-1 font-mono text-xs">
        {links.map((path) => (
          <li key={path}>{path}</li>
        ))}
      </ul>
    </div>
  );
}
