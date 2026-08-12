import { Search } from "lucide-react";
import type { RegistrationStatus } from "@/features/registrations/types";
import { REGISTRATION_STATUS_LABELS } from "@/features/registrations/types";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export type StatusFilterValue = RegistrationStatus | "all";

interface RegistrationFiltersProps {
  search: string;
  onSearchChange: (value: string) => void;
  status: StatusFilterValue;
  onStatusChange: (value: StatusFilterValue) => void;
}

export function RegistrationFilters({ search, onSearchChange, status, onStatusChange }: RegistrationFiltersProps) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
      <div className="relative flex-1">
        <Search className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search by business name, applicant, or National ID..."
          className="pl-9"
        />
      </div>
      <Select value={status} onValueChange={(v) => onStatusChange(v as StatusFilterValue)}>
        <SelectTrigger className="w-full sm:w-56">
          <SelectValue placeholder="Filter by status" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All statuses</SelectItem>
          {(Object.keys(REGISTRATION_STATUS_LABELS) as RegistrationStatus[]).map((s) => (
            <SelectItem key={s} value={s}>
              {REGISTRATION_STATUS_LABELS[s]}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
