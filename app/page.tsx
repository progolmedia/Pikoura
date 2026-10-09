import Hero from "./components/sections/hero";
export default function HomePage() {
  return (
    <section className="border-b border-line">
      <Hero imageSrc="/images/hero.jpg" />
      <div className="mx-auto max-w-[1099px] px-3.5 py-20 lg:px-7 lg:py-[108px]">
        <p className="text-[10px] font-bold uppercase tracking-[1.5px] text-primary">
          Independent consumer research
        </p>

        {/* TODO: confirm the mobile heading size in Figma (text-5xl is a stand-in) */}
        <h1 className="mt-8 font-serif text-5xl font-medium text-ink lg:text-[65.94px] lg:leading-[60px] lg:tracking-[-3.63px]">
          Smarter choices.
          <br />
          <em className="font-normal text-primary">Better decisions.</em>
        </h1>

        <p className="mt-7 max-w-[504px] text-lg leading-[29.7px] text-body">
          Independent reviews, comparisons and research to help you choose the
          products and services worth your time and money.
        </p>
      </div>
      {/* Next: Hero (finish), CategoryRail, EditorsPicks, HealthSection, ... */}
    </section>
  );
}
