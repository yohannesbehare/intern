import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

const STEP_LABELS = ["Personal Information", "Business Information", "Documents", "Review", "Submit"];

export function WizardProgress({ currentStep }: { currentStep: number }) {
  return (
    <div className="flex items-center" role="list" aria-label="Registration progress">
      {STEP_LABELS.map((label, index) => {
        const step = index + 1;
        const done = step < currentStep;
        const active = step === currentStep;
        return (
          <div key={label} className={cn("flex items-center", step < STEP_LABELS.length && "flex-1")} role="listitem">
            <div className="flex shrink-0 flex-col items-center gap-2">
              <div
                className={cn(
                  "flex size-9 items-center justify-center rounded-full text-xs font-bold transition-colors",
                  done && "bg-success text-success-foreground",
                  active && "bg-primary text-primary-foreground",
                  !done && !active && "border-2 border-border bg-background text-muted-foreground",
                )}
                aria-current={active ? "step" : undefined}
              >
                {done ? <Check className="size-4" /> : step}
              </div>
              <div
                className={cn(
                  "w-20 text-center text-[11px] leading-tight font-semibold",
                  active ? "text-foreground" : "text-muted-foreground",
                )}
              >
                {label}
              </div>
            </div>
            {step < STEP_LABELS.length && (
              <div className={cn("mx-1 mb-5 h-0.5 flex-1", done ? "bg-success" : "bg-border")} />
            )}
          </div>
        );
      })}
    </div>
  );
}
