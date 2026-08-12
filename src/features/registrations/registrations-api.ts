import { _getAll, _getById, _decide } from "@/features/registrations/mock-data";
import { ApiError } from "@/lib/api-client";
import type { Registration, RegistrationStatus } from "@/features/registrations/types";

/**
 * API layer for the Registrations module, following the pattern
 * documented in `src/features/README.md`.
 *
 * Every function here is written the way it would look calling a real
 * backend through `apiFetch()` — the only reason it doesn't yet is
 * that there's no backend to call. When one exists, only the
 * function bodies below change (e.g. `_getAll()` becomes
 * `apiFetch<Registration[]>("/registrations")`); `registrations-queries.ts`
 * and every component consuming these hooks stay exactly the same.
 */

export function fetchRegistrations(): Promise<Registration[]> {
  return _getAll();
}

/**
 * Used by the Citizens module to show a citizen's linked
 * registrations on their profile page. Filtering client-side over
 * the full list is fine at mock/demo scale; a real backend would
 * expose this as its own indexed query (e.g. `GET
 * /registrations?nationalId=...`), which is what this function's
 * body would become — its signature and return shape wouldn't change.
 */
export async function fetchRegistrationsByNationalId(nationalId: string): Promise<Registration[]> {
  const all = await _getAll();
  return all.filter((r) => r.nationalId === nationalId);
}

export async function fetchRegistrationById(id: string): Promise<Registration> {
  const record = await _getById(id);
  if (!record) {
    // A real backend would return HTTP 404 here; ApiError's status
    // is what tells the shared query-client (lib/query-client.ts) not
    // to retry a genuinely-missing record. Throwing a plain Error
    // instead would fall through to the default retry policy and the
    // not-found state would take several extra seconds to appear.
    throw new ApiError(`Registration ${id} not found.`, 404);
  }
  return record;
}

export interface DecisionInput {
  id: string;
  decision: Extract<RegistrationStatus, "approved" | "rejected" | "returned">;
  reason?: string;
  reviewerName: string;
}

export function submitDecision(input: DecisionInput): Promise<Registration> {
  return _decide(input.id, input.decision, input.reason, input.reviewerName);
}
