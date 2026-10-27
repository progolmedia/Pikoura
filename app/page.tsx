import TrendingBar from "./components/sections/trendingBar";
import Hero from "./components/sections/hero";
import CategoryRail from "./components/sections/categoryRail";
import EditorsPicks from "./components/sections/editorsPicks";
import HealthSection from "./components/sections/healthSection";
import MagazineSection from "./components/sections/magazineSection";
import HowWeReview from "./components/sections/howWeReview";
import Newsletter from "./components/sections/newsLetter";
import { getHomepage, getSiteSettings, listCategories } from "./lib/firestore";

export const revalidate = 60;

export default async function HomePage() {
  const [home, categories, site] = await Promise.all([
    getHomepage(),
    listCategories(),
    getSiteSettings(),
  ]);

  return (
    <>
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