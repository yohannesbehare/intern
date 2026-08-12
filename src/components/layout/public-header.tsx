import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, Search, CalendarDays, ArrowRight } from "lucide-react";
import { ROUTES } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { PUBLIC_NAV_ITEMS } from "@/components/layout/public-nav-config";
import { Logo } from "@/components/common/logo";
import { ThemeToggle } from "@/components/common/theme-toggle";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger, SheetClose } from "@/components/ui/sheet";

export function PublicHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link to={ROUTES.home} className="shrink-0">
          <Logo />
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
          {PUBLIC_NAV_ITEMS.map((item) => (
            <NavLink
              key={item.url}
              to={item.url}
              end={item.url === ROUTES.home}
              className={({ isActive }) =>
                cn(
                  "rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground",
                  isActive && "bg-accent text-primary",
                )
              }
            >
              {item.title}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <Button variant="outline" size="sm" asChild>
            <Link to={ROUTES.trackApplication}>
              <Search />
              Track Application
            </Link>
          </Button>
          <Button size="sm" asChild>
            <Link to={ROUTES.registerWizard}>
              Register Your Business
              <ArrowRight />
            </Link>
          </Button>
          <ThemeToggle />
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <ThemeToggle />
          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon" aria-label="Open menu">
                <Menu />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px]">
              <SheetHeader>
                <SheetTitle asChild>
                  <Logo />
                </SheetTitle>
              </SheetHeader>
              <nav className="flex flex-col gap-1 px-4" aria-label="Primary">
                {PUBLIC_NAV_ITEMS.map((item) => (
                  <SheetClose asChild key={item.url}>
                    <NavLink
                      to={item.url}
                      end={item.url === ROUTES.home}
                      className={({ isActive }) =>
                        cn(
                          "rounded-md px-3 py-2.5 text-sm font-medium text-foreground hover:bg-accent",
                          isActive && "bg-accent text-primary",
                        )
                      }
                    >
                      {item.title}
                    </NavLink>
                  </SheetClose>
                ))}
              </nav>
              <div className="mt-4 flex flex-col gap-2 px-4">
                <SheetClose asChild>
                  <Button variant="outline" asChild>
                    <Link to={ROUTES.bookAppointment}>
                      <CalendarDays />
                      Book Appointment
                    </Link>
                  </Button>
                </SheetClose>
                <SheetClose asChild>
                  <Button variant="outline" asChild>
                    <Link to={ROUTES.trackApplication}>
                      <Search />
                      Track Application
                    </Link>
                  </Button>
                </SheetClose>
                <SheetClose asChild>
                  <Button asChild>
                    <Link to={ROUTES.registerWizard}>
                      Register Your Business
                      <ArrowRight />
                    </Link>
                  </Button>
                </SheetClose>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
