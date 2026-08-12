import type { RegistrationFormValues } from "@/features/citizen-portal/registration-wizard/schema";
import { Card, CardContent } from "@/components/ui/card";

interface ReviewStepProps {
  values: RegistrationFormValues;
}

export function ReviewStep({ values }: ReviewStepProps) {
  return (
    <div>
      <h2 className="text-lg font-bold text-foreground">Step 4 — Review</h2>
      <p className="mt-1 mb-6 text-sm text-muted-foreground">Please confirm your details before submitting.</p>

      <div className="space-y-5">
        <ReviewGroup
          title="Personal Information"
          rows={[
            ["National ID", values.nationalId],
            ["Full Name", values.fullName],
            ["Age", String(values.age)],
            ["Location", values.location],
            ["Phone", values.phone],
          ]}
        />
        <ReviewGroup
          title="Business Information"
          rows={[
            ["Business Name", values.businessName],
            ["Sector", values.sector ?? ""],
            ["Business Location", values.bizLocation],
            ["Capital", values.capital ? `ETB ${Number(values.capital).toLocaleString()}` : ""],
            ["Employees", String(values.employees)],
          ]}
        />
        <ReviewGroup
          title="Documents"
          rows={[
            ["National ID Scan", values.idDocUploaded ? "Uploaded" : "Not uploaded"],
            ["Business Documents", values.bizDocUploaded ? "Uploaded" : "Not uploaded"],
          ]}
        />
      </div>
    </div>
  );
}

function ReviewGroup({ title, rows }: { title: string; rows: [string, string][] }) {
  return (
    <Card>
      <CardContent className="p-5">
        <div className="mb-3 text-xs font-bold tracking-wide text-primary uppercase">{title}</div>
        <dl className="grid grid-cols-1 gap-x-6 gap-y-2.5 sm:grid-cols-2">
          {rows.map(([label, value]) => (
            <div key={label} className="flex justify-between text-sm sm:justify-start sm:gap-2">
              <dt className="text-muted-foreground">{label}</dt>
              <dd className="font-medium text-foreground">{value || "—"}</dd>
            </div>
          ))}
        </dl>
      </CardContent>
    </Card>
  );
}
