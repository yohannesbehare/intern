import { useNavigate } from "react-router-dom";
import { AlertTriangle } from "lucide-react";
import type { Registration } from "@/features/registrations/types";
import { REGISTRATION_STATUS_LABELS } from "@/features/registrations/types";
import { REGISTRATION_STATUS_TONE } from "@/features/registrations/status-tone";
import { buildRegistrationDetailRoute } from "@/lib/constants";
import { StatusBadge } from "@/components/common/status-badge";
import { EmptyState } from "@/components/common/empty-state";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

function initials(name: string) {
  return name
    .split(" ")
    .map((p) => p[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

export function RegistrationsTable({ registrations }: { registrations: Registration[] }) {
  const navigate = useNavigate();

  if (registrations.length === 0) {
    return (
      <EmptyState
        title="No registrations match your filters"
        description="Try adjusting the search term or status filter."
      />
    );
  }

  return (
    <div className="overflow-hidden rounded-xl border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Applicant</TableHead>
            <TableHead>Business</TableHead>
            <TableHead className="hidden md:table-cell">Sector</TableHead>
            <TableHead className="hidden lg:table-cell">Office</TableHead>
            <TableHead className="hidden sm:table-cell">Submitted</TableHead>
            <TableHead>Status</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {registrations.map((r) => (
            <TableRow
              key={r.id}
              className="cursor-pointer"
              onClick={() => navigate(buildRegistrationDetailRoute(r.id))}
            >
              <TableCell>
                <div className="flex items-center gap-2.5">
                  <Avatar className="size-8">
                    <AvatarFallback className="bg-primary text-primary-foreground text-[10px] font-bold">
                      {initials(r.ownerName)}
                    </AvatarFallback>
                  </Avatar>
                  <div className="min-w-0">
                    <div className="truncate text-sm font-medium text-foreground">{r.ownerName}</div>
                    <div className="font-identifier truncate text-xs text-muted-foreground">{r.nationalId}</div>
                  </div>
                </div>
              </TableCell>
              <TableCell>
                <div className="flex items-center gap-1.5">
                  <span className="max-w-[180px] truncate text-sm text-foreground">{r.businessName}</span>
                  {r.isDuplicateException && (
                    <span title="Registered under an approved duplicate exception">
                      <AlertTriangle className="size-3.5 shrink-0 text-warning" />
                    </span>
                  )}
                </div>
              </TableCell>
              <TableCell className="hidden text-sm text-muted-foreground md:table-cell">{r.sector}</TableCell>
              <TableCell className="hidden text-sm text-muted-foreground lg:table-cell">{r.office}</TableCell>
              <TableCell className="hidden text-sm text-muted-foreground sm:table-cell">
                {new Date(r.submittedDate).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
              </TableCell>
              <TableCell>
                <StatusBadge label={REGISTRATION_STATUS_LABELS[r.status]} tone={REGISTRATION_STATUS_TONE[r.status]} />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
