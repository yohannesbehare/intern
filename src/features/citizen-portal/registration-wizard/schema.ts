import { z } from "zod";
import type { Control, UseFormReturn } from "react-hook-form";

export const BUSINESS_SECTORS = ["Manufacturing", "Service", "Trade", "Construction"] as const;

/**
 * A number field bound to a text `<input type="number">`.
 *
 * Kept as a `string` in BOTH the input and output type (no
 * `.transform()`/`.pipe()` to a `number`): shadcn/ui's `<FormField>`
 * wrapper (built on RHF's `Controller`) assumes a resolver whose
 * input and output types are identical, and doesn't support RHF's
 * separate `TTransformedValues` generic used by transform-based
 * resolvers. Numeric validation still happens here via `.refine()`
 * on the string; the string -> number conversion happens once, at
 * submit time, in `registration-wizard.tsx`.
 */
function numberField(label: string, options: { min?: number; max?: number; int?: boolean } = {}) {
  return z
    .string()
    .min(1, `${label} is required.`)
    .refine((val) => !Number.isNaN(Number(val)), `${label} must be a number.`)
    .refine((val) => !options.int || Number.isInteger(Number(val)), `${label} must be a whole number.`)
    .refine(
      (val) => options.min === undefined || Number(val) >= options.min,
      `${label} is below the minimum allowed value.`,
    )
    .refine(
      (val) => options.max === undefined || Number(val) <= options.max,
      `${label} is above the maximum allowed value.`,
    );
}

export const registrationSchema = z.object({
  // Step 1 — Personal Information
  nationalId: z
    .string()
    .min(8, "National ID must be at least 8 characters.")
    .max(20, "National ID looks too long — please check for typos."),
  fullName: z.string().min(2, "Enter your full legal name."),
  age: numberField("Age", { min: 18, max: 120, int: true }),
  location: z.string().min(2, "Enter your sub-city and kebele."),
  phone: z
    .string()
    .min(9, "Enter a valid phone number.")
    .regex(/^[0-9+\s-]+$/, "Phone number can only contain digits, spaces, + and -."),

  // Step 2 — Business Information
  businessName: z.string().min(2, "Enter your business name."),
  sector: z.enum(BUSINESS_SECTORS, { error: "Select a business sector." }),
  bizLocation: z.string().min(2, "Enter the business location."),
  capital: numberField("Capital", { min: 0 }),
  employees: numberField("Employee count", { min: 0, int: true }),

  // Step 3 — Documents (simulated upload)
  idDocUploaded: z.boolean().refine((val) => val === true, {
    error: "Please upload a scan of your National ID.",
  }),
  bizDocUploaded: z.boolean().refine((val) => val === true, {
    error: "Please upload your business documents.",
  }),
});

export type RegistrationFormValues = z.infer<typeof registrationSchema>;

/**
 * Shared `Control`/`UseFormReturn` aliases so every step component
 * imports the exact same type instead of re-declaring it.
 */
export type RegistrationFormControl = Control<RegistrationFormValues>;
export type RegistrationForm = UseFormReturn<RegistrationFormValues>;

/** Field names validated at each wizard step, used with RHF's trigger(). */
export const STEP_FIELDS: Record<number, (keyof RegistrationFormValues)[]> = {
  1: ["nationalId", "fullName", "age", "location", "phone"],
  2: ["businessName", "sector", "bizLocation", "capital", "employees"],
  3: ["idDocUploaded", "bizDocUploaded"],
};

export const DUPLICATE_TEST_NATIONAL_ID = "1234567890123";
