import AuthGuard from "../../components/admin/authGuard";
import ArticlesList from "../../components/admin/articles/articlesList";

export default function Page() {
  return (
    <AuthGuard permission="content.write">
      <ArticlesList
        initialKind="review"
        title="Reviews"
        description="Every review on the site. Press “New review” to write another."
      />
    </AuthGuard>
  );
}