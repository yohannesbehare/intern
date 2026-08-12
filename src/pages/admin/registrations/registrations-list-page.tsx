import { useMemo, useState } from "react";
import { FileText, Clock, CheckCircle2, XCircle } from "lucide-react";
import { useRegistrations } from "@/features/registrations/registrations-queries";
import {
  RegistrationFilters,
  type StatusFilterValue,
} from "@/features/registrations/components/registration-filters";
import { RegistrationsTable } from "@/features/registrations/components/registrations-table";
import { PageHeader } from "@/components/common/page-header";
import { StatCard } from "@/components/common/stat-card";
import { Skeleton } from "@/components/ui/skeleton";

export default function RegistrationsListPage() {
  const { data: registrations, isLoading } = useRegistrations();
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState<StatusFilterValue>("all");

  const filtered = useMemo(() => {
    if (!registrations) return [];
    const q = search.trim().toLowerCase();
    return registrations.filter((r) => {
      const matchesStatus = status === "all" || r.status === status;
      const matchesSearch =
        !q ||
        r.businessName.toLowerCase().includes(q) ||
        r.ownerName.toLowerCase().includes(q) ||
        r.nationalId.includes(q);
      return matchesStatus && matchesSearch;
    });
  }, [registrations, search, status]);

  const counts = useMemo(() => {
    const all = registrations ?? [];
    return {
      total: all.length,
      pending: all.filter((r) => r.status === "pending_review").length,
      approved: all.filter((r) => r.status === "approved").length,
      rejected: all.filter((r) => r.status === "rejected" || r.status === "returned").length,
    };
  }, [registrations]);

  return (
    <div>
      <PageHeader
        title="MSE Registration Management"
        description="Review, approve, or return submitted business registrations."
      />

      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard icon={FileText} label="Total Applications" value={counts.total} tone="primary" loading={isLoading} />
        <StatCard icon={Clock} label="Pending Review" value={counts.pending} tone="warning" loading={isLoading} />
        <StatCard icon={CheckCircle2} label="Approved" value={counts.approved} tone="success" loading={isLoading} />
        <StatCard icon={XCircle} label="Rejected / Returned" value={counts.rejected} tone="danger" loading={isLoading} />
      </div>

      <div className="mb-4">
        <RegistrationFilters search={search} onSearchChange={setSearch} status={status} onStatusChange={setStatus} />
      </div>

      {isLoading ? (
        <div className="space-y-2">
          {Array.from({ length: 5 }).map((_, i) => (
            <Skeleton key={i} className="h-14 w-full" />
          ))}
        </div>
      ) : (
        <RegistrationsTable registrations={filtered} />
      )}
    </div>
  );
}
