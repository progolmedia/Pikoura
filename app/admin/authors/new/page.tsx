// app/admin/authors/new/page.tsx
import AuthGuard from "../../../components/admin/authGuard";
import AuthorForm from "../../../components/admin/authors/authorForm";

export default function Page() {
  return (
    <AuthGuard permission="content.publish">
      <AuthorForm />
    </AuthGuard>
  );
}