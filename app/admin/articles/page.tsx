// app/admin/articles/page.tsx
import AuthGuard from "../../components/admin/authGuard";
import ArticlesList from "../../components/admin/articles/articlesList";

export default function Page() {
  return (
    <AuthGuard permission="content.write">
      <ArticlesList />
    </AuthGuard>
  );
}