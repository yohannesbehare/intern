import { Link } from "react-router-dom";
import { Building2, Users, TrendingUp, ArrowRight, CheckCircle2 } from "lucide-react";
import { ROUTES } from "@/lib/constants";
import { CITIZEN_PORTAL_IMAGES } from "@/features/citizen-portal/data/images";
import { CITIZEN_SERVICES } from "@/features/citizen-portal/data/services";
import { SUCCESS_STORIES } from "@/features/citizen-portal/data/testimonials";
import { ANNOUNCEMENTS } from "@/features/citizen-portal/data/announcements";
import { GENERAL_FAQS } from "@/features/citizen-portal/data/faqs";
import { HomeHero } from "@/features/citizen-portal/components/home-hero";
import { StatsSection } from "@/features/citizen-portal/components/stats-section";
import { ServiceCard } from "@/features/citizen-portal/components/service-card";
import { PhotoFeatureCard } from "@/features/citizen-portal/components/photo-feature-card";
import { SuccessStoryCard } from "@/features/citizen-portal/components/success-story-card";
import { AnnouncementCard } from "@/features/citizen-portal/components/announcement-card";
import { FaqSection } from "@/features/citizen-portal/components/faq-section";
import { CtaBand } from "@/features/citizen-portal/components/cta-band";
import { SectionHeading } from "@/components/common/section-heading";
import { Reveal } from "@/components/common/reveal";
import { Button } from "@/components/ui/button";

export default function HomePage() {
  return (
    <div>
      <HomeHero />

      {/* Interactive statistics — overlapping the hero, matching the earlier prototype */}
      <div className="relative z-10 -mt-10">
        <StatsSection
          stats={[
            { icon: Building2, label: "Registered Businesses", value: 12540, tone: "primary" },
            { icon: Users, label: "Jobs Created", value: 35600, tone: "success" },
            { icon: TrendingUp, label: "Successful Transformations", value: 1240, tone: "warning" },
          ]}
        />
      </div>

      {/* Services */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <SectionHeading eyebrow="What we offer" title="Services" />
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {CITIZEN_SERVICES.slice(0, 4).map((service, i) => (
            <Reveal key={service.id} delay={i * 80}>
              <ServiceCard service={service} />
            </Reveal>
          ))}
        </div>
        <div className="mt-6 text-center">
          <Button variant="ghost" asChild>
            <Link to={ROUTES.services}>
              View all services
              <ArrowRight />
            </Link>
          </Button>
        </div>
      </section>

      {/* Training & office photo features */}
      <section className="mx-auto max-w-7xl px-6 pb-20">
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <Reveal>
            <PhotoFeatureCard
              image={CITIZEN_PORTAL_IMAGES.training}
              alt="Entrepreneurs collaborating during a WCHUO training workshop"
              title="Training & Workshops"
              description="Hands-on entrepreneurship and skill-building sessions held regularly at bureau offices."
            />
          </Reveal>
          <Reveal delay={100}>
            <PhotoFeatureCard
              image={CITIZEN_PORTAL_IMAGES.office}
              alt="A WCHUO officer processing a registration at a service desk"
              title="Registration Service Desks"
              description="Friendly, professional support at every sub-city and kebele office."
            />
          </Reveal>
        </div>
      </section>

      {/* Requirements CTA band */}
      <section className="mx-auto max-w-7xl px-6 pb-20">
        <div className="grid items-center gap-8 rounded-2xl bg-sidebar p-8 md:grid-cols-2 md:p-10">
          <div>
            <div className="mb-2 text-xs font-bold tracking-wider text-blue-300 uppercase">Before you begin</div>
            <h3 className="text-2xl font-bold text-white">Know your registration requirements</h3>
            <p className="mt-3 leading-relaxed text-blue-100/80">
              Review the personal and business documents you'll need, so your visit — or online
              application — goes smoothly the first time.
            </p>
            <Button variant="link" asChild className="mt-4 h-auto p-0 text-white">
              <Link to={ROUTES.registrationRequirements}>
                View full requirements
                <ArrowRight />
              </Link>
            </Button>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {["National ID", "Business Name", "Location", "Capital Info"].map((req) => (
              <div
                key={req}
                className="flex items-center gap-2 rounded-lg border border-white/20 bg-white/10 px-4 py-3 text-sm font-medium text-white"
              >
                <CheckCircle2 className="size-4 shrink-0" />
                {req}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skyline banner */}
      <section className="relative h-64 overflow-hidden md:h-80">
        <img
          src={CITIZEN_PORTAL_IMAGES.skyline}
          alt="Skyline representative of Ethiopia's growing cities"
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div
          className="absolute inset-0"
          style={{ background: "linear-gradient(0deg, rgba(15,23,42,0.85) 0%, rgba(15,23,42,0.25) 60%)" }}
        />
        <div className="relative mx-auto flex h-full max-w-7xl flex-col justify-end px-6 pb-8">
          <div className="text-xs font-bold tracking-wider text-blue-300 uppercase">Ethiopia's growing cities</div>
          <div className="mt-1 text-xl font-bold text-white md:text-2xl">
            Adama is building its future — one registered business at a time
          </div>
        </div>
      </section>

      {/* Success stories */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <SectionHeading eyebrow="Real entrepreneurs, real growth" title="Success Stories" />
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
          {SUCCESS_STORIES.map((story, i) => (
            <Reveal key={story.id} delay={i * 100}>
              <SuccessStoryCard story={story} />
            </Reveal>
          ))}
        </div>
        <p className="mt-4 text-xs text-muted-foreground">Illustrative profiles for demonstration purposes.</p>
      </section>

      {/* Announcements preview */}
      <section className="mx-auto max-w-7xl px-6 pb-20">
        <SectionHeading eyebrow="Latest updates" title="Announcements" />
        <div className="space-y-3">
          {ANNOUNCEMENTS.slice(0, 3).map((a) => (
            <AnnouncementCard key={a.id} announcement={a} />
          ))}
        </div>
        <div className="mt-6 text-center">
          <Button variant="ghost" asChild>
            <Link to={ROUTES.announcementsPublic}>
              View all announcements
              <ArrowRight />
            </Link>
          </Button>
        </div>
      </section>

      <FaqSection items={GENERAL_FAQS.slice(0, 5)} />

      <CtaBand />
    </div>
  );
}
