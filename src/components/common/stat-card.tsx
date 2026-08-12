import { useEffect, useRef, useState } from "react";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { Card, CardContent } from "@/components/ui/card";

interface StatCardProps {
  icon: LucideIcon;
  label: string;
  value: number;
  suffix?: string;
  trend?: string;
  tone?: "primary" | "success" | "warning" | "danger";
  loading?: boolean;
}

const TONE_STYLES: Record<NonNullable<StatCardProps["tone"]>, string> = {
  primary: "bg-primary/10 text-primary",
  success: "bg-success/10 text-success",
  warning: "bg-warning/10 text-warning",
  danger: "bg-destructive/10 text-destructive",
};

/** Animates a number counting up from 0 once it scrolls into view. */
function useCountUp(target: number, active: boolean) {
  const [value, setValue] = useState(0);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!active || !ref.current) return;
    const el = ref.current;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        const duration = 900;
        const start = performance.now();
        function tick(now: number) {
          const progress = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - progress, 3);
          setValue(Math.round(target * eased));
          if (progress < 1) requestAnimationFrame(tick);
        }
        requestAnimationFrame(tick);
        observer.unobserve(el);
      },
      { threshold: 0.4 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [target, active]);

  return { value, ref };
}

/**
 * KPI card with a scroll-triggered count-up animation, matching the
 * "animated counters" requirement from the visual design spec. Used
 * for dashboard/report summary metrics throughout the app.
 */
export function StatCard({
  icon: Icon,
  label,
  value,
  suffix,
  trend,
  tone = "primary",
  loading = false,
}: StatCardProps) {
  const { value: animatedValue, ref } = useCountUp(value, !loading);

  if (loading) {
    return (
      <Card>
        <CardContent className="p-5">
          <div className="mb-3 size-9 animate-pulse rounded-lg bg-muted" />
          <div className="mb-2 h-6 w-20 animate-pulse rounded bg-muted" />
          <div className="h-3 w-24 animate-pulse rounded bg-muted" />
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="transition-shadow hover:shadow-md" ref={ref}>
      <CardContent className="p-5">
        <div className={cn("mb-3 flex size-9 items-center justify-center rounded-lg", TONE_STYLES[tone])}>
          <Icon className="size-4.5" />
        </div>
        <div className="font-identifier text-2xl font-extrabold text-foreground">
          {animatedValue.toLocaleString()}
          {suffix}
        </div>
        <div className="mt-1 text-xs font-medium text-muted-foreground">{label}</div>
        {trend && <div className={cn("mt-2 text-[11px] font-semibold", TONE_STYLES[tone].split(" ")[1])}>{trend}</div>}
      </CardContent>
    </Card>
  );
}
