import { MoreHorizontal, CheckCircle2, XCircle, UserX } from "lucide-react";
import type { Appointment } from "@/features/appointments/types";
import { useUpdateAppointmentStatus } from "@/features/appointments/appointments-queries";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export function AppointmentStatusMenu({ appointment }: { appointment: Appointment }) {
  const { mutate, isPending } = useUpdateAppointmentStatus();

  if (appointment.status !== "confirmed") {
    return null;
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon" className="size-8" disabled={isPending} onClick={(e) => e.stopPropagation()}>
          <MoreHorizontal className="size-4" />
          <span className="sr-only">Update appointment status</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" onClick={(e) => e.stopPropagation()}>
        <DropdownMenuItem onClick={() => mutate({ id: appointment.id, status: "completed" })}>
          <CheckCircle2 />
          Mark Completed
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => mutate({ id: appointment.id, status: "no_show" })}>
          <UserX />
          Mark No-show
        </DropdownMenuItem>
        <DropdownMenuItem
          variant="destructive"
          onClick={() => mutate({ id: appointment.id, status: "cancelled" })}
        >
          <XCircle />
          Cancel Appointment
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
