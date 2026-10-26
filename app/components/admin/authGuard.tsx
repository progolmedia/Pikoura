"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";
import { useAuth } from "../../lib/auth/authProvider";
import { can, type Permission } from "../../lib/auth/roles";

export default function AuthGuard({
  children,
  permission,
}: {
  children: React.ReactNode;
  permission?: Permission;
}) {
  const { user, profile, loading } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (!loading && (!user || !profile)) {
      router.replace(`/login?next=${encodeURIComponent(pathname)}`);
    }
  }, [loading, user, profile, pathname, router]);

  if (loading || !user || !profile) {
    return (
      <div className="grid min-h-screen place-items-center bg-paper">
        <Loader2 className="size-6 animate-spin text-primary" />
      </div>
    );
  }

  if (permission && !can(profile.role, permission)) {
    return (
      <div className="grid min-h-screen place-items-center bg-paper px-4 text-center">
        <div>
          <h1 className="font-serif text-3xl">No access</h1>
          <p className="mt-2 text-sm text-body">
            Your role does not allow you to view this page.
          </p>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}