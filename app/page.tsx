import TrendingBar from "./components/sections/trendingBar";
import Hero from "./components/sections/hero";
import CategoryRail from "./components/sections/categoryRail";
import EditorsPicks from "./components/sections/editorsPicks";
import HealthSection from "./components/sections/healthSection";
import MagazineSection from "./components/sections/magazineSection";
import HowWeReview from "./components/sections/howWeReview";
import Newsletter from "./components/sections/newsLetter";
import { MAGAZINE_SECTIONS } from "./lib/sections";

export default function HomePage() {
  return (
    <>
      <TrendingBar />
      <Hero imageSrc="/images/hero.jpg" />
      <CategoryRail />
      <EditorsPicks />
      <HealthSection />
      {MAGAZINE_SECTIONS.map((section) => (
        <MagazineSection key={section.id} section={section} />
      ))}
      <HowWeReview />
      <Newsletter />
    </>
  );
}