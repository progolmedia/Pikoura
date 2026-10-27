import AuthGuard from "../../components/admin/authGuard";
import SubscribersList from "../../components/admin/subscribers/subscribersList";

export default function Page() {
  return (
    <AuthGuard permission="content.publish">
      <SubscribersList />
    </AuthGuard>
  );
}