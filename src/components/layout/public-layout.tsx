import { Outlet, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { PublicHeader } from "@/components/layout/public-header";
import { PublicFooter } from "@/components/layout/public-footer";

/**
 * Layout shell for every Citizen Portal (public, unauthenticated)
 * route — the counterpart to `DashboardLayout` (admin) and
 * `AuthLayout` (login). Composition-only, same as the other two
 * layouts: no business logic lives here.
 */
export function PublicLayout() {
  const location = useLocation();

  // Scroll to top on every route change within the portal.
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [location.pathname]);

  return (
    <div className="flex min-h-svh flex-col bg-background">
      <PublicHeader />
      <main className="flex-1">
        <Outlet />
      </main>
      <PublicFooter />
    </div>
  );
}
