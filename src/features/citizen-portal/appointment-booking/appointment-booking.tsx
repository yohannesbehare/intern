import { useState } from "react";
import { format } from "date-fns";
import { ArrowLeft, ArrowRight, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import {
  APPOINTMENT_SERVICES,
  generateTimeSlots,
  type AppointmentServiceOption,
} from "@/features/citizen-portal/data/appointment-services";
import { BookingCalendar } from "@/features/citizen-portal/appointment-booking/booking-calendar";
import { useCreateAppointment } from "@/features/appointments/appointments-queries";
import type { Appointment, AppointmentServiceType } from "@/features/appointments/types";
import { AppointmentIllustration } from "@/components/common/illustrations";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";

type BookingStep = "service" | "schedule";

const DEFAULT_OFFICE = "City Bureau Office";

export function AppointmentBooking() {
  const [step, setStep] = useState<BookingStep>("service");
  const [service, setService] = useState<AppointmentServiceOption | null>(null);
  const [date, setDate] = useState<Date | null>(null);
  const [time, setTime] = useState<string | null>(null);
  const [citizenName, setCitizenName] = useState("");
  const [phone, setPhone] = useState("");
  const [confirmed, setConfirmed] = useState<Appointment | null>(null);
  const timeSlots = generateTimeSlots();
  const { mutate, isPending } = useCreateAppointment();

  function selectService(option: AppointmentServiceOption) {
    setService(option);
    setStep("schedule");
  }

  const canConfirm = Boolean(date && time && citizenName.trim().length >= 2 && phone.trim().length >= 9);

  function confirmBooking() {
    if (!service || !date || !time || !canConfirm) return;
    mutate(
      {
        citizenName: citizenName.trim(),
        phone: phone.trim(),
        serviceType: service.id as AppointmentServiceType,
        date: format(date, "yyyy-MM-dd"),
        time,
        office: DEFAULT_OFFICE,
        createdVia: "citizen_portal",
      },
      {
        onSuccess: (created) => setConfirmed(created),
        onError: () => toast.error("Something went wrong booking your appointment. Please try again."),
      },
    );
  }

  if (confirmed) {
    return (
      <Card>
        <CardContent className="p-6 text-center md:p-10">
          <div className="mx-auto w-40 animate-in fade-in zoom-in-95 duration-500">
            <AppointmentIllustration />
          </div>
          <h2 className="mt-2 text-2xl font-bold text-foreground">Appointment Confirmed</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            We look forward to seeing you at your local WCHUO office.
          </p>

          <div className="mx-auto mt-6 grid max-w-xs grid-cols-1 gap-3 text-left">
            <InfoRow label="Confirmation ID" value={confirmed.id} mono />
            <InfoRow label="Service" value={service?.title ?? ""} />
            <InfoRow label="Date" value={format(new Date(confirmed.date), "MMMM d, yyyy")} />
            <InfoRow label="Time" value={confirmed.time} />
            <InfoRow label="Office" value={confirmed.office} />
          </div>

          <Button
            className="mt-8"
            variant="outline"
            onClick={() => {
              setStep("service");
              setService(null);
              setDate(null);
              setTime(null);
              setCitizenName("");
              setPhone("");
              setConfirmed(null);
            }}
          >
            Book another appointment
          </Button>
        </CardContent>
      </Card>
    );
  }

  if (step === "schedule" && service) {
    return (
      <Card>
        <CardContent className="p-6 md:p-8">
          <button
            onClick={() => setStep("service")}
            className="mb-6 inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="size-4" />
            Change service
          </button>

          <div className="mb-6 flex items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-lg bg-accent text-primary">
              <service.icon className="size-5" />
            </div>
            <div>
              <div className="text-sm font-semibold text-foreground">{service.title}</div>
              <div className="text-xs text-muted-foreground">{service.description}</div>
            </div>
          </div>

          <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <Label htmlFor="citizenName" className="mb-1.5">Your Name</Label>
              <Input id="citizenName" value={citizenName} onChange={(e) => setCitizenName(e.target.value)} placeholder="Full name" />
            </div>
            <div>
              <Label htmlFor="phone" className="mb-1.5">Phone Number</Label>
              <Input id="phone" type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="09xx xxx xxx" />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            <div>
              <h3 className="mb-3 text-sm font-semibold text-foreground">Choose a date</h3>
              <BookingCalendar selectedDate={date} onSelect={setDate} />
            </div>
            <div>
              <h3 className="mb-3 text-sm font-semibold text-foreground">Choose a time</h3>
              <div className="grid grid-cols-2 gap-2">
                {timeSlots.map((slot) => (
                  <button
                    key={slot.time}
                    type="button"
                    disabled={!slot.available}
                    onClick={() => setTime(slot.time)}
                    className={cn(
                      "rounded-lg border px-3 py-2.5 text-sm font-medium transition-colors",
                      !slot.available && "cursor-not-allowed border-border bg-muted text-muted-foreground/60 line-through",
                      slot.available && time !== slot.time && "border-border text-foreground hover:border-primary/40 hover:bg-accent",
                      slot.available && time === slot.time && "border-primary bg-primary text-primary-foreground",
                    )}
                  >
                    {slot.time}
                    <span className="ml-1 text-[10px] font-normal opacity-70">
                      {slot.available ? "" : "Full"}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-8 flex justify-end border-t pt-6">
            <Button disabled={!canConfirm || isPending} onClick={confirmBooking}>
              {isPending && <Loader2 className="animate-spin" />}
              Confirm Appointment
              <ArrowRight />
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      {APPOINTMENT_SERVICES.map((option) => (
        <button key={option.id} onClick={() => selectService(option)} className="text-left">
          <Card className="h-full transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md">
            <CardContent className="flex items-start gap-4 p-6">
              <div className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-accent text-primary">
                <option.icon className="size-5" />
              </div>
              <div>
                <div className="font-semibold text-foreground">{option.title}</div>
                <div className="mt-1 text-sm text-muted-foreground">{option.description}</div>
              </div>
            </CardContent>
          </Card>
        </button>
      ))}
    </div>
  );
}

function InfoRow({ label, value, mono = false }: { label: string; value: string; mono?: boolean }) {
  return (
    <div className="flex items-center justify-between rounded-lg bg-muted/50 px-4 py-2.5">
      <span className="text-xs font-medium text-muted-foreground">{label}</span>
      <span className={cn("text-sm font-semibold text-foreground", mono && "font-identifier")}>{value}</span>
    </div>
  );
}
