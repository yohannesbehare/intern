import { Clock, Users, GraduationCap } from "lucide-react";
import type { TrainingProgram } from "@/features/citizen-portal/data/training-programs";
import { StatusBadge, type StatusTone } from "@/components/common/status-badge";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ROUTES } from "@/lib/constants";

const LEVEL_TONE: Record<TrainingProgram["level"], StatusTone> = {
  Beginner: "success",
  Intermediate: "info",
  Advanced: "warning",
};

export function TrainingProgramCard({ program }: { program: TrainingProgram }) {
  const seatsLeft = program.seatsTotal - program.seatsFilled;
  const isFull = seatsLeft <= 0;
  const fillPercent = Math.round((program.seatsFilled / program.seatsTotal) * 100);

  return (
    <Card className="h-full transition-shadow duration-300 hover:shadow-lg">
      <CardContent className="flex h-full flex-col p-6">
        <div className="mb-3 flex items-start justify-between gap-2">
          <div className="flex size-10 items-center justify-center rounded-lg bg-accent text-primary">
            <GraduationCap className="size-5" />
          </div>
          <StatusBadge label={program.level} tone={LEVEL_TONE[program.level]} />
        </div>

        <h3 className="font-semibold text-foreground">{program.title}</h3>
        <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{program.description}</p>

        <div className="mt-4 space-y-2 text-xs text-muted-foreground">
          <div className="flex items-center gap-2">
            <Clock className="size-3.5" />
            {program.schedule} · {program.duration}
          </div>
          <div className="flex items-center gap-2">
            <Users className="size-3.5" />
            {program.audience}
          </div>
        </div>

        <div className="mt-4">
          <div className="mb-1.5 flex items-center justify-between text-[11px] font-medium text-muted-foreground">
            <span>{isFull ? "Fully booked" : `${seatsLeft} seats left`}</span>
            <span>{program.seatsFilled}/{program.seatsTotal}</span>
          </div>
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted">
            <div
              className="h-full rounded-full bg-primary transition-all duration-700"
              style={{ width: `${fillPercent}%` }}
            />
          </div>
        </div>

        <Button asChild disabled={isFull} className="mt-5 w-full" variant={isFull ? "outline" : "default"}>
          <Link to={ROUTES.bookAppointment}>{isFull ? "Fully Booked" : "Reserve a Seat"}</Link>
        </Button>
      </CardContent>
    </Card>
  );
}
