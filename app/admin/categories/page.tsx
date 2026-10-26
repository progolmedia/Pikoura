// app/admin/categories/page.tsx
import AuthGuard from "../../components/admin/authGuard";
import CategoriesList from "../../components/admin/categories/categoriesList";

export default function Page() {
  return (
    <AuthGuard permission="content.publish">
      <CategoriesList />
    </AuthGuard>
  );
}