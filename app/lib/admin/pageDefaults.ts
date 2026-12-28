import type { ReviewPageData, RoundupPageData, RoundupPick } from "../types";

const DISCLOSURE =
  "Editorial disclosure: We independently research and evaluate every service. If you purchase through our links, we may earn a commission at no added cost to you.";

export function blankReviewPage(): ReviewPageData {
  return {
    crumbs: [],
    updated: "",
    title: "",
    titleItalic: "Is it worth it?",
    dek: "",
    score: "4.5",
    author: { initials: "", name: "", role: "Editor" },
    reviewer: { initials: "EC", label: "Evidence checked by", team: "Pikoura research desk" },
    verdictTitle: "",
    verdict: "",
    verdictPoints: [""],
    price: "",
    priceNote: "/month",
    visitHref: "",
    visitLabel: "Visit site",
    disclosure: DISCLOSURE,
    quickTake: [""],
    bottomLine: "",
    likes: [""],
    caveats: [""],
    howItWorks: "",
    medicalNote: "",
    faqs: [{ q: "", a: "" }],
    glance: [
      { label: "Best for", value: "" },
      { label: "Starting at", value: "" },
      { label: "Format", value: "" },
      { label: "Rating", value: "" },
    ],
    extraSections: [],
  };
}

export function blankPick(): RoundupPick {
  return {
    rank: 0,
    name: "",
    kind: "",
    score: "4.5",
    bestFor: "",
    price: "",
    visitHref: "",
    reviewHref: "",
    monogram: "",
    eyebrow: "",
    summary: "",
    reasons: [""],
  };
}

export function blankRoundupPage(): RoundupPageData {
  return {
    crumbs: [],
    updated: "",
    summaryTitle: "",
    summaryHeading: "",
    summary: [""],
    title: "",
    titleItalic: "for 2026",
    dek: "",
    author: { initials: "", name: "", role: "Editor" },
    reviewer: { initials: "EC", label: "Evidence checked by", team: "Pikoura research desk" },
    evaluated: "",
    picks: [blankPick()],
  };
}