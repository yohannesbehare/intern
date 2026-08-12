/**
 * Role identifiers, matching the roles defined in the system SRS
 * (Section 3 — User Roles and Characteristics).
 *
 * Modeled as a string-literal union rather than a TS `enum`: it is
 * erasable (no runtime footprint), serializes cleanly to/from JSON
 * from a future backend, and is what shadcn/ui + RHF/Zod patterns
 * expect for select/option values.
 */
export type UserRole =
  | "registration_officer"
  | "bureau_officer"
  | "followup_officer"
  | "bureau_head"
  | "system_admin";

export const USER_ROLE_LABELS: Record<UserRole, string> = {
  registration_officer: "Registration Officer",
  bureau_officer: "Bureau Officer",
  followup_officer: "Follow-up Officer",
  bureau_head: "Bureau Head",
  system_admin: "System Administrator",
};

export interface AuthUser {
  id: string;
  fullName: string;
  username: string;
  email?: string;
  role: UserRole;
  office?: string;
  avatarUrl?: string;
}

export interface LoginCredentials {
  username: string;
  password: string;
}

export interface AuthContextValue {
  user: AuthUser | null;
  isAuthenticated: boolean;
  /** True while a login/logout request is in flight. */
  isLoading: boolean;
  login: (credentials: LoginCredentials) => Promise<void>;
  logout: () => void;
}
