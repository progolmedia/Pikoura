import { doc, getDoc, setDoc } from "firebase/firestore";
import { db } from "../firebase";
import { COL, SETTINGS } from "../firestore/paths";
import { clean } from "../firestore/utils";
import { DEFAULT_HERO, DEFAULT_HOW_WE_REVIEW } from "../homepageDefaults";
import type { CategoryDoc, HomepageConfig, MagazineSectionConfig } from "../types";

export async function getHomepageDoc(): Promise<HomepageConfig> {
  const snap = await getDoc(doc(db, COL.settings, SETTINGS.homepage));
  const data = snap.exists() ? (snap.data() as Partial<HomepageConfig>) : {};
  const how = data.howWeReview ?? DEFAULT_HOW_WE_REVIEW;

  return {
    editorsPicks: data.editorsPicks ?? [],
    healthArticles: data.healthArticles ?? [],
    magazineSections: data.magazineSections ?? [],
    hero: data.hero ?? DEFAULT_HERO,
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
  const t = (s: string) => s.trim();
  const slugs = (list: string[]) => list.map(t).filter(Boolean);
  const how = input.howWeReview ?? DEFAULT_HOW_WE_REVIEW;
  const hero = input.hero ?? DEFAULT_HERO;
  const slides = hero.slides
    .filter((s) => t(s.src))
    .map((s) => ({ src: t(s.src), alt: t(s.alt) }));

  const next: HomepageConfig = {
    editorsPicks: slugs(input.editorsPicks),
    healthArticles: slugs(input.healthArticles),
    magazineSections: input.magazineSections.map((s, i) => {
      const slug = s.href.replace(/^\//, "");
      return {
        ...s,
        id: slug,
        href: `/${slug}`,
        eyebrow: t(s.eyebrow),
        title: t(s.title),
        index: String(i + 3).padStart(2, "0"),
        mirrored: i % 2 === 1 ? true : undefined,
        bordered: i > 0 ? true : undefined,
        leadSlug: t(s.leadSlug),
        itemSlugs: slugs(s.itemSlugs),
        quote: { text: t(s.quote.text), author: t(s.quote.author) },
      };
    }),
    hero: {
      eyebrow: t(hero.eyebrow),
      headline: t(hero.headline),
      headlineItalic: t(hero.headlineItalic),
      body: t(hero.body),
      searchPlaceholder: t(hero.searchPlaceholder),
      trustPoints: slugs(hero.trustPoints),
      slides: slides.length > 0 ? slides : DEFAULT_HERO.slides,
      imageNote: t(hero.imageNote),
      promiseLabel: t(hero.promiseLabel),
      promiseText: t(hero.promiseText),
      promiseCtaLabel: t(hero.promiseCtaLabel) || DEFAULT_HERO.promiseCtaLabel,
      promiseCtaHref: t(hero.promiseCtaHref) || DEFAULT_HERO.promiseCtaHref,
    },
    howWeReview: {
      eyebrow: t(how.eyebrow),
      heading: t(how.heading),
      italic: t(how.italic),
      body: t(how.body),
      ctaLabel: t(how.ctaLabel) || DEFAULT_HOW_WE_REVIEW.ctaLabel,
      ctaHref: t(how.ctaHref) || DEFAULT_HOW_WE_REVIEW.ctaHref,
      steps: how.steps
        .filter((s) => t(s.title))
        .map((s) => ({ title: t(s.title), text: t(s.text) })),
      policies: DEFAULT_HOW_WE_REVIEW.policies.map((d, i) => ({
        label: t(how.policies[i]?.label ?? "") || d.label,
        href: t(how.policies[i]?.href ?? "") || d.href,
      })),
    },
  };

  await setDoc(doc(db, COL.settings, SETTINGS.homepage), clean(next));
  return next;
}