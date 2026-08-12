import { Link } from "react-router-dom";
import { MapPin, Phone, Mail, Clock, ShieldCheck } from "lucide-react";
import { ROUTES, ORG_NAME } from "@/lib/constants";
import { PUBLIC_NAV_ITEMS, PUBLIC_UTILITY_LINKS } from "@/components/layout/public-nav-config";
import { Logo } from "@/components/common/logo";

export function PublicFooter() {
  return (
    <footer className="border-t bg-sidebar text-sidebar-foreground">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-6 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-sidebar-foreground/70">
            A digital service of Adama City Administration, helping entrepreneurs register,
            grow, and formalize their businesses across the city.
          </p>
        </div>

        <div>
          <div className="mb-3 text-xs font-bold tracking-wider text-sidebar-foreground/50 uppercase">
            Explore
          </div>
          <ul className="space-y-2.5">
            {PUBLIC_NAV_ITEMS.map((item) => (
              <li key={item.url}>
                <Link to={item.url} className="text-sm text-sidebar-foreground/80 hover:text-white">
                  {item.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <div className="mb-3 text-xs font-bold tracking-wider text-sidebar-foreground/50 uppercase">
            Services
          </div>
          <ul className="space-y-2.5">
            {PUBLIC_UTILITY_LINKS.map((item) => (
              <li key={item.url}>
                <Link to={item.url} className="text-sm text-sidebar-foreground/80 hover:text-white">
                  {item.title}
                </Link>
              </li>
            ))}
            <li>
              <Link to={ROUTES.registerWizard} className="text-sm text-sidebar-foreground/80 hover:text-white">
                Register Your Business
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <div className="mb-3 text-xs font-bold tracking-wider text-sidebar-foreground/50 uppercase">
            Contact
          </div>
          <ul className="space-y-2.5 text-sm text-sidebar-foreground/80">
            <li className="flex items-start gap-2">
              <MapPin className="mt-0.5 size-4 shrink-0 text-sidebar-foreground/50" />
              Adama City Bureau Office, Adama, Ethiopia
            </li>
            <li className="flex items-center gap-2">
              <Phone className="size-4 shrink-0 text-sidebar-foreground/50" />
              +251 22 111 0000
            </li>
            <li className="flex items-center gap-2">
              <Mail className="size-4 shrink-0 text-sidebar-foreground/50" />
              wchuo@adama.gov.et
            </li>
            <li className="flex items-center gap-2">
              <Clock className="size-4 shrink-0 text-sidebar-foreground/50" />
              Mon–Fri, 8:00 AM – 5:00 PM
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-6 py-5 text-xs text-sidebar-foreground/60 sm:flex-row">
          <span>© {new Date().getFullYear()} Adama City Administration · {ORG_NAME}</span>
          <Link to={ROUTES.login} className="flex items-center gap-1.5 hover:text-white">
            <ShieldCheck className="size-3.5" />
            Staff Login
          </Link>
        </div>
      </div>
    </footer>
  );
}
