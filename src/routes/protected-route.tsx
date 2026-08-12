import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "@/hooks/use-auth";
import { ROUTES } from "@/lib/constants";
import type { UserRole } from "@/types/auth";

interface ProtectedRouteProps {
  /** If set, only these roles may access the nested routes; others are redirected to /unauthorized. */
  allowedRoles?: UserRole[];
}

/**
 * Guards a subtree of routes behind authentication (and optionally
 * role). Unauthenticated users are redirected to /login with the
 * originally requested location preserved in state, so
 * `LoginPage` can send them back after a successful sign-in.
 */
export function ProtectedRoute({ allowedRoles }: ProtectedRouteProps) {
  const { isAuthenticated, user } = useAuth();
  const location = useLocation();

  if (!isAuthenticated) {
    return <Navigate to={ROUTES.login} state={{ from: location }} replace />;
  }

  if (allowedRoles && user && !allowedRoles.includes(user.role)) {
    return <Navigate to={ROUTES.unauthorized} replace />;
  }

  return <Outlet />;
}
