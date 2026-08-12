import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { ROUTES } from "@/lib/constants";
import { Button } from "@/components/ui/button";

interface CtaBandProps {
  title?: string;
  description?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}

export function CtaBand({
  title = "Ready to formalize your business?",
  description = "Registration takes about 10 minutes online, with real-time verification so you know your application is valid before you submit.",
  primaryLabel = "Start Registration",
  primaryHref = ROUTES.registerWizard,
  secondaryLabel = "Book an Appointment",
  secondaryHref = ROUTES.bookAppointment,
}: CtaBandProps) {
  return (
    <section className="mx-auto max-w-7xl px-6 pb-16 md:pb-20">
      <div className="relative overflow-hidden rounded-2xl bg-sidebar p-8 md:p-12">
        <div
          className="pointer-events-none absolute inset-0 opacity-40"
          style={{
            backgroundImage:
              "radial-gradient(circle at 15% 25%, rgba(37,99,235,0.35), transparent 45%), radial-gradient(circle at 85% 75%, rgba(37,99,235,0.25), transparent 45%)",
          }}
        />
        <div className="relative flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
          <div className="max-w-lg">
            <h2 className="text-2xl font-bold text-white md:text-3xl">{title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-blue-100/80 md:text-base">{description}</p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-3">
            <Button size="lg" asChild>
              <Link to={primaryHref}>
                {primaryLabel}
                <ArrowRight />
              </Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              asChild
              className="border-white/25 bg-white/10 text-white hover:bg-white/20 hover:text-white"
            >
              <Link to={secondaryHref}>{secondaryLabel}</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
