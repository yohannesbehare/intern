import { Search } from "lucide-react";
import type { AppointmentStatus } from "@/features/appointments/types";
import { APPOINTMENT_STATUS_LABELS } from "@/features/appointments/types";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export type AppointmentStatusFilter = AppointmentStatus | "all";

interface AppointmentFiltersProps {
  search: string;
  onSearchChange: (value: string) => void;
  status: AppointmentStatusFilter;
  onStatusChange: (value: AppointmentStatusFilter) => void;
}

export function AppointmentFilters({ search, onSearchChange, status, onStatusChange }: AppointmentFiltersProps) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
      <div className="relative flex-1">
        <Search className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search by citizen name or phone..."
          className="pl-9"
        />
      </div>
      <Select value={status} onValueChange={(v) => onStatusChange(v as AppointmentStatusFilter)}>
        <SelectTrigger className="w-full sm:w-56">
          <SelectValue placeholder="Filter by status" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All statuses</SelectItem>
          {(Object.keys(APPOINTMENT_STATUS_LABELS) as AppointmentStatus[]).map((s) => (
            <SelectItem key={s} value={s}>
              {APPOINTMENT_STATUS_LABELS[s]}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
