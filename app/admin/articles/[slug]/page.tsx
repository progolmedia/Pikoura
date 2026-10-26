// app/admin/articles/[slug]/page.tsx
import AuthGuard from "../../../components/admin/authGuard";
import ArticleEditor from "../../../components/admin/articles/articleEditor";

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return (
    <AuthGuard permission="content.write">
      <ArticleEditor slug={slug} />
    </AuthGuard>
  );
}