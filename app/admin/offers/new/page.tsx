// app/admin/offers/new/page.tsx
import AuthGuard from "../../../components/admin/authGuard";
import OfferLoader from "../../../components/admin/offers/offerLoader";

export default function Page() {
  return (
    <AuthGuard permission="settings.edit">
      <OfferLoader />
    </AuthGuard>
  );
}