import { MoreHorizontal, UserCheck, UserX } from "lucide-react";
import type { ManagedUser } from "@/features/users/types";
import { USER_ROLE_LABELS, type UserRole } from "@/types/auth";
import { useSetUserActive } from "@/features/users/users-queries";
import { useAuth } from "@/hooks/use-auth";
import { StatusBadge, type StatusTone } from "@/components/common/status-badge";
import { EmptyState } from "@/components/common/empty-state";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const ROLE_TONE: Record<UserRole, StatusTone> = {
  system_admin: "danger",
  bureau_head: "warning",
  bureau_officer: "info",
  followup_officer: "info",
  registration_officer: "neutral",
};

function initials(name: string) {
  return name.split(" ").map((p) => p[0]).slice(0, 2).join("").toUpperCase();
}

export function UsersTable({ users }: { users: ManagedUser[] }) {
  const { user: currentUser } = useAuth();
  const { mutate, isPending } = useSetUserActive();

  if (users.length === 0) {
    return <EmptyState title="No users match your search" description="Try a different name, username, or role." />;
  }

  return (
    <div className="overflow-hidden rounded-xl border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>User</TableHead>
            <TableHead className="hidden sm:table-cell">Role</TableHead>
            <TableHead className="hidden md:table-cell">Office</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="w-10" />
          </TableRow>
        </TableHeader>
        <TableBody>
          {users.map((u) => {
            const isSelf = u.id === currentUser?.id;
            return (
              <TableRow key={u.id}>
                <TableCell>
                  <div className="flex items-center gap-2.5">
                    <Avatar className="size-8">
                      <AvatarFallback className="bg-primary text-primary-foreground text-[10px] font-bold">
                        {initials(u.fullName)}
                      </AvatarFallback>
                    </Avatar>
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5 text-sm font-medium text-foreground">
                        {u.fullName}
                        {isSelf && <span className="text-[10px] font-normal text-muted-foreground">(you)</span>}
                      </div>
                      <div className="font-identifier text-xs text-muted-foreground">@{u.username}</div>
                    </div>
                  </div>
                </TableCell>
                <TableCell className="hidden sm:table-cell">
                  <StatusBadge label={USER_ROLE_LABELS[u.role]} tone={ROLE_TONE[u.role]} />
                </TableCell>
                <TableCell className="hidden text-sm text-muted-foreground md:table-cell">{u.office}</TableCell>
                <TableCell>
                  <StatusBadge label={u.isActive ? "Active" : "Inactive"} tone={u.isActive ? "success" : "neutral"} />
                </TableCell>
                <TableCell>
                  {!isSelf && (
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="size-8" disabled={isPending}>
                          <MoreHorizontal className="size-4" />
                          <span className="sr-only">User actions</span>
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        {u.isActive ? (
                          <DropdownMenuItem
                            variant="destructive"
                            onClick={() => mutate({ id: u.id, isActive: false })}
                          >
                            <UserX />
                            Deactivate Account
                          </DropdownMenuItem>
                        ) : (
                          <DropdownMenuItem onClick={() => mutate({ id: u.id, isActive: true })}>
                            <UserCheck />
                            Reactivate Account
                          </DropdownMenuItem>
                        )}
                      </DropdownMenuContent>
                    </DropdownMenu>
                  )}
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </div>
  );
}
