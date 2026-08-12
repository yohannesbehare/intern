import { API_BASE_URL, STORAGE_KEYS } from "@/lib/constants";

/**
 * Normalized error shape thrown by `apiFetch`. Every consumer (React
 * Query hooks, form submit handlers) can rely on this shape instead
 * of handling raw fetch/Response errors individually.
 */
export class ApiError extends Error {
  status: number;
  details?: unknown;

  constructor(message: string, status: number, details?: unknown) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.details = details;
  }
}

interface ApiFetchOptions extends Omit<RequestInit, "body"> {
  body?: unknown;
  /** Skip attaching the Authorization header (e.g. for the login request itself). */
  skipAuth?: boolean;
}

function getStoredToken(): string | null {
  try {
    return localStorage.getItem(STORAGE_KEYS.authToken);
  } catch {
    return null;
  }
}

/**
 * Thin wrapper around `fetch` used by every feature module's API layer.
 *
 * This is intentionally framework-agnostic (no React here) so it can be
 * called from TanStack Query `queryFn`/`mutationFn`, from route loaders,
 * or from plain utility functions.
 *
 * NOTE: This project has no backend wired up yet. Once the API exists,
 * only this file and `VITE_API_BASE_URL` need to change — feature code
 * built on top of `apiFetch` does not.
 */
export async function apiFetch<TResponse>(
  path: string,
  options: ApiFetchOptions = {},
): Promise<TResponse> {
  const { body, skipAuth, headers, ...rest } = options;

  const finalHeaders = new Headers(headers);
  finalHeaders.set("Content-Type", "application/json");

  if (!skipAuth) {
    const token = getStoredToken();
    if (token) {
      finalHeaders.set("Authorization", `Bearer ${token}`);
    }
  }

  let response: Response;
  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      ...rest,
      headers: finalHeaders,
      body: body !== undefined ? JSON.stringify(body) : undefined,
    });
  } catch {
    throw new ApiError("Network error — please check your connection.", 0);
  }

  if (!response.ok) {
    let details: unknown;
    try {
      details = await response.json();
    } catch {
      details = undefined;
    }
    const message =
      (details as { message?: string } | undefined)?.message ??
      `Request failed with status ${response.status}`;
    throw new ApiError(message, response.status, details);
  }

  if (response.status === 204) {
    return undefined as TResponse;
  }

  return (await response.json()) as TResponse;
}
