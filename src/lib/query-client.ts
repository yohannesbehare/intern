import { QueryClient } from "@tanstack/react-query";
import { ApiError } from "@/lib/api-client";

/**
 * A single QueryClient instance shared by the whole app.
 *
 * Defaults are tuned for an internal government admin tool rather than
 * a public consumer app: data changes at human speed (an officer
 * approving a registration), so we don't need aggressive polling, but
 * we do want automatic retry/backoff for flaky office network
 * conditions (see SRS NFR-9 — offline tolerance).
 */
export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 60 * 1000, // 1 minute
      gcTime: 10 * 60 * 1000, // 10 minutes
      refetchOnWindowFocus: false,
      // Disabled globally after a confirmed, reproduced bug: TanStack
      // Query's default structural-sharing diff can fail to detect a
      // real change between refetches when list items have variable
      // optional-key shapes (e.g. some `Appointment`/`Registration`
      // records have an optional `notes`/`decisionReason` field
      // present, others don't) — the query's `data` reference stayed
      // frozen on stale content after a mutation + invalidateQueries,
      // even though the underlying fetch genuinely returned updated
      // data (verified directly). Root-caused via a debug trace
      // rather than assumed; see the Step 3 README section on the
      // Appointments module for the full repro. The perf/reference-
      // stability benefit structural sharing normally provides isn't
      // worth this correctness risk at our current data scale.
      structuralSharing: false,
      retry: (failureCount, error) => {
        // Never retry on 4xx (client/auth errors) — only on network
        // failures or 5xx, and only up to twice.
        if (error instanceof ApiError && error.status >= 400 && error.status < 500) {
          return false;
        }
        return failureCount < 2;
      },
    },
    mutations: {
      retry: false,
    },
  },
});
