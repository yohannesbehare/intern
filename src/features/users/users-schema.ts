import { z } from "zod";
import { OFFICES } from "@/lib/offices";

const USER_ROLES = ["registration_officer", "bureau_officer", "followup_officer", "bureau_head", "system_admin"] as const;

export const newUserSchema = z.object({
  fullName: z.string().min(2, "Enter the staff member's full name."),
  username: z
    .string()
    .min(3, "Username must be at least 3 characters.")
    .regex(/^[a-z0-9._-]+$/i, "Username can only contain letters, numbers, dots, dashes, and underscores."),
  email: z.email("Enter a valid email address."),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters.")
    .regex(/[A-Za-z]/, "Password must include at least one letter.")
    .regex(/[0-9]/, "Password must include at least one number."),
  role: z.enum(USER_ROLES, { error: "Select a role." }),
  office: z.enum(OFFICES, { error: "Select an office." }),
});

export type NewUserValues = z.infer<typeof newUserSchema>;
