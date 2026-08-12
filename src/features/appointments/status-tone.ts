import type { AppointmentStatus } from "@/features/appointments/types";
import type { StatusTone } from "@/components/common/status-badge";

export const APPOINTMENT_STATUS_TONE: Record<AppointmentStatus, StatusTone> = {
  confirmed: "info",
  completed: "success",
  cancelled: "neutral",
  no_show: "danger",
};
