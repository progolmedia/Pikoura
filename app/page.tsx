import TrendingBar from "./components/sections/trendingBar";
import Hero from "./components/sections/hero";
import CategoryRail from "./components/sections/categoryRail";
import EditorsPicks from "./components/sections/editorsPicks";
import HealthSection from "./components/sections/healthSection";
import MagazineSection from "./components/sections/magazineSection";
import HowWeReview from "./components/sections/howWeReview";
import Newsletter from "./components/sections/newsLetter";
import type { Metadata } from "next";
import { categoriesWithArticles, getHomepage, getSiteSettings, listCategories } from "./lib/firestore";
import { SITE_NAME, SITE_URL, shareMetadata } from "./lib/seo";

export const revalidate = 60;

const HOME_TITLE = `${SITE_NAME}: Independent Product Reviews & Consumer Research`;
const HOME_DESCRIPTION =
  "Pikoura is an independent consumer research and review site. Honest comparisons of health, weight loss, gadgets, beauty, meal delivery, home and kitchen products and services.";

const share = shareMetadata({ title: HOME_TITLE, description: HOME_DESCRIPTION, path: "/" });

/** Title, description, share image and logo for the homepage, in Google and in shared links. */
export const metadata: Metadata = {
  ...share,
  title: { absolute: HOME_TITLE },
};

/** This tells Google the site's brand name is "Pikoura", so searching "pikoura" finds it. */
const brandJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: SITE_NAME,
      alternateName: ["Pikoura.com", "pikoura"],
      url: `${SITE_URL}/`,
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: SITE_NAME,
      url: `${SITE_URL}/`,
      logo: `${SITE_URL}/icon.png`,
      description: HOME_DESCRIPTION,
    },
  ],
};

export default async function HomePage() {
  const [home, allCategories, site, filled] = await Promise.all([
    getHomepage(),
    listCategories(),
    getSiteSettings(),
    categoriesWithArticles(),
  ]);
  // a category with nothing published yet isn't shown until it has articles
  const categories = filled ? allCategories.filter((c) => filled.has(c.slug)) : allCategories;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(brandJsonLd).replace(/</g, "\\u003c") }}
      />
      <TrendingBar items={site?.trending ?? []} />
      <Hero config={home?.hero} />
      <CategoryRail
        categories={categories.map(({ title, description, href, image }) => ({
          title,
          description,
          href,
          image,
        }))}
      />
      <EditorsPicks articles={home?.editorsPicks ?? []} />
      <HealthSection articles={home?.healthArticles ?? []} />
      {home?.magazineSections.map((section) => (
        <MagazineSection key={section.id} section={section} />
      ))}
      <HowWeReview />
      <Newsletter />
    </>
  );
}