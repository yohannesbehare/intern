import { useMemo, useState } from "react";
import { Users } from "lucide-react";
import { useCitizens } from "@/features/citizens/citizens-queries";
import { CitizenSearch } from "@/features/citizens/components/citizen-search";
import { CitizensTable } from "@/features/citizens/components/citizens-table";
import { PageHeader } from "@/components/common/page-header";
import { StatCard } from "@/components/common/stat-card";
import { Skeleton } from "@/components/ui/skeleton";

export default function CitizensListPage() {
  const { data: citizens, isLoading } = useCitizens();
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    if (!citizens) return [];
    const q = search.trim().toLowerCase();
    if (!q) return citizens;
    return citizens.filter(
      (c) =>
        c.fullName.toLowerCase().includes(q) ||
        c.nationalId.includes(q) ||
        c.phone.replace(/\s/g, "").includes(q.replace(/\s/g, "")),
    );
  }, [citizens, search]);

  return (
    <div>
      <PageHeader
        title="Citizen Management"
        description="Search citizens by National ID, name, or phone number and view their registration history."
      />

      <div className="mb-6 max-w-xs">
        <StatCard icon={Users} label="Total Citizens" value={citizens?.length ?? 0} tone="primary" loading={isLoading} />
      </div>

      <div className="mb-4 max-w-md">
        <CitizenSearch value={search} onChange={setSearch} />
      </div>

      {isLoading ? (
        <div className="space-y-2">
          {Array.from({ length: 5 }).map((_, i) => (
            <Skeleton key={i} className="h-14 w-full" />
          ))}
        </div>
      ) : (
        <CitizensTable citizens={filtered} />
      )}
    </div>
  );
}
