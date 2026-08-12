import type { AuthUser } from "@/types/auth";

/**
 * A user account as managed from the admin Users page. Extends the
 * `AuthUser` shape used throughout the auth system (see
 * `types/auth.ts`) with the fields only an administrator needs to
 * see: whether the account is active, and (mock-only) its password.
 *
 * IMPORTANT: `password` is stored and compared in plain text here
 * because this whole app has no backend yet — see the note in
 * `mock-data.ts`. A real backend must hash passwords (e.g. bcrypt)
 * per SRS NFR-3 and never return them from any API response.
 */
export interface ManagedUser extends AuthUser {
  isActive: boolean;
  password: string;
  createdDate: string; // ISO date
}

export type NewManagedUser = Omit<ManagedUser, "id" | "isActive" | "createdDate">;
