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
      <Hero 
        slides={[
          { src: "/images/hero.jpg", alt: "A woman reading in a sunlit home" },
          { src: "/images/categories/dental.png", alt: "A telecope with a paper health" },
          { src: "/images/categories/gadgets.png", alt: "Laptop on a table" },
          { src: "/images/categories/beauty.png", alt: "Cosmetics on a vanity table" },
          { src: "/images/categories/meal-delivery.jpg", alt: "Food displayed on a kitchen table" },
          { src: "/images/categories/home-kitchen.jpg", alt: "Morning light across a kitchen table" },
        ]}
      />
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