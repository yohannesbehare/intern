import type { LucideIcon } from "lucide-react";
import type { UserRole } from "@/types/auth";

export interface NavItem {
  title: string;
  url: string;
  icon: LucideIcon;
  /** If set, only these roles will see this item in the sidebar. Omit to show to everyone. */
  roles?: UserRole[];
  badge?: string | number;
}

export interface NavGroup {
  label?: string;
  items: NavItem[];
}
