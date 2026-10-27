// app/admin/pages/page.tsx
import AuthGuard from "../../components/admin/authGuard";
import PagesList from "../../components/admin/pages/pagesList";

export default function Page() {
  return (
    <AuthGuard permission="content.publish">
      <PagesList />
    </AuthGuard>
  );
}