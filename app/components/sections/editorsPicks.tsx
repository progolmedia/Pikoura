import ArticleCard from "../ui/articleCard";
import SectionHeading from "../ui/sectionHeading";
import { EDITORS_PICKS } from "../../lib/articles";

export default function EditorsPicks() {
  const [featured, ...rest] = EDITORS_PICKS;

  return (
    <section className="mx-auto max-w-[1099px] px-3.5 pb-20 pt-16 lg:px-5 lg:pb-[110px] lg:pt-[88px]">
      <SectionHeading
        eyebrow="What matters now"
        title="Editor's picks"
        index="01"
        href="/editors-picks"
      />

      {/* Mobile: stacked. Desktop: big article (3fr) + side list (2fr). */}
      <div className="grid gap-10 pt-[34px] lg:grid-cols-[3fr_2fr] lg:gap-[46px]">
        <ArticleCard article={featured} variant="featured" />

        <div className="border-t border-line">
          {rest.map((article) => (
            <ArticleCard key={article.href} article={article} />
          ))}
        </div>
      </div>
    </section>
  );
}