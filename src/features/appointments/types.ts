export type AppointmentStatus = "confirmed" | "completed" | "cancelled" | "no_show";

export type AppointmentServiceType = "registration" | "correction" | "consultation" | "training";

export const APPOINTMENT_SERVICE_LABELS: Record<AppointmentServiceType, string> = {
  registration: "MSE Registration",
  correction: "Document Correction",
  consultation: "Consultation",
  training: "Training",
};

export const APPOINTMENT_STATUS_LABELS: Record<AppointmentStatus, string> = {
  confirmed: "Confirmed",
  completed: "Completed",
  cancelled: "Cancelled",
  no_show: "No-show",
};

export interface Appointment {
  id: string;
  citizenName: string;
  phone: string;
  serviceType: AppointmentServiceType;
  date: string; // ISO date
  time: string; // "09:30"
  office: string;
  status: AppointmentStatus;
  /** Whether this was self-booked by a citizen on the public portal or entered by staff for a walk-in/phone request. */
  createdVia: "citizen_portal" | "staff";
  notes?: string;
}
