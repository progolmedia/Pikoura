// app/admin/offers/[id]/page.tsx
import AuthGuard from "../../../components/admin/authGuard";
import OfferLoader from "../../../components/admin/offers/offerLoader";

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return (
    <AuthGuard permission="settings.edit">
      <OfferLoader id={id} />
    </AuthGuard>
  );
}