// app/admin/authors/[slug]/page.tsx
import AuthGuard from "../../../components/admin/authGuard";
import AuthorLoader from "../../../components/admin/authors/authorLoader";

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return (
    <AuthGuard permission="content.publish">
      <AuthorLoader slug={slug} />
    </AuthGuard>
  );
}