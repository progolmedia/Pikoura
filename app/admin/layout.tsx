import type { Metadata } from "next";
import { AuthProvider } from "../lib/auth/authProvider";
import AuthGuard from "../components/admin/authGuard";
import AdminShell from "../components/admin/adminShell";

export const metadata: Metadata = {
  title: { default: "Admin", template: "%s | Admin" },
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <AuthProvider>
      <AuthGuard>
        <AdminShell>{children}</AdminShell>
      </AuthGuard>
    </AuthProvider>
  );
}