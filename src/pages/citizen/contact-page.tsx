import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { PageHero } from "@/features/citizen-portal/components/page-hero";
import { ContactForm } from "@/features/citizen-portal/contact/contact-form";
import { OfficeMap } from "@/features/citizen-portal/contact/office-map";
import { Card, CardContent } from "@/components/ui/card";
import { Reveal } from "@/components/common/reveal";

const CONTACT_DETAILS = [
  { icon: MapPin, label: "Office Address", value: "Adama City Bureau Office, Adama, Ethiopia" },
  { icon: Phone, label: "Phone", value: "+251 22 111 0000" },
  { icon: Mail, label: "Email", value: "wchuo@adama.gov.et" },
  { icon: Clock, label: "Office Hours", value: "Mon–Fri, 8:00 AM – 5:00 PM" },
];

export default function ContactPage() {
  return (
    <div>
      <PageHero
        eyebrow="Get in touch"
        title="Contact WCHUO"
        description="Have a question about registration, training, or your business? Reach out and a member of our team will get back to you."
      />

      <section className="mx-auto max-w-7xl px-6 py-16 md:py-20">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-1">
              {CONTACT_DETAILS.map((detail, i) => (
                <Reveal key={detail.label} delay={i * 60}>
                  <Card>
                    <CardContent className="flex items-start gap-4 p-5">
                      <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-accent text-primary">
                        <detail.icon className="size-4.5" />
                      </div>
                      <div>
                        <div className="text-xs font-medium text-muted-foreground">{detail.label}</div>
                        <div className="mt-0.5 text-sm font-semibold text-foreground">{detail.value}</div>
                      </div>
                    </CardContent>
                  </Card>
                </Reveal>
              ))}
            </div>

            <Reveal delay={240} className="mt-4">
              <OfficeMap />
            </Reveal>
          </div>

          <div className="lg:col-span-3">
            <Card>
              <CardContent className="p-6 md:p-8">
                <h2 className="text-lg font-bold text-foreground">Send us a message</h2>
                <p className="mt-1 mb-6 text-sm text-muted-foreground">
                  We typically respond within 2 business days.
                </p>
                <ContactForm />
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
