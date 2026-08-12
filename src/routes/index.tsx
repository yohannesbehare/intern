import { createBrowserRouter } from "react-router-dom";
import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { AuthLayout } from "@/components/layout/auth-layout";
import { PublicLayout } from "@/components/layout/public-layout";
import { ProtectedRoute } from "@/routes/protected-route";
import { PublicOnlyRoute } from "@/routes/public-only-route";
import { lazyPage } from "@/routes/lazy-page";
import { ROUTES } from "@/lib/constants";

/**
 * Central route table.
 *
 * Structure:
 *  - `/`, `/about`, ...   Citizen Portal (public) -> PublicLayout -> page
 *  - `/login`             PublicOnlyRoute -> AuthLayout -> LoginPage
 *  - `/dashboard`, etc.   ProtectedRoute -> DashboardLayout -> page (admin)
 *  - `/unauthorized`      standalone (no layout chrome, on purpose)
 *  - `*`                  404
 *
 * Step 2 note: `/` now serves the Citizen Portal home page directly
 * (previously it redirected straight to `/dashboard`, since only the
 * admin shell existed). Admin staff reach the dashboard via the
 * "Staff Login" link in the portal footer -> `/login` -> `/dashboard`,
 * unchanged from Step 1.
 *
 * Admin feature routes (Registrations, Citizens, Businesses, ...) are
 * still intentionally NOT added yet — see Step 1's note, unchanged.
 */
export const router = createBrowserRouter([
  {
    element: <PublicLayout />,
    children: [
      { path: ROUTES.home, element: lazyPage(() => import("@/pages/citizen/home-page")) },
      { path: ROUTES.about, element: lazyPage(() => import("@/pages/citizen/about-page")) },
      { path: ROUTES.services, element: lazyPage(() => import("@/pages/citizen/services-page")) },
      {
        path: ROUTES.registrationRequirements,
        element: lazyPage(() => import("@/pages/citizen/requirements-page")),
      },
      { path: ROUTES.registerWizard, element: lazyPage(() => import("@/pages/citizen/register-wizard-page")) },
      { path: ROUTES.bookAppointment, element: lazyPage(() => import("@/pages/citizen/book-appointment-page")) },
      { path: ROUTES.trackApplication, element: lazyPage(() => import("@/pages/citizen/track-application-page")) },
      { path: ROUTES.trainingPrograms, element: lazyPage(() => import("@/pages/citizen/training-page")) },
      { path: ROUTES.announcementsPublic, element: lazyPage(() => import("@/pages/citizen/announcements-page")) },
      { path: ROUTES.contact, element: lazyPage(() => import("@/pages/citizen/contact-page")) },
    ],
  },
  {
    element: <PublicOnlyRoute />,
    children: [
      {
        element: <AuthLayout />,
        children: [{ path: ROUTES.login, element: lazyPage(() => import("@/pages/auth/login-page")) }],
      },
    ],
  },
  {
    element: <ProtectedRoute />,
    children: [
      {
        element: <DashboardLayout />,
        children: [
          { path: ROUTES.dashboard, element: lazyPage(() => import("@/pages/dashboard/dashboard-page")) },
          {
            path: ROUTES.registrations,
            element: lazyPage(() => import("@/pages/admin/registrations/registrations-list-page")),
          },
          {
            path: `${ROUTES.registrations}/:id`,
            element: lazyPage(() => import("@/pages/admin/registrations/registration-detail-page")),
          },
          {
            path: ROUTES.citizens,
            element: lazyPage(() => import("@/pages/admin/citizens/citizens-list-page")),
          },
          {
            path: `${ROUTES.citizens}/:id`,
            element: lazyPage(() => import("@/pages/admin/citizens/citizen-detail-page")),
          },
          {
            path: ROUTES.appointments,
            element: lazyPage(() => import("@/pages/admin/appointments/appointments-list-page")),
          },
          {
            path: ROUTES.settings,
            element: lazyPage(() => import("@/pages/admin/settings/settings-page")),
          },
          {
            // Users is the first route to actually exercise role-gating:
            // nested inside the already-authenticated group, restricted
            // further to system_admin/bureau_head, matching the sidebar
            // visibility rule in nav-config.ts. Anyone else navigating
            // directly to /users is redirected to /unauthorized.
            element: <ProtectedRoute allowedRoles={["system_admin", "bureau_head"]} />,
            children: [
              {
                path: ROUTES.users,
                element: lazyPage(() => import("@/pages/admin/users/users-list-page")),
              },
            ],
          },
        ],
      },
    ],
  },
  {
    path: ROUTES.unauthorized,
    element: lazyPage(() => import("@/pages/errors/unauthorized-page")),
  },
  {
    path: "*",
    element: lazyPage(() => import("@/pages/errors/not-found-page")),
  },
]);
