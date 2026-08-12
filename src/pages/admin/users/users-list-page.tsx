import { useMemo, useState } from "react";
import { Users as UsersIcon, ShieldCheck, UserX } from "lucide-react";
import { useUsers } from "@/features/users/users-queries";
import { UsersTable } from "@/features/users/components/users-table";
import { NewUserDialog } from "@/features/users/components/new-user-dialog";
import { UserSearch } from "@/features/users/components/user-search";
import { PageHeader } from "@/components/common/page-header";
import { StatCard } from "@/components/common/stat-card";
import { Skeleton } from "@/components/ui/skeleton";

export default function UsersListPage() {
  const { data: users, isLoading } = useUsers();
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    if (!users) return [];
    const q = search.trim().toLowerCase();
    if (!q) return users;
    return users.filter((u) => u.fullName.toLowerCase().includes(q) || u.username.toLowerCase().includes(q));
  }, [users, search]);

  const counts = useMemo(() => {
    const all = users ?? [];
    return {
      total: all.length,
      active: all.filter((u) => u.isActive).length,
      admins: all.filter((u) => u.role === "system_admin").length,
      inactive: all.filter((u) => !u.isActive).length,
    };
  }, [users]);

  return (
    <div>
      <PageHeader
        title="User Management"
        description="Manage staff accounts and roles across WCHUO offices."
        actions={<NewUserDialog />}
      />

      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard icon={UsersIcon} label="Total Accounts" value={counts.total} tone="primary" loading={isLoading} />
        <StatCard icon={ShieldCheck} label="Active" value={counts.active} tone="success" loading={isLoading} />
        <StatCard icon={ShieldCheck} label="Administrators" value={counts.admins} tone="warning" loading={isLoading} />
        <StatCard icon={UserX} label="Inactive" value={counts.inactive} tone="danger" loading={isLoading} />
      </div>

      <div className="mb-4">
        <UserSearch value={search} onChange={setSearch} />
      </div>

      {isLoading ? (
        <div className="space-y-2">
          {Array.from({ length: 5 }).map((_, i) => (
            <Skeleton key={i} className="h-14 w-full" />
          ))}
        </div>
      ) : (
        <UsersTable users={filtered} />
      )}
    </div>
  );
}
