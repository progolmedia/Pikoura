// app/admin/categories/new/page.tsx
import AuthGuard from "../../../components/admin/authGuard";
import CategoryCreator from "../../../components/admin/categories/categoryCreator";

export default function Page() {
  return (
    <AuthGuard permission="content.publish">
      <CategoryCreator />
    </AuthGuard>
  );
}