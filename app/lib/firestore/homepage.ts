import type { ArticleDoc, HeroConfig, MagazineSectionData } from "../types";
import { getArticlesBySlugs, getPublishedArticle } from "./articles";
import { getHomepageConfig } from "./settings";

export interface HomepageData {
  editorsPicks: ArticleDoc[];
  hero?: HeroConfig;
  healthArticles: ArticleDoc[];
  magazineSections: MagazineSectionData[];
}

export async function getHomepage(): Promise<HomepageData | null> {
  const cfg = await getHomepageConfig();
  if (!cfg) return null;

  const [editorsPicks, healthArticles, magazineSections] = await Promise.all([
    getArticlesBySlugs(cfg.editorsPicks),
    getArticlesBySlugs(cfg.healthArticles),
    Promise.all(
      cfg.magazineSections.map(async (s) => {
        const [lead, items] = await Promise.all([
          getPublishedArticle(s.leadSlug),
          getArticlesBySlugs(s.itemSlugs),
        ]);
        if (!lead) return null;
        const { leadSlug, itemSlugs, ...rest } = s;
        void leadSlug; void itemSlugs;
        return { ...rest, lead, items } as MagazineSectionData;
      }),
    ),
  ]);

  return {
    editorsPicks,
    hero: cfg.hero,
    healthArticles,
    magazineSections: magazineSections.filter(
      (s): s is MagazineSectionData => s !== null,
    ),
  };
}