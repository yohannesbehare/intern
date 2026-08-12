import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  iconOnly?: boolean;
}

/**
 * Brand mark used in the sidebar header and the auth layout. Kept as
 * inline SVG (no image request, scales crisply, recolors via
 * currentColor/theme tokens) matching the identity established in the
 * public-site prototype.
 */
export function Logo({ className, iconOnly = false }: LogoProps) {
  return (
    <div className={cn("flex items-center gap-2.5", className)}>
      <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground">
        <svg viewBox="0 0 24 24" className="size-4.5" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 21h18" />
          <path d="M6 21V7l6-4 6 4v14" />
          <path d="M9 9h1" />
          <path d="M9 13h1" />
          <path d="M14 9h1" />
          <path d="M14 13h1" />
          <path d="M10 21v-4h4v4" />
        </svg>
      </div>
      {!iconOnly && (
        <div className="leading-tight">
          <div className="text-sm font-bold text-sidebar-foreground">ASEMS</div>
          <div className="text-[10px] font-medium text-sidebar-foreground/60">WCHUO Admin</div>
        </div>
      )}
    </div>
  );
}
