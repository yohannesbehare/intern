import { FileText, FileEdit, MessageCircle, GraduationCap, type LucideIcon } from "lucide-react";

export interface AppointmentServiceOption {
  id: string;
  title: string;
  icon: LucideIcon;
  description: string;
}

export const APPOINTMENT_SERVICES: AppointmentServiceOption[] = [
  { id: "registration", title: "MSE Registration", icon: FileText, description: "In-person registration support" },
  { id: "correction", title: "Document Correction", icon: FileEdit, description: "Fix an existing application" },
  { id: "consultation", title: "Consultation", icon: MessageCircle, description: "Talk to a Bureau Officer" },
  { id: "training", title: "Training", icon: GraduationCap, description: "Reserve a training seat" },
];

export interface TimeSlot {
  time: string;
  available: boolean;
}

/** Deterministic mock time slots — every third slot shown as full, for demo purposes. */
export function generateTimeSlots(): TimeSlot[] {
  const slots = ["09:00", "09:30", "10:00", "10:30", "11:00", "11:30", "14:00", "14:30", "15:00", "15:30"];
  return slots.map((time, i) => ({ time, available: i % 3 !== 2 }));
}
