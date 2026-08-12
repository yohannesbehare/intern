import { z } from "zod";

export const contactSchema = z.object({
  fullName: z.string().min(2, "Enter your full name."),
  email: z.email("Enter a valid email address."),
  phone: z.string().min(9, "Enter a valid phone number.").optional().or(z.literal("")),
  subject: z.string().min(3, "Enter a subject."),
  message: z.string().min(10, "Please provide a few more details (at least 10 characters)."),
});

export type ContactFormValues = z.infer<typeof contactSchema>;
