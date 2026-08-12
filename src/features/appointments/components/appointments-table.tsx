import { CalendarDays, Sparkles } from "lucide-react";
import type { Appointment } from "@/features/appointments/types";
import { APPOINTMENT_SERVICE_LABELS, APPOINTMENT_STATUS_LABELS } from "@/features/appointments/types";
import { APPOINTMENT_STATUS_TONE } from "@/features/appointments/status-tone";
import { AppointmentStatusMenu } from "@/features/appointments/components/appointment-status-menu";
import { StatusBadge } from "@/components/common/status-badge";
import { EmptyState } from "@/components/common/empty-state";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

export function AppointmentsTable({ appointments }: { appointments: Appointment[] }) {
  if (appointments.length === 0) {
    return (
      <EmptyState
        icon={CalendarDays}
        title="No appointments match your filters"
        description="Try adjusting the search term or status filter."
      />
    );
  }

  return (
    <div className="overflow-hidden rounded-xl border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Citizen</TableHead>
            <TableHead className="hidden sm:table-cell">Service</TableHead>
            <TableHead>Date &amp; Time</TableHead>
            <TableHead className="hidden md:table-cell">Office</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="w-10" />
          </TableRow>
        </TableHeader>
        <TableBody>
          {appointments.map((a) => (
            <TableRow key={a.id}>
              <TableCell>
                <div className="text-sm font-medium text-foreground">{a.citizenName}</div>
                <div className="font-identifier text-xs text-muted-foreground">{a.id} · {a.phone}</div>
              </TableCell>
              <TableCell className="hidden sm:table-cell">
                <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                  {a.createdVia === "citizen_portal" ? (
                    <span title="Booked by the citizen online">
                      <Sparkles className="size-3.5 text-primary" />
                    </span>
                  ) : null}
                  {APPOINTMENT_SERVICE_LABELS[a.serviceType]}
                </div>
              </TableCell>
              <TableCell>
                <div className="font-identifier text-sm text-foreground">
                  {new Date(a.date).toLocaleDateString("en-US", { month: "short", day: "numeric" })} · {a.time}
                </div>
              </TableCell>
              <TableCell className="hidden text-sm text-muted-foreground md:table-cell">{a.office}</TableCell>
              <TableCell>
                <StatusBadge label={APPOINTMENT_STATUS_LABELS[a.status]} tone={APPOINTMENT_STATUS_TONE[a.status]} />
              </TableCell>
              <TableCell>
                <AppointmentStatusMenu appointment={a} />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
