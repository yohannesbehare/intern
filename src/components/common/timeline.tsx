import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

export type TimelineStepStatus = "done" | "current" | "upcoming";

export interface TimelineStep {
  title: string;
  description?: string;
  status: TimelineStepStatus;
}

interface TimelineProps {
  steps: TimelineStep[];
  orientation?: "vertical" | "horizontal";
  className?: string;
}

const DOT_STYLES: Record<TimelineStepStatus, string> = {
  done: "bg-success text-success-foreground border-success",
  current: "bg-primary text-primary-foreground border-primary animate-pulse",
  upcoming: "bg-background text-muted-foreground border-border",
};

/**
 * A single, reusable stepper/timeline pattern used across the app:
 * the public "Application Tracking" status, the "Registration
 * Requirements" process overview, and (later) the admin
 * Transformation Timeline — one component, one visual language,
 * per the Visual Design Specification.
 */
export function Timeline({ steps, orientation = "vertical", className }: TimelineProps) {
  if (orientation === "horizontal") {
    return (
      <ol className={cn("flex w-full flex-col gap-6 sm:flex-row sm:items-start", className)}>
        {steps.map((step, index) => (
          <li key={step.title} className="flex flex-1 items-start gap-3 sm:flex-col sm:items-center sm:text-center">
            <div className="flex shrink-0 flex-col items-center sm:w-full">
              <div className="flex items-center sm:w-full">
                {index > 0 && (
                  <div
                    className={cn(
                      "hidden h-0.5 flex-1 sm:block",
                      steps[index - 1].status === "done" ? "bg-success" : "bg-border",
                    )}
                  />
                )}
                <span
                  className={cn(
                    "flex size-9 shrink-0 items-center justify-center rounded-full border-2 text-sm font-bold",
                    DOT_STYLES[step.status],
                  )}
                >
                  {step.status === "done" ? <Check className="size-4" /> : index + 1}
                </span>
                {index < steps.length - 1 && (
                  <div
                    className={cn("hidden h-0.5 flex-1 sm:block", step.status === "done" ? "bg-success" : "bg-border")}
                  />
                )}
              </div>
            </div>
            <div className="sm:mt-2">
              <p className={cn("text-sm font-semibold", step.status === "upcoming" ? "text-muted-foreground" : "text-foreground")}>
                {step.title}
              </p>
              {step.description && <p className="mt-0.5 text-xs text-muted-foreground">{step.description}</p>}
            </div>
          </li>
        ))}
      </ol>
    );
  }

  return (
    <ol className={cn("flex flex-col", className)}>
      {steps.map((step, index) => (
        <li key={step.title} className="flex gap-4">
          <div className="flex flex-col items-center">
            <span
              className={cn(
                "flex size-8 shrink-0 items-center justify-center rounded-full border-2 text-xs font-bold",
                DOT_STYLES[step.status],
              )}
            >
              {step.status === "done" ? <Check className="size-3.5" /> : index + 1}
            </span>
            {index < steps.length - 1 && (
              <div className={cn("my-1 w-0.5 flex-1", step.status === "done" ? "bg-success" : "bg-border")} style={{ minHeight: 32 }} />
            )}
          </div>
          <div className="pb-8">
            <p className="text-sm font-semibold text-foreground">{step.title}</p>
            {step.description && <p className="mt-1 text-sm text-muted-foreground">{step.description}</p>}
          </div>
        </li>
      ))}
    </ol>
  );
}
