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
  if (!isOutbound(href)) return {};
  // a button that points at a source we only cite (e.g. the FDA) isn't a paid link
  const kind = isReferenceLink(href ?? "") ? "reference" : "sponsored";
  return { rel: outboundRel(kind), target: "_blank" as const };
}

const attr = (tag: string, name: string) =>
  tag.match(new RegExp(`\\s${name}\\s*=\\s*("([^"]*)"|'([^']*)')`, "i"));

/** Remove an attribute from an opening tag. */
const dropAttr = (tag: string, name: string) =>
  tag.replace(new RegExp(`\\s${name}\\s*=\\s*("[^"]*"|'[^']*')`, "gi"), "");

/**
 * Sites we only ever cite, never earn from: government, universities, journals, medical
 * references, encyclopedias and news. A link to one of these is a source, not a paid link,
 * so it shouldn't be marked "sponsored" even inside an article full of affiliate links.
 */
const REFERENCE_SUFFIXES = [".gov", ".edu", ".int", ".mil", ".gc.ca", ".gov.uk", ".nhs.uk", ".ac.uk", ".gov.au"];
const REFERENCE_HOSTS = [
  // research and journals
  "nih.gov", "pubmed.ncbi.nlm.nih.gov", "pmc.ncbi.nlm.nih.gov", "nejm.org", "jamanetwork.com", "thelancet.com",
  "bmj.com", "nature.com", "sciencedirect.com", "springer.com", "link.springer.com", "wiley.com",
  "onlinelibrary.wiley.com", "dovepress.com", "cochranelibrary.com", "frontiersin.org", "mdpi.com", "plos.org",
  "journals.plos.org", "academic.oup.com", "tandfonline.com", "informahealthcare.com", "ccjm.org", "healio.com",
  "the-hospitalist.org", "community.the-hospitalist.org", "doi.org",
  // medical bodies and references
  "who.int", "aad.org", "acc.org", "racgp.org.au", "ada.org", "heart.org", "diabetes.org", "endocrine.org",
  "mayoclinic.org", "clevelandclinic.org", "my.clevelandclinic.org", "hopkinsmedicine.org", "drugs.com",
  "medlineplus.gov", "webmd.com", "healthline.com", "medicalnewstoday.com", "verywellhealth.com", "aarp.org",
  "canada.ca", "nhs.uk",
  // encyclopedias, standards, manufacturer help pages
  "wikipedia.org", "en.wikipedia.org", "kb.netgear.com", "consumerreports.org",
  "tp-link.com", "netgear.com",
  // official drug-maker sites, cited for facts and prices, never paid
  "wegovy.com", "lilly.com", "novonordisk.com", "novonordisk-us.com",
  // other review and trade sites we cite as sources
  "garagegymreviews.com", "barbend.com", "mealfan.com", "bestguide.com", "santelog.com",
  "supplysidesj.com", "briefglance.com",
  // news and press
  "reuters.com", "apnews.com", "nytimes.com", "washingtonpost.com", "wsj.com", "bbc.com", "bbc.co.uk",
  "cnn.com", "cnbc.com", "fortune.com", "forbes.com", "news.yahoo.com", "ksl.com", "wtsp.com",
  "businesswire.com", "globenewswire.com", "newswire.com", "prnewswire.com", "statnews.com", "fiercehealthcare.com",
];

/** True when the link points at a source we cite rather than a seller. */
export function isReferenceLink(href: string): boolean {
  try {
    const v = href.trim();
    const host = new URL(v.startsWith("//") ? `https:${v}` : v).hostname.toLowerCase().replace(/^www\./, "");
    if (REFERENCE_SUFFIXES.some((s) => host.endsWith(s))) return true;
    return REFERENCE_HOSTS.some((h) => host === h || host.endsWith(`.${h}`));
  } catch {
    return false;
  }
}

/**
 * Rewrites every link in some article HTML so outbound links carry the right rel and open
 * in a new tab, and links to our own pages open in the same tab.
 * With "sponsored", links to sources we only cite (studies, regulators, news) still get the
 * plain reference rel; every other outbound link is treated as one we may earn from.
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
      const rel = kind === "sponsored" && isReferenceLink(href) ? "reference" : kind;
      out = out.replace(/>$/, ` rel="${outboundRel(rel)}" target="_blank">`);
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
