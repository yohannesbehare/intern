import { Link, useParams } from "react-router-dom";
import { differenceInYears } from "date-fns";
import { ArrowLeft, Phone, MapPin, Calendar, FileText } from "lucide-react";
import { ROUTES } from "@/lib/constants";
import { useCitizen, useCitizenRegistrations } from "@/features/citizens/citizens-queries";
import { RegistrationsTable } from "@/features/registrations/components/registrations-table";
import { EmptyState } from "@/components/common/empty-state";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

function initials(name: string) {
  return name.split(" ").map((p) => p[0]).slice(0, 2).join("").toUpperCase();
}

export default function CitizenDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { data: citizen, isLoading, isError } = useCitizen(id);
  const { data: registrations, isLoading: registrationsLoading } = useCitizenRegistrations(citizen?.nationalId);

  if (isLoading) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-8 w-64" />
        <Skeleton className="h-40 w-full" />
        <Skeleton className="h-64 w-full" />
      </div>
    );
  }

  if (isError || !citizen) {
    return (
      <EmptyState
        title="Citizen not found"
        description="This citizen record may have been removed, or the link is incorrect."
        action={
          <Link to={ROUTES.citizens} className="text-sm font-semibold text-primary hover:underline">
            Back to Citizen Management
          </Link>
        }
      />
    );
  }

  const age = differenceInYears(new Date(), new Date(citizen.dateOfBirth));

  return (
    <div>
      <Link
        to={ROUTES.citizens}
        className="mb-4 inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="size-4" />
        Back to Citizen Management
      </Link>

      <Card className="mb-6">
        <CardContent className="flex flex-col gap-5 p-6 sm:flex-row sm:items-center">
          <Avatar className="size-16">
            <AvatarFallback className="bg-primary text-primary-foreground text-lg font-bold">
              {initials(citizen.fullName)}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1">
            <h1 className="text-xl font-bold text-foreground">{citizen.fullName}</h1>
            <div className="font-identifier mt-1 text-sm text-muted-foreground">{citizen.nationalId}</div>
          </div>
          <div className="grid grid-cols-2 gap-x-8 gap-y-3 sm:grid-cols-4">
            <MetaItem icon={Calendar} label="Age" value={`${age} yrs`} />
            <MetaItem icon={Phone} label="Phone" value={citizen.phone} />
            <MetaItem icon={MapPin} label="Location" value={citizen.address} />
            <MetaItem
              icon={Calendar}
              label="On record since"
              value={new Date(citizen.registeredDate).toLocaleDateString("en-US", { month: "short", year: "numeric" })}
            />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-sm">
            <FileText className="size-4 text-muted-foreground" />
            Registered Businesses
          </CardTitle>
        </CardHeader>
        <CardContent>
          {registrationsLoading ? (
            <Skeleton className="h-32 w-full" />
          ) : registrations && registrations.length > 0 ? (
            <RegistrationsTable registrations={registrations} />
          ) : (
            <EmptyState
              icon={FileText}
              title="No registrations on file"
              description="This citizen hasn't submitted an MSE registration yet."
            />
          )}
        </CardContent>
      </Card>
    </div>
  );
}

function MetaItem({ icon: Icon, label, value }: { icon: typeof Phone; label: string; value: string }) {
  return (
    <div className="flex items-start gap-2">
      <Icon className="mt-0.5 size-3.5 shrink-0 text-muted-foreground" />
      <div>
        <div className="text-[11px] text-muted-foreground">{label}</div>
        <div className="text-sm font-medium text-foreground">{value}</div>
      </div>
    </div>
  );
}
