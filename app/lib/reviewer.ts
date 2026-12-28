import type { PageReviewer } from "./types";

/** What the site can truthfully say when no named expert has checked a page. */
export const RESEARCH_DESK: PageReviewer = {
  initials: "EC",
  label: "Evidence checked by",
  team: "Pikoura research desk",
};

const PLACEHOLDER_TEAMS = new Set(["clinical review team", ""]);

/**
 * Pages made from the old template still carry "Expert reviewed · Clinical review team",
 * which names no real expert. Unless a real reviewer was picked from the authors list,
 * show the research-desk line instead so the page never claims a review that didn't happen.
 */
export function honestReviewer(reviewer: PageReviewer | undefined): PageReviewer {
  if (!reviewer) return RESEARCH_DESK;
  if (reviewer.slug) return reviewer;
  if (PLACEHOLDER_TEAMS.has(reviewer.team.trim().toLowerCase())) {
    return { ...RESEARCH_DESK, photo: reviewer.photo };
  }
  return reviewer;
}
