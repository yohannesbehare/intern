import type { LucideIcon } from "lucide-react";
import { StatCard } from "@/components/common/stat-card";

export interface StatDefinition {
  icon: LucideIcon;
  label: string;
  value: number;
  suffix?: string;
  tone?: "primary" | "success" | "warning" | "danger";
}

/**
 * Thin layout wrapper around the existing `StatCard` (built in Step 1
 * for the admin dashboard) — reused as-is here to satisfy the
 * "interactive statistics" requirement without introducing a second
 * stat-card implementation.
 */
export function StatsSection({ stats, className }: { stats: StatDefinition[]; className?: string }) {
  return (
    <div className={className ?? "mx-auto grid max-w-7xl grid-cols-1 gap-5 px-6 sm:grid-cols-3"}>
      {stats.map((stat) => (
        <StatCard key={stat.label} {...stat} />
      ))}
    </div>
  );
}
