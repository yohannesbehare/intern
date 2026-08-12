import { PageHero } from "@/features/citizen-portal/components/page-hero";
import { ApplicationTracker } from "@/features/citizen-portal/components/application-tracker";

export default function TrackApplicationPage() {
  return (
    <div>
      <PageHero
        eyebrow="Application Status"
        title="Track Your Application"
        description="Enter your Application ID to see exactly where your registration stands."
      />
      <div className="mx-auto max-w-3xl px-6 py-12 md:py-16">
        <ApplicationTracker />
      </div>
    </div>
  );
}
