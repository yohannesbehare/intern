import { format, parseISO } from "date-fns";
import type { Registration, BusinessSector } from "@/features/registrations/types";

/**
 * Pure aggregation functions over real `Registration` records — no
 * mock/placeholder numbers. As more modules (Follow-up,
 * Transformation) come online, their real data feeds into this same
 * dashboard rather than replacing fabricated numbers with different
 * fabricated numbers.
 */

export interface MonthlyTrendPoint {
  month: string; // e.g. "Mar 2026"
  count: number;
}

export function computeMonthlyTrend(registrations: Registration[]): MonthlyTrendPoint[] {
  const buckets = new Map<string, number>();
  for (const r of registrations) {
    const key = format(parseISO(r.submittedDate), "MMM yyyy");
    buckets.set(key, (buckets.get(key) ?? 0) + 1);
  }
  return Array.from(buckets.entries())
    .map(([month, count]) => ({ month, count, sortKey: new Date(month).getTime() }))
    .sort((a, b) => a.sortKey - b.sortKey)
    .map(({ month, count }) => ({ month, count }));
}

export interface SectorDistributionPoint {
  sector: BusinessSector;
  count: number;
}

export function computeSectorDistribution(registrations: Registration[]): SectorDistributionPoint[] {
  const buckets = new Map<BusinessSector, number>();
  for (const r of registrations) {
    buckets.set(r.sector, (buckets.get(r.sector) ?? 0) + 1);
  }
  return Array.from(buckets.entries()).map(([sector, count]) => ({ sector, count }));
}

export interface ActivityEntry {
  id: string;
  businessName: string;
  reviewedBy: string;
  reviewedDate: string;
  status: Registration["status"];
}

/** Most recent decisions across all registrations, newest first. */
export function computeRecentActivity(registrations: Registration[], limit = 6): ActivityEntry[] {
  return registrations
    .filter((r) => r.reviewedBy && r.reviewedDate)
    .sort((a, b) => (b.reviewedDate! > a.reviewedDate! ? 1 : -1))
    .slice(0, limit)
    .map((r) => ({
      id: r.id,
      businessName: r.businessName,
      reviewedBy: r.reviewedBy!,
      reviewedDate: r.reviewedDate!,
      status: r.status,
    }));
}
