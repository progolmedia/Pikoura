// app/admin/categories/[slug]/page.tsx
import AuthGuard from "../../../components/admin/authGuard";
import CategoryEditor from "../../../components/admin/categories/categoryEditor";

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return (
    <AuthGuard permission="content.publish">
      <CategoryEditor slug={slug} />
    </AuthGuard>
  );
}