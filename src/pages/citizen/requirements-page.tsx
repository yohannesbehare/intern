import { IdCard, Building2, CheckCircle2 } from "lucide-react";
import { PageHero } from "@/features/citizen-portal/components/page-hero";
import { CtaBand } from "@/features/citizen-portal/components/cta-band";
import { SectionHeading } from "@/components/common/section-heading";
import { Reveal } from "@/components/common/reveal";
import { Timeline, type TimelineStep } from "@/components/common/timeline";
import { Card, CardContent } from "@/components/ui/card";

const PERSONAL_REQUIREMENTS = ["National ID", "Full Name", "Age", "Location", "Phone Number"];
const BUSINESS_REQUIREMENTS = [
  "Business name",
  "Business sector",
  "Business location",
  "Capital information",
  "Employee information",
];

const PROCESS_STEPS: TimelineStep[] = [
  { title: "Application", description: "Submit online or at any office", status: "done" },
  { title: "Verification", description: "National ID checked for duplicates", status: "done" },
  { title: "Approval", description: "Reviewed by a Bureau Officer", status: "current" },
  { title: "Certificate", description: "Registration number issued", status: "upcoming" },
];

export default function RequirementsPage() {
  return (
    <div>
      <PageHero
        eyebrow="Before you begin"
        title="MSE Registration Requirements"
        description="Know exactly what you need before you start your application or visit an office — so your registration goes smoothly the first time."
      />

      <section className="mx-auto max-w-7xl px-6 py-16 md:py-20">
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <Reveal>
            <Card className="h-full">
              <CardContent className="p-7">
                <div className="mb-4 flex size-11 items-center justify-center rounded-lg bg-accent text-primary">
                  <IdCard className="size-5" />
                </div>
                <h3 className="text-lg font-bold text-foreground">Personal Requirements</h3>
                <ul className="mt-4 space-y-2.5">
                  {PERSONAL_REQUIREMENTS.map((req) => (
                    <li key={req} className="flex items-center gap-2.5 text-sm text-foreground">
                      <CheckCircle2 className="size-4 shrink-0 text-success" />
                      {req}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </Reveal>
          <Reveal delay={100}>
            <Card className="h-full">
              <CardContent className="p-7">
                <div className="mb-4 flex size-11 items-center justify-center rounded-lg bg-accent text-primary">
                  <Building2 className="size-5" />
                </div>
                <h3 className="text-lg font-bold text-foreground">Business Requirements</h3>
                <ul className="mt-4 space-y-2.5">
                  {BUSINESS_REQUIREMENTS.map((req) => (
                    <li key={req} className="flex items-center gap-2.5 text-sm text-foreground">
                      <CheckCircle2 className="size-4 shrink-0 text-success" />
                      {req}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 pb-16 md:pb-20">
        <SectionHeading eyebrow="What happens next" title="Process Timeline" align="center" />
        <Reveal>
          <Card>
            <CardContent className="p-8">
              <Timeline steps={PROCESS_STEPS} orientation="horizontal" />
            </CardContent>
          </Card>
        </Reveal>
      </section>

      <CtaBand />
    </div>
  );
}
