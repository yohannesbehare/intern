import { _findByCredentials } from "@/features/users/mock-data";
import type { AuthUser } from "@/types/auth";

/**
 * Mock authentication used until the backend auth endpoint exists.
 *
 * IMPORTANT: This is a development stand-in only. `AuthProvider`
 * (see `src/context/auth-context.tsx`) is written so that swapping
 * this module for real calls to `apiFetch("/auth/login", ...)` is a
 * one-file change — no consumer of `useAuth()` needs to change.
 *
 * As of the Users module, this file no longer holds its own separate
 * list of valid logins — it checks credentials against
 * `features/users/mock-data.ts`, the same store the admin Users page
 * manages. Creating (or deactivating) a user account there takes
 * effect here immediately, the same session, with no separate step —
 * exactly the property the earlier Appointments work established for
 * the citizen-booking / admin-management connection.
 */
export function findMockUser(username: string, password: string): AuthUser | null {
  const match = _findByCredentials(username, password);
  if (!match) return null;
  // Strip the mock password field before it ever reaches AuthContext/localStorage.
  const { password: _password, isActive: _isActive, createdDate: _createdDate, ...authUser } = match;
  return authUser;
}
