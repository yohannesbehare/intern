import { useNavigate } from "react-router-dom";
import { differenceInYears } from "date-fns";
import type { Citizen } from "@/features/citizens/types";
import { buildCitizenDetailRoute } from "@/lib/constants";
import { EmptyState } from "@/components/common/empty-state";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

function initials(name: string) {
  return name.split(" ").map((p) => p[0]).slice(0, 2).join("").toUpperCase();
}

export function CitizensTable({ citizens }: { citizens: Citizen[] }) {
  const navigate = useNavigate();

  if (citizens.length === 0) {
    return <EmptyState title="No citizens match your search" description="Try a different name, National ID, or phone number." />;
  }

  return (
    <div className="overflow-hidden rounded-xl border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Name</TableHead>
            <TableHead>National ID</TableHead>
            <TableHead className="hidden sm:table-cell">Age</TableHead>
            <TableHead className="hidden md:table-cell">Phone</TableHead>
            <TableHead className="hidden lg:table-cell">Location</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {citizens.map((c) => (
            <TableRow key={c.id} className="cursor-pointer" onClick={() => navigate(buildCitizenDetailRoute(c.id))}>
              <TableCell>
                <div className="flex items-center gap-2.5">
                  <Avatar className="size-8">
                    <AvatarFallback className="bg-primary text-primary-foreground text-[10px] font-bold">
                      {initials(c.fullName)}
                    </AvatarFallback>
                  </Avatar>
                  <span className="text-sm font-medium text-foreground">{c.fullName}</span>
                </div>
              </TableCell>
              <TableCell className="font-identifier text-sm text-muted-foreground">{c.nationalId}</TableCell>
              <TableCell className="hidden text-sm text-muted-foreground sm:table-cell">
                {differenceInYears(new Date(), new Date(c.dateOfBirth))}
              </TableCell>
              <TableCell className="hidden text-sm text-muted-foreground md:table-cell">{c.phone}</TableCell>
              <TableCell className="hidden text-sm text-muted-foreground lg:table-cell">{c.address}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
