// app/admin/authors/page.tsx
import AuthGuard from "../../components/admin/authGuard";
import AuthorsList from "../../components/admin/authors/authorsList";

export default function Page() {
  return (
    <AuthGuard permission="content.publish">
      <AuthorsList />
    </AuthGuard>
  );
}