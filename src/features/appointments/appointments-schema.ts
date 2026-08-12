import { z } from "zod";
import { OFFICES } from "@/lib/offices";

export const newAppointmentSchema = z.object({
  citizenName: z.string().min(2, "Enter the citizen's full name."),
  phone: z.string().min(9, "Enter a valid phone number."),
  serviceType: z.enum(["registration", "correction", "consultation", "training"], {
    error: "Select a service.",
  }),
  date: z.string().min(1, "Select a date."),
  time: z.string().min(1, "Select a time."),
  office: z.enum(OFFICES, { error: "Select an office." }),
});

export type NewAppointmentValues = z.infer<typeof newAppointmentSchema>;
