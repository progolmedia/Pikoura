import { doc, getDoc, setDoc } from "firebase/firestore";
import { db } from "../firebase";
import { COL, SETTINGS } from "../firestore/paths";
import { clean } from "../firestore/utils";
import { DEFAULT_HOW_WE_REVIEW } from "../homepageDefaults";
import type { CategoryDoc, HomepageConfig, MagazineSectionConfig } from "../types";

export async function getHomepageDoc(): Promise<HomepageConfig> {
  const snap = await getDoc(doc(db, COL.settings, SETTINGS.homepage));
  const data = snap.exists() ? (snap.data() as Partial<HomepageConfig>) : {};
  const how = data.howWeReview ?? DEFAULT_HOW_WE_REVIEW;

  return {
    editorsPicks: data.editorsPicks ?? [],
    healthArticles: data.healthArticles ?? [],
    magazineSections: data.magazineSections ?? [],
    howWeReview: {
      ...how,
      policies: DEFAULT_HOW_WE_REVIEW.policies.map((d, i) => how.policies?.[i] ?? d),
    },
  };
}

export function blankSection(cat?: CategoryDoc): MagazineSectionConfig {
  return {
    id: cat?.slug ?? "",
    eyebrow: "",
    title: cat?.title ?? "",
    index: "",
    href: cat ? `/${cat.slug}` : "",
    accent: "blue",
    leadSlug: "",
    itemSlugs: ["", ""],
    quote: {
      text: "We recommend less, so every recommendation can mean more.",
      author: "— Pikoura editorial team",
    },
  };
}

/** Tidies the form data, writes it, and returns exactly what was saved. */
export async function saveHomepage(input: HomepageConfig): Promise<HomepageConfig> {
  const slugs = (list: string[]) => list.map((s) => s.trim()).filter(Boolean);
  const how = input.howWeReview ?? DEFAULT_HOW_WE_REVIEW;

  const next: HomepageConfig = {
    editorsPicks: slugs(input.editorsPicks),
    healthArticles: slugs(input.healthArticles),
    magazineSections: input.magazineSections.map((s, i) => {
      const slug = s.href.replace(/^\//, "");
      return {
        ...s,
        id: slug,
        href: `/${slug}`,
        eyebrow: s.eyebrow.trim(),
        title: s.title.trim(),
        index: String(i + 3).padStart(2, "0"),
        mirrored: i % 2 === 1 ? true : undefined,
        bordered: i > 0 ? true : undefined,
        leadSlug: s.leadSlug.trim(),
        itemSlugs: slugs(s.itemSlugs),
        quote: { text: s.quote.text.trim(), author: s.quote.author.trim() },
      };
    }),
    howWeReview: {
      eyebrow: how.eyebrow.trim(),
      heading: how.heading.trim(),
      italic: how.italic.trim(),
      body: how.body.trim(),
      ctaLabel: how.ctaLabel.trim() || DEFAULT_HOW_WE_REVIEW.ctaLabel,
      ctaHref: how.ctaHref.trim() || DEFAULT_HOW_WE_REVIEW.ctaHref,
      steps: how.steps
        .filter((s) => s.title.trim())
        .map((s) => ({ title: s.title.trim(), text: s.text.trim() })),
      policies: DEFAULT_HOW_WE_REVIEW.policies.map((d, i) => ({
        label: how.policies[i]?.label.trim() || d.label,
        href: how.policies[i]?.href.trim() || d.href,
      })),
    },
  };

  await setDoc(doc(db, COL.settings, SETTINGS.homepage), clean(next));
  return next;
}