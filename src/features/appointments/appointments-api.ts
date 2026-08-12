import { _getAll, _create, _updateStatus } from "@/features/appointments/mock-data";
import type { Appointment, AppointmentStatus } from "@/features/appointments/types";

export function fetchAppointments(): Promise<Appointment[]> {
  return _getAll();
}

export type CreateAppointmentInput = Omit<Appointment, "id" | "status">;

export function createAppointment(input: CreateAppointmentInput): Promise<Appointment> {
  return _create(input);
}

export interface UpdateStatusInput {
  id: string;
  status: AppointmentStatus;
  notes?: string;
}

export function updateAppointmentStatus(input: UpdateStatusInput): Promise<Appointment> {
  return _updateStatus(input.id, input.status, input.notes);
}
