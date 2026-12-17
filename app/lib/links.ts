/**
 * Link rules that keep the site in line with Google's policies:
 * links that leave Pikoura are marked so Google knows they're not paid-for endorsements,
 * and they open in a new tab so readers don't lose their place.
 */

const OWN_HOSTS = ["pikoura.com", "www.pikoura.com", "localhost"];

/** True when the link leaves Pikoura (an affiliate link, a brand's site, a study). */
export function isOutbound(href: string | undefined): boolean {
  const v = (href ?? "").trim();
  if (!/^https?:\/\//i.test(v) && !v.startsWith("//")) return false;
  try {
    const host = new URL(v.startsWith("//") ? `https:${v}` : v).hostname.toLowerCase();
    return !OWN_HOSTS.includes(host);
  } catch {
    return false;
  }
}

/**
 * The rel value for a link that leaves the site.
 * "sponsored" for buy and affiliate links (Google's rule for links we may earn from),
 * plain "nofollow" for sources and references we don't earn from.
 */
export function outboundRel(kind: "sponsored" | "reference" = "sponsored"): string {
  return kind === "sponsored" ? "sponsored nofollow noopener" : "nofollow noopener";
}

/** Attributes for a buy or affiliate button: spread onto the <a>. */
export function sponsoredLinkProps(href: string | undefined) {
  return isOutbound(href) ? { rel: outboundRel("sponsored"), target: "_blank" as const } : {};
}

const attr = (tag: string, name: string) =>
  tag.match(new RegExp(`\\s${name}\\s*=\\s*("([^"]*)"|'([^']*)')`, "i"));

/** Remove an attribute from an opening tag. */
const dropAttr = (tag: string, name: string) =>
  tag.replace(new RegExp(`\\s${name}\\s*=\\s*("[^"]*"|'[^']*')`, "gi"), "");

/**
 * Rewrites every link in some article HTML so outbound links carry the right rel and open
 * in a new tab, and links to our own pages open in the same tab.
 * Runs when a page is shown, so older articles comply without being saved again.
 */
export function tidyLinks(html: string, kind: "sponsored" | "reference" = "sponsored"): string {
  if (!html || !html.includes("<a")) return html;
  return html.replace(/<a\b[^>]*>/gi, (tag) => {
    const m = attr(tag, "href");
    const href = m ? (m[2] ?? m[3] ?? "") : "";
    if (!href) return tag;
    let out = dropAttr(dropAttr(tag, "rel"), "target");
    if (isOutbound(href)) {
      out = out.replace(/>$/, ` rel="${outboundRel(kind)}" target="_blank">`);
    }
    return out;
  });
}

/** The internal page addresses linked from some HTML, e.g. "/health/semaglutide-review". */
export function internalLinks(html: string): string[] {
  const found = new Set<string>();
  for (const tag of html.match(/<a\b[^>]*>/gi) ?? []) {
    const m = attr(tag, "href");
    let href = (m ? (m[2] ?? m[3] ?? "") : "").trim();
    if (!href) continue;
    if (/^https?:\/\//i.test(href)) {
      try {
        const u = new URL(href);
        if (!OWN_HOSTS.includes(u.hostname.toLowerCase())) continue;
        href = u.pathname;
      } catch {
        continue;
      }
    }
    if (!href.startsWith("/") || href.startsWith("//")) continue;
    const path = href.split(/[?#]/)[0].replace(/\/+$/, "") || "/";
    found.add(path);
  }
  return [...found];
}
