import { Outlet } from "react-router-dom";
import { AppSidebar } from "@/components/layout/app-sidebar";
import { SiteHeader } from "@/components/layout/site-header";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";

/**
 * Layout shell for every authenticated (post-login) route.
 *
 * Composition, not configuration: this component only arranges the
 * sidebar, header, and content outlet. It has zero knowledge of which
 * business page is currently rendered — that's the whole point of a
 * layout route in React Router (see `src/routes/index.tsx`).
 */
export function DashboardLayout() {
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <SiteHeader />
        <main className="flex-1 p-4 md:p-6">
          <Outlet />
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
