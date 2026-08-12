import { Building2, Users, TrendingUp } from "lucide-react";
import { CITIZEN_PORTAL_IMAGES } from "@/features/citizen-portal/data/images";
import {
  ORG_VALUES,
  HISTORY_MILESTONES,
  MISSION_VISION,
} from "@/features/citizen-portal/data/about-content";
import { PageHero } from "@/features/citizen-portal/components/page-hero";
import { StatsSection } from "@/features/citizen-portal/components/stats-section";
import { CtaBand } from "@/features/citizen-portal/components/cta-band";
import { SectionHeading } from "@/components/common/section-heading";
import { Reveal } from "@/components/common/reveal";
import { Timeline, type TimelineStep } from "@/components/common/timeline";
import { Card, CardContent } from "@/components/ui/card";

const historySteps: TimelineStep[] = HISTORY_MILESTONES.map((m, i) => ({
  title: `${m.year} — ${m.title}`,
  description: m.description,
  status: i === HISTORY_MILESTONES.length - 1 ? "current" : "done",
}));

export default function AboutPage() {
  return (
    <div>
      <PageHero
        eyebrow="About Us"
        title="The Job Creation and Skills Bureau"
        description="WCHUO exists to help every entrepreneur in Adama City move from idea to registered, thriving business — with fair process, consistent support, and real follow-through."
        image={CITIZEN_PORTAL_IMAGES.heroAbout}
        imageAlt="WCHUO office environment"
      />

      <div className="relative z-10 -mt-10">
        <StatsSection
          stats={[
            { icon: Building2, label: "Businesses Supported", value: 12540, tone: "primary" },
            { icon: Users, label: "Jobs Created", value: 35600, tone: "success" },
            { icon: TrendingUp, label: "Enterprises Transformed", value: 1240, tone: "warning" },
          ]}
        />
      </div>

      {/* Mission & Vision */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {MISSION_VISION.map((item, i) => (
            <Reveal key={item.label} delay={i * 100}>
              <Card className="h-full">
                <CardContent className="p-7">
                  <div className="mb-4 flex size-11 items-center justify-center rounded-lg bg-accent text-primary">
                    <item.icon className="size-5" />
                  </div>
                  <h3 className="text-lg font-bold text-foreground">{item.label}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
                </CardContent>
              </Card>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Values */}
      <section className="mx-auto max-w-7xl px-6 pb-20">
        <SectionHeading eyebrow="What guides us" title="Our Values" align="center" />
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {ORG_VALUES.map((value, i) => (
            <Reveal key={value.title} delay={i * 80}>
              <Card className="h-full text-center transition-shadow hover:shadow-md">
                <CardContent className="p-6">
                  <div className="mx-auto mb-4 flex size-11 items-center justify-center rounded-full bg-accent text-primary">
                    <value.icon className="size-5" />
                  </div>
                  <h3 className="font-semibold text-foreground">{value.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{value.description}</p>
                </CardContent>
              </Card>
            </Reveal>
          ))}
        </div>
      </section>

      {/* History timeline */}
      <section className="mx-auto max-w-3xl px-6 pb-20">
        <SectionHeading eyebrow="Our journey" title="Bureau History" align="center" />
        <Reveal>
          <Card>
            <CardContent className="p-8">
              <Timeline steps={historySteps} orientation="vertical" />
            </CardContent>
          </Card>
        </Reveal>
      </section>

      <CtaBand
        title="Have a question for the Bureau?"
        description="Reach out to our team — we're here to help you understand the process and find the right support for your business."
        primaryLabel="Contact Us"
        primaryHref="/contact"
        secondaryLabel="View Services"
        secondaryHref="/services"
      />
    </div>
  );
}
