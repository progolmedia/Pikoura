import ArticleCard from "../ui/articleCard";
import SectionHeading from "../ui/sectionHeading";
import type { Article } from "../../lib/types";

export default function EditorsPicks({ articles }: { articles: Article[] }) {
  const [featured, ...rest] = articles;
  if (!featured) return null;

  return (
    <section className="mx-auto max-w-[1099px] px-3.5 pt-16 pb-20 lg:px-5 lg:pt-[88px] lg:pb-[110px]">
      <SectionHeading eyebrow="What matters now" title="Editor's picks" index="01" href="/editors-picks" />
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