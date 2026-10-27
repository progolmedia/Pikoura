// app/admin/pages/[slug]/page.tsx
import AuthGuard from "../../../components/admin/authGuard";
import PageLoader from "../../../components/admin/pages/pageLoader";

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return (
    <AuthGuard permission="content.publish">
      <PageLoader slug={slug} />
    </AuthGuard>
  );
}