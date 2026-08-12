import { PageHero } from "@/features/citizen-portal/components/page-hero";
import { AppointmentBooking } from "@/features/citizen-portal/appointment-booking/appointment-booking";

export default function BookAppointmentPage() {
  return (
    <div>
      <PageHero
        eyebrow="Skip the queue"
        title="Book an Appointment"
        description="Schedule a specific date and time to visit your local WCHUO office — for registration, document correction, consultation, or training."
      />
      <div className="mx-auto max-w-3xl px-6 py-12 md:py-16">
        <AppointmentBooking />
      </div>
    </div>
  );
}
