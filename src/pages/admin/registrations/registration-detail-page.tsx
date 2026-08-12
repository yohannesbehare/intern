import { Link, useParams } from "react-router-dom";
import { ArrowLeft, AlertTriangle, Phone, MapPin, Building2, Users, Banknote } from "lucide-react";
import { ROUTES } from "@/lib/constants";
import { useRegistration } from "@/features/registrations/registrations-queries";
import { REGISTRATION_STATUS_LABELS } from "@/features/registrations/types";
import { REGISTRATION_STATUS_TONE } from "@/features/registrations/status-tone";
import { DocumentPreview } from "@/features/registrations/components/document-preview";
import { DecisionPanel } from "@/features/registrations/components/decision-panel";
import { StatusBadge } from "@/components/common/status-badge";
import { EmptyState } from "@/components/common/empty-state";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

function initials(name: string) {
  return name.split(" ").map((p) => p[0]).slice(0, 2).join("").toUpperCase();
}

export default function RegistrationDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { data: registration, isLoading, isError } = useRegistration(id);

  if (isLoading) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-8 w-64" />
        <Skeleton className="h-40 w-full" />
        <Skeleton className="h-64 w-full" />
      </div>
    );
  }

  if (isError || !registration) {
    return (
      <EmptyState
        title="Registration not found"
        description="This registration may have been removed, or the link is incorrect."
        action={
          <Link to={ROUTES.registrations} className="text-sm font-semibold text-primary hover:underline">
            Back to Registration Management
          </Link>
        }
      />
    );
  }

  return (
    <div>
      <Link
        to={ROUTES.registrations}
        className="mb-4 inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="size-4" />
        Back to Registration Management
      </Link>

      <div className="mb-6 flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2.5">
            <h1 className="text-xl font-bold text-foreground">{registration.businessName}</h1>
            <StatusBadge
              label={REGISTRATION_STATUS_LABELS[registration.status]}
              tone={REGISTRATION_STATUS_TONE[registration.status]}
            />
          </div>
          <p className="mt-1 text-sm text-muted-foreground">
            Submitted{" "}
            {new Date(registration.submittedDate).toLocaleDateString("en-US", {
              month: "short",
              day: "numeric",
              year: "numeric",
            })}{" "}
            · {registration.office}
          </p>
        </div>
      </div>

      {registration.isDuplicateException && (
        <div className="mb-6 flex items-start gap-3 rounded-lg border border-warning/30 bg-warning/10 p-4">
          <AlertTriangle className="mt-0.5 size-5 shrink-0 text-warning" />
          <div>
            <div className="text-sm font-semibold text-foreground">Duplicate exception on record</div>
            <p className="mt-0.5 text-sm text-muted-foreground">
              This National ID was previously flagged as a possible duplicate and this registration was
              allowed to proceed under a documented exception (SRS rule BR-1). Review the applicant's
              history carefully before deciding.
            </p>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle className="text-sm">Applicant Information</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-3">
                <Avatar className="size-11">
                  <AvatarFallback className="bg-primary text-primary-foreground text-sm font-bold">
                    {initials(registration.ownerName)}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <div className="font-semibold text-foreground">{registration.ownerName}</div>
                  <div className="font-identifier text-xs text-muted-foreground">{registration.nationalId}</div>
                </div>
              </div>
              <dl className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <InfoRow icon={Phone} label="Phone" value={registration.phone} />
                <InfoRow icon={MapPin} label="Location" value={registration.location} />
              </dl>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-sm">Business Information</CardTitle>
            </CardHeader>
            <CardContent>
              <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <InfoRow icon={Building2} label="Sector" value={registration.sector} />
                <InfoRow icon={MapPin} label="Business Location" value={registration.location} />
                <InfoRow icon={Banknote} label="Capital" value={`ETB ${registration.capital.toLocaleString()}`} />
                <InfoRow icon={Users} label="Employees" value={String(registration.employees)} />
              </dl>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-sm">Documents</CardTitle>
            </CardHeader>
            <CardContent>
              <DocumentPreview documents={registration.documents} />
            </CardContent>
          </Card>
        </div>

        <div>
          <DecisionPanel registration={registration} />
        </div>
      </div>
    </div>
  );
}

function InfoRow({ icon: Icon, label, value }: { icon: typeof Phone; label: string; value: string }) {
  return (
    <div className="flex items-start gap-2.5">
      <Icon className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
      <div>
        <dt className="text-xs text-muted-foreground">{label}</dt>
        <dd className="text-sm font-medium text-foreground">{value}</dd>
      </div>
    </div>
  );
}
