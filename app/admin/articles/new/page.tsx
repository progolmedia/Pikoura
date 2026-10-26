import AuthGuard from "../../../components/admin/authGuard";
import ArticleForm from "../../../components/admin/articles/articleForm";
import type { ArticleKind } from "../../../lib/types";

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ kind?: string }>;
}) {
  const { kind } = await searchParams;
  const k: ArticleKind = kind === "review" || kind === "roundup" ? kind : "guide";

  return (
    <AuthGuard permission="content.write">
      <ArticleForm key={k} kind={k} />
    </AuthGuard>
  );
}