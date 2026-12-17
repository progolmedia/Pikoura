import { internalLinks } from "../links";

/** Paths that are files (pictures, PDFs) rather than pages, which we don't need to check. */
const isFile = (path: string) => /\.[a-z0-9]{2,5}$/i.test(path);

/** Looks like one of our page addresses, e.g. "/health" or "/health/semaglutide-review". */
const isPagePath = (v: string) => /^\/[a-z0-9]/i.test(v) && !v.startsWith("//") && !/\s/.test(v);

/**
 * Every link to a Pikoura page inside some saved content: links written in article text
 * and link fields such as "Promise button link" or "Read full review".
 */
export function collectInternalLinks(value: unknown, found = new Set<string>()): Set<string> {
  if (typeof value === "string") {
    if (value.includes("<a")) internalLinks(value).forEach((p) => found.add(p));
    else if (isPagePath(value)) found.add(value.split(/[?#]/)[0].replace(/\/+$/, "") || "/");
  } else if (Array.isArray(value)) {
    value.forEach((v) => collectInternalLinks(v, found));
  } else if (value && typeof value === "object") {
    Object.values(value).forEach((v) => collectInternalLinks(v, found));
  }
  return found;
}

/**
 * The links in some content that lead to a missing page. Each one is opened in the background;
 * a link that can't be checked (no connection) is not reported, so a slow network never raises a false alarm.
 */
export async function findBrokenLinks(value: unknown): Promise<string[]> {
  const paths = [...collectInternalLinks(value)].filter((p) => !isFile(p) && !p.startsWith("/admin"));
  const results = await Promise.all(
    paths.map(async (path) => {
      try {
        const res = await fetch(path, { method: "HEAD", cache: "no-store", redirect: "follow" });
        return res.status === 404 ? path : null;
      } catch {
        return null;
      }
    }),
  );
  return results.filter((p): p is string => p !== null).sort();
}
