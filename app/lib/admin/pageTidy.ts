import { sanitizeHtml } from "./sanitize";
import type {
  Crumb,
  PageAuthor,
  PageReviewer,
  ReviewPageData,
  RoundupPageData,
  RoundupPick,
} from "../types";

export interface TidyContext {
  href: string;
  categorySlug: string;
  categoryTitle: string;
  updatedLabel: string;
}

const trimList = (list: string[]) => list.map((s) => s.trim()).filter(Boolean);

export function initialsOf(text: string) {
  const letters = text
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .map((w) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
  return letters || "?";
}

function normalizeUrl(url: string) {
  const v = url.trim();
  if (!v) return "";
  return /^(https?:\/\/|\/|mailto:)/i.test(v) ? v : `https://${v}`;
}

function crumbs(ctx: TidyContext, last: string): Crumb[] {
  return [
    { label: "Home", href: "/" },
    { label: ctx.categoryTitle, href: `/${ctx.categorySlug}` },
    { label: last, href: ctx.href },
  ];
}

function tidyAuthor(a: PageAuthor): PageAuthor {
  return {
    name: a.name.trim(),
    role: a.role.trim(),
    initials: initialsOf(a.name),
    photo: a.photo || undefined,
    slug: a.slug || undefined,
  };
}

function tidyReviewer(r: PageReviewer): PageReviewer {
  return {
    label: r.label.trim(),
    team: r.team.trim(),
    // a saved person keeps their own initials, a team uses the label
    initials: r.slug ? r.initials : initialsOf(r.label),
    photo: r.photo || undefined,
    slug: r.slug || undefined,
  };
}

export function tidyReview(p: ReviewPageData, ctx: TidyContext): ReviewPageData {
  const medical = p.medicalNote?.trim();
  return {
    ...p,
    crumbs: crumbs(ctx, "Reviews"),
    updated: ctx.updatedLabel,
    title: p.title.trim(),
    titleItalic: p.titleItalic.trim(),
    dek: p.dek.trim(),
    score: String(Number(p.score)),
    author: tidyAuthor(p.author),
    reviewer: tidyReviewer(p.reviewer),
    verdictTitle: p.verdictTitle.trim(),
    verdict: p.verdict.trim(),
    verdictPoints: trimList(p.verdictPoints),
    price: p.price.trim(),
    priceNote: p.priceNote.trim(),
    originalPrice: p.originalPrice?.trim() || undefined,
    productImages: (p.productImages ?? []).map((src) => src.trim()).filter(Boolean),
    highlights: trimList(p.highlights ?? []),
    visitHref: normalizeUrl(p.visitHref),
    visitLabel: p.visitLabel.trim() || "Visit site",
    disclosure: p.disclosure.trim(),
    quickTake: trimList(p.quickTake),
    bottomLine: p.bottomLine.trim(),
    likes: trimList(p.likes),
    caveats: trimList(p.caveats),
    howItWorks: p.howItWorks.trim(),
    medicalNote: medical || undefined,
    faqs: p.faqs
      .filter((f) => f.q.trim())
      .map((f) => ({ q: f.q.trim(), a: f.a.trim() })),
    glance: p.glance
      .filter((g) => g.label.trim())
      .map((g) => ({ label: g.label.trim(), value: g.value.trim() })),
    extraSections: (p.extraSections ?? [])
      .filter((s) => s.label.trim() && s.html.trim())
      .map((s) => ({ id: s.id, label: s.label.trim(), html: sanitizeHtml(s.html) })),
  };
}

export function tidyRoundup(p: RoundupPageData, ctx: TidyContext): RoundupPageData {
  const picks = p.picks
    .filter((x) => x.name.trim())
    .map(
      (x, i): RoundupPick => ({
        ...x,
        rank: i + 1,
        name: x.name.trim(),
        kind: x.kind.trim(),
        score: x.score.trim(),
        bestFor: x.bestFor.trim(),
        price: x.price.trim(),
        visitHref: normalizeUrl(x.visitHref),
        reviewHref: x.reviewHref.trim(),
        monogram: x.monogram.trim().slice(0, 2).toUpperCase() || x.name.trim()[0].toUpperCase(),
        eyebrow: x.eyebrow.trim(),
        summary: x.summary.trim(),
        reasons: trimList(x.reasons),
        featured: x.featured ? true : undefined,
        badge: x.featured ? x.badge?.trim() || "Best overall" : undefined,
      }),
    );

  return {
    ...p,
    crumbs: crumbs(ctx, "Best of"),
    updated: ctx.updatedLabel,
    summaryTitle: p.summaryTitle.trim(),
    summaryHeading: p.summaryHeading.trim(),
    summary: trimList(p.summary),
    title: p.title.trim(),
    titleItalic: p.titleItalic.trim(),
    dek: p.dek.trim(),
    author: tidyAuthor(p.author),
    reviewer: tidyReviewer(p.reviewer),
    evaluated: p.evaluated.trim(),
    picks,
  };
}