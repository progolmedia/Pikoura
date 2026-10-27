import AuthGuard from "../../components/admin/authGuard";
import UsersList from "../../components/admin/users/usersList";

export default function Page() {
  return (
    <AuthGuard permission="users.manage">
      <UsersList />
    </AuthGuard>
  );
}