import { Link, useLocation } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { Separator } from "@/components/ui/separator";
import { GlobalSearch } from "@/components/common/global-search";
import { NotificationCenter } from "@/components/common/notification-center";
import { ThemeToggle } from "@/components/common/theme-toggle";
import { UserNav } from "@/components/layout/user-nav";
import { NAV_GROUPS } from "@/components/layout/nav-config";

function useCurrentPageTitle(): string {
  const location = useLocation();
  for (const group of NAV_GROUPS) {
    for (const item of group.items) {
      if (location.pathname.startsWith(item.url)) return item.title;
    }
  }
  return "Dashboard";
}

export function SiteHeader() {
  const pageTitle = useCurrentPageTitle();

  return (
    <header className="sticky top-0 z-30 flex h-16 shrink-0 items-center gap-3 border-b bg-background/95 px-4 backdrop-blur supports-[backdrop-filter]:bg-background/80">
      <SidebarTrigger className="-ml-1" />
      <Separator orientation="vertical" className="h-5" />

      <nav className="hidden items-center gap-1.5 text-sm text-muted-foreground sm:flex">
        <Link to="/dashboard" className="hover:text-foreground">
          ASEMS
        </Link>
        <ChevronRight className="size-3.5" />
        <span className="font-medium text-foreground">{pageTitle}</span>
      </nav>

      <div className="ml-auto flex items-center gap-2.5">
        <GlobalSearch />
        <NotificationCenter />
        <ThemeToggle />
        <Separator orientation="vertical" className="h-5" />
        <UserNav />
      </div>
    </header>
  );
}
