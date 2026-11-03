/** If a "_next/image?url=…" link was pasted, returns the original picture address inside it. */
export function unwrapNextImageUrl(src: string): string {
  if (!src.includes("/_next/image")) return src;
  try {
    const inner = new URL(src, "https://placeholder.invalid").searchParams.get("url");
    if (inner && (inner.startsWith("/") || /^https?:\/\//i.test(inner))) return inner;
  } catch {
    // not a valid link, leave it alone
  }
  return src;
}