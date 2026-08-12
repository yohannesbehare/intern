import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import {
  fetchAppointments,
  createAppointment,
  updateAppointmentStatus,
} from "@/features/appointments/appointments-api";
import { APPOINTMENT_STATUS_LABELS } from "@/features/appointments/types";

export const appointmentsKeys = {
  all: ["appointments"] as const,
};

export function useAppointments() {
  return useQuery({
    queryKey: appointmentsKeys.all,
    queryFn: fetchAppointments,
  });
}

/** Used by both the Citizen Portal's booking flow and the admin "new appointment" action. */
export function useCreateAppointment() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createAppointment,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: appointmentsKeys.all });
    },
  });
}

export function useUpdateAppointmentStatus() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: updateAppointmentStatus,
    onSuccess: (updated) => {
      queryClient.invalidateQueries({ queryKey: appointmentsKeys.all });
      toast.success(`Appointment marked as ${APPOINTMENT_STATUS_LABELS[updated.status].toLowerCase()}.`);
    },
    onError: () => {
      toast.error("Couldn't update the appointment. Please try again.");
    },
  });
}
