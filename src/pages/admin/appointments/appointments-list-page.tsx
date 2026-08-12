import { useMemo, useState } from "react";
import { isToday, isFuture, parseISO } from "date-fns";
import { CalendarDays, Clock, CheckCircle2, XCircle } from "lucide-react";
import { useAppointments } from "@/features/appointments/appointments-queries";
import {
  AppointmentFilters,
  type AppointmentStatusFilter,
} from "@/features/appointments/components/appointment-filters";
import { AppointmentsTable } from "@/features/appointments/components/appointments-table";
import { NewAppointmentDialog } from "@/features/appointments/components/new-appointment-dialog";
import { PageHeader } from "@/components/common/page-header";
import { StatCard } from "@/components/common/stat-card";
import { Skeleton } from "@/components/ui/skeleton";

export default function AppointmentsListPage() {
  const { data: appointments, isLoading } = useAppointments();
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState<AppointmentStatusFilter>("all");

  const filtered = useMemo(() => {
    if (!appointments) return [];
    const q = search.trim().toLowerCase();
    return appointments.filter((a) => {
      const matchesStatus = status === "all" || a.status === status;
      const matchesSearch = !q || a.citizenName.toLowerCase().includes(q) || a.phone.includes(q);
      return matchesStatus && matchesSearch;
    });
  }, [appointments, search, status]);

  const counts = useMemo(() => {
    const all = appointments ?? [];
    return {
      today: all.filter((a) => a.status === "confirmed" && isToday(parseISO(a.date))).length,
      upcoming: all.filter((a) => a.status === "confirmed" && isFuture(parseISO(a.date))).length,
      completed: all.filter((a) => a.status === "completed").length,
      cancelledOrNoShow: all.filter((a) => a.status === "cancelled" || a.status === "no_show").length,
    };
  }, [appointments]);

  return (
    <div>
      <PageHeader
        title="Appointments"
        description="Appointments booked from the Citizen Portal and by staff for walk-in or phone requests."
        actions={<NewAppointmentDialog />}
      />

      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard icon={Clock} label="Today's Appointments" value={counts.today} tone="primary" loading={isLoading} />
        <StatCard icon={CalendarDays} label="Upcoming" value={counts.upcoming} tone="warning" loading={isLoading} />
        <StatCard icon={CheckCircle2} label="Completed" value={counts.completed} tone="success" loading={isLoading} />
        <StatCard icon={XCircle} label="Cancelled / No-show" value={counts.cancelledOrNoShow} tone="danger" loading={isLoading} />
      </div>

      <div className="mb-4">
        <AppointmentFilters search={search} onSearchChange={setSearch} status={status} onStatusChange={setStatus} />
      </div>

      {isLoading ? (
        <div className="space-y-2">
          {Array.from({ length: 5 }).map((_, i) => (
            <Skeleton key={i} className="h-14 w-full" />
          ))}
        </div>
      ) : (
        <AppointmentsTable appointments={filtered} />
      )}
    </div>
  );
}
