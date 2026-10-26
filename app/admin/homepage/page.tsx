import AuthGuard from "../../components/admin/authGuard";
import HomepageLoader from "../../components/admin/homepage/homepageLoader";

export default function Page() {
  return (
    <AuthGuard permission="settings.edit">
      <HomepageLoader />
    </AuthGuard>
  );
}