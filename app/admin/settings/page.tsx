import AuthGuard from "../../components/admin/authGuard";
import SettingsLoader from "../../components/admin/settings/settingsLoader";

export default function Page() {
  return (
    <AuthGuard permission="settings.edit">
      <SettingsLoader />
    </AuthGuard>
  );
}