import { cn } from "@/lib/utils";

export type StatusTone = "success" | "warning" | "danger" | "info" | "neutral";

interface StatusBadgeProps {
  label: string;
  tone: StatusTone;
  className?: string;
}

const TONE_STYLES: Record<StatusTone, string> = {
  success: "bg-success/15 text-success",
  warning: "bg-warning/15 text-warning",
  danger: "bg-destructive/15 text-destructive",
  info: "bg-primary/15 text-primary",
  neutral: "bg-muted text-muted-foreground",
};

/**
 * One consistent status-pill vocabulary used everywhere a record has
 * a lifecycle state (registration status, business status, follow-up
 * status, etc.) — see the visual design spec's "Status badges
 * throughout" requirement. A badge color always means the same thing
 * regardless of which table or page it's on.
 */
export function StatusBadge({ label, tone, className }: StatusBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2 py-0.5 text-xs font-semibold",
        TONE_STYLES[tone],
        className,
      )}
    >
      {label}
    </span>
  );
}
