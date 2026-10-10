import Hero from "./components/sections/hero";
import CategoryRail from "./components/sections/categoryRail";
import EditorsPicks from "./components/sections/editorsPicks";
import HealthSection from "./components/sections/healthSection";

export default function HomePage() {
  return (
    <>
      <Hero imageSrc="/images/hero.jpg" />
      <CategoryRail />
      <EditorsPicks />
      <HealthSection />
    </>
  );
}