/**
 * Centralized application constants.
 *
 * Route paths are defined once here and consumed everywhere else
 * (router config, sidebar nav, redirects, breadcrumbs) so a path
 * never has to be typed as a raw string more than once in the app.
 */

export const APP_NAME = "ASEMS";
export const APP_FULL_NAME = "Adama Smart Enterprise Management System";
export const ORG_NAME = "WCHUO — Job Creation and Skills Bureau";

export const ROUTES = {
  root: "/",
  login: "/login",
  dashboard: "/dashboard",
  // Admin route groups. Step 3 note: `registrations` now has a real
  // list page AND a dynamic detail route (`/registrations/:id`, built
  // via `buildRegistrationDetailRoute()` below) — every other admin
  // path below is still just a placeholder, unchanged from Step 1.
  registrations: "/registrations",
  citizens: "/citizens",
  businesses: "/businesses",
  followUps: "/follow-ups",
  transformations: "/transformations",
  appointments: "/appointments",
  reports: "/reports",
  users: "/users",
  settings: "/settings",
  unauthorized: "/unauthorized",
  notFound: "/404",

  // Citizen Portal (public, unauthenticated) — Step 2.
  // Namespaced separately from the admin paths above so nothing here
  // can ever collide with a future admin route (e.g. citizen
  // "/book-appointment" vs admin "/appointments").
  home: "/",
  about: "/about",
  services: "/services",
  registrationRequirements: "/requirements",
  registerWizard: "/register",
  bookAppointment: "/book-appointment",
  trackApplication: "/track",
  trainingPrograms: "/training",
  announcementsPublic: "/announcements",
  contact: "/contact",
} as const;

export const STORAGE_KEYS = {
  authToken: "asems.auth.token",
  authUser: "asems.auth.user",
  theme: "asems.theme",
  sidebarState: "asems.sidebar.state",
} as const;

/** Base URL for the backend API. Swapped via environment variable in each deployment. */
export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? "/api";

/** Builds the detail-page path for a specific registration, e.g. "/registrations/reg_001". */
export function buildRegistrationDetailRoute(id: string): string {
  return `${ROUTES.registrations}/${id}`;
}

/** Builds the detail-page path for a specific citizen, e.g. "/citizens/cit_001". */
export function buildCitizenDetailRoute(id: string): string {
  return `${ROUTES.citizens}/${id}`;
}
