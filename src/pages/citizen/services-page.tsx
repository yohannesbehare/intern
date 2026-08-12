import { CITIZEN_SERVICES, type CitizenService } from "@/features/citizen-portal/data/services";
import { PageHero } from "@/features/citizen-portal/components/page-hero";
import { ServiceCard } from "@/features/citizen-portal/components/service-card";
import { CtaBand } from "@/features/citizen-portal/components/cta-band";
import { SectionHeading } from "@/components/common/section-heading";
import { Reveal } from "@/components/common/reveal";

const CATEGORIES: CitizenService["category"][] = ["Registration", "Growth", "Monitoring", "Support"];

export default function ServicesPage() {
  return (
    <div>
      <PageHero
        eyebrow="What we offer"
        title="Services for Every Stage of Your Business"
        description="From your first registration to formal recognition as a growing enterprise, WCHUO supports Adama's entrepreneurs at every step."
      />

      <div className="mx-auto max-w-7xl px-6 py-16 md:py-20">
        {CATEGORIES.map((category, catIndex) => {
          const services = CITIZEN_SERVICES.filter((s) => s.category === category);
          if (services.length === 0) return null;
          return (
            <section key={category} className={catIndex > 0 ? "mt-14" : ""}>
              <SectionHeading eyebrow={category} title={categoryTitle(category)} />
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {services.map((service, i) => (
                  <Reveal key={service.id} delay={i * 80}>
                    <ServiceCard service={service} detailed />
                  </Reveal>
                ))}
              </div>
            </section>
          );
        })}
      </div>

      <CtaBand />
    </div>
  );
}

function categoryTitle(category: CitizenService["category"]): string {
  switch (category) {
    case "Registration":
      return "Getting Registered";
    case "Growth":
      return "Growing Your Business";
    case "Monitoring":
      return "Ongoing Support";
    case "Support":
      return "Self-Service Tools";
  }
}
