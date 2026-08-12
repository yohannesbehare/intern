import { Outlet } from "react-router-dom";
import { ORG_NAME } from "@/lib/constants";

/**
 * Layout for unauthenticated routes (login, forgot-password, etc.).
 * Deliberately restrained — a dark radial gradient rather than a
 * photograph, per the admin surface's "no decorative imagery" rule
 * established in the visual design spec.
 */
export function AuthLayout() {
  return (
    <div
      className="flex min-h-svh items-center justify-center px-6"
      style={{
        background:
          "radial-gradient(1200px 600px at 50% -10%, #1E3A6E 0%, var(--sidebar) 55%, #060B16 100%)",
      }}
    >
      <div className="w-full max-w-sm">
        <div className="mb-8 flex flex-col items-center text-center">
          <div className="mb-4 flex size-14 items-center justify-center rounded-2xl bg-primary text-primary-foreground">
            <svg viewBox="0 0 24 24" className="size-7" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 21h18" />
              <path d="M6 21V7l6-4 6 4v14" />
              <path d="M9 9h1" />
              <path d="M9 13h1" />
              <path d="M14 9h1" />
              <path d="M14 13h1" />
              <path d="M10 21v-4h4v4" />
            </svg>
          </div>
          <div className="text-lg font-bold text-white">Adama Smart Enterprise Management System</div>
          <div className="mt-1.5 text-xs text-blue-300">{ORG_NAME} — Staff Portal</div>
        </div>

        <div className="rounded-2xl bg-card p-7 shadow-2xl">
          <Outlet />
        </div>

        <div className="mt-6 text-center text-xs text-slate-400">
          © {new Date().getFullYear()} Adama City Administration — Internal Use Only
        </div>
      </div>
    </div>
  );
}
