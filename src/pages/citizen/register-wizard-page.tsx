import { PageHero } from "@/features/citizen-portal/components/page-hero";
import { RegistrationWizard } from "@/features/citizen-portal/registration-wizard/registration-wizard";

export default function RegisterWizardPage() {
  return (
    <div>
      <PageHero
        eyebrow="Online Registration"
        title="MSE Registration Request"
        description="Complete all steps to submit your application. Your National ID is verified against existing records in real time."
      />
      <div className="mx-auto max-w-3xl px-6 py-12 md:py-16">
        <RegistrationWizard />
      </div>
    </div>
  );
}
