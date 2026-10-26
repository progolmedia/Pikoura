// app/admin/offers/page.tsx
import AuthGuard from "../../components/admin/authGuard";
import OffersList from "../../components/admin/offers/offersList";

export default function Page() {
  return (
    <AuthGuard permission="settings.edit">
      <OffersList />
    </AuthGuard>
  );
}