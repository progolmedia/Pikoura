import AuthGuard from "../../components/admin/authGuard";
import MediaLibrary from "../../components/admin/media/mediaLibrary";

export default function Page() {
  return (
    <AuthGuard permission="media.manage">
      <MediaLibrary />
    </AuthGuard>
  );
}