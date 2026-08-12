import { CITIZEN_PORTAL_IMAGES } from "@/features/citizen-portal/data/images";
import { TRAINING_PROGRAMS } from "@/features/citizen-portal/data/training-programs";
import { TRAINING_FAQS } from "@/features/citizen-portal/data/faqs";
import { PageHero } from "@/features/citizen-portal/components/page-hero";
import { PhotoFeatureCard } from "@/features/citizen-portal/components/photo-feature-card";
import { TrainingProgramCard } from "@/features/citizen-portal/components/training-program-card";
import { FaqSection } from "@/features/citizen-portal/components/faq-section";
import { CtaBand } from "@/features/citizen-portal/components/cta-band";
import { SectionHeading } from "@/components/common/section-heading";
import { Reveal } from "@/components/common/reveal";

export default function TrainingPage() {
  return (
    <div>
      <PageHero
        eyebrow="Grow your skills"
        title="Training Programs"
        description="Free, hands-on workshops covering business planning, financial literacy, digital tools, and sector-specific skills — for both prospective and registered entrepreneurs."
      />

      <section className="mx-auto max-w-7xl px-6 py-16 md:py-20">
        <SectionHeading eyebrow="Upcoming sessions" title="Available Programs" />
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {TRAINING_PROGRAMS.map((program, i) => (
            <Reveal key={program.id} delay={i * 60}>
              <TrainingProgramCard program={program} />
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-16 md:pb-20">
        <PhotoFeatureCard
          image={CITIZEN_PORTAL_IMAGES.trainingWide}
          alt="Entrepreneurs collaborating during a WCHUO training workshop"
          title="Real Skills, Real Support"
          description="Every session is led by experienced WCHUO staff and designed around the practical challenges Adama's entrepreneurs actually face — from bookkeeping to reaching new customers."
        />
      </section>

      <FaqSection
        items={TRAINING_FAQS}
        eyebrow="Training FAQ"
        title="Questions about training"
        description="Everything you need to know before reserving a seat."
      />

      <CtaBand
        title="Ready to reserve a seat?"
        description="Book an appointment and select Training as your service — seats are limited and allocated on a first-come basis."
        primaryLabel="Book a Training Seat"
      />
    </div>
  );
}
