import {
  LayoutDashboard,
  FileText,
  Users,
  Building2,
  TrendingUp,
  CheckCircle2,
  CalendarDays,
  BarChart3,
  UserCog,
  Settings,
} from "lucide-react";
import { ROUTES } from "@/lib/constants";
import type { NavGroup } from "@/types/nav";

/**
 * Single source of truth for the sidebar's structure. Adding a new
 * business module later (e.g. Registrations) means adding one entry
 * here — the sidebar, active-state highlighting, and route protection
 * all consume this same config.
 *
 * The `roles` field is optional; omit it to show an item to every
 * authenticated role. See `types/nav.ts`.
 */
export const NAV_GROUPS: NavGroup[] = [
  {
    items: [{ title: "Dashboard", url: ROUTES.dashboard, icon: LayoutDashboard }],
  },
  {
    label: "Registration",
    items: [
      { title: "Registrations", url: ROUTES.registrations, icon: FileText },
      { title: "Citizens", url: ROUTES.citizens, icon: Users },
      { title: "Businesses", url: ROUTES.businesses, icon: Building2 },
    ],
  },
  {
    label: "Monitoring",
    items: [
      { title: "Follow-up", url: ROUTES.followUps, icon: TrendingUp },
      { title: "Transformation", url: ROUTES.transformations, icon: CheckCircle2 },
      { title: "Appointments", url: ROUTES.appointments, icon: CalendarDays },
    ],
  },
  {
    label: "Insights",
    items: [{ title: "Reports", url: ROUTES.reports, icon: BarChart3 }],
  },
  {
    label: "Administration",
    items: [
      { title: "Users", url: ROUTES.users, icon: UserCog, roles: ["system_admin", "bureau_head"] },
      { title: "Settings", url: ROUTES.settings, icon: Settings },
    ],
  },
];
