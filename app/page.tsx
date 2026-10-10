import Hero from "./components/sections/hero";
import CategoryRail from "./components/sections/categoryRail";
import EditorsPicks from "./components/sections/editorsPicks";

export default function HomePage() {
  return (
    <>
      <Hero imageSrc="/images/hero.jpg" />
      <CategoryRail />
      <EditorsPicks />
      {/* Next: HealthSection, Gadgets / Beauty / Meal delivery, HowWeReview, Newsletter */}
    </>
  );
}