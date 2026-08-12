import { Bell, AlertTriangle, CheckCircle2, Info, XCircle } from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import { cn } from "@/lib/utils";
import { useNotifications } from "@/hooks/use-notifications";
import type { NotificationVariant } from "@/types/notification";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const VARIANT_STYLES: Record<NotificationVariant, { icon: typeof Info; className: string }> = {
  info: { icon: Info, className: "bg-accent text-accent-foreground" },
  success: { icon: CheckCircle2, className: "bg-success/15 text-success" },
  warning: { icon: AlertTriangle, className: "bg-warning/15 text-warning" },
  danger: { icon: XCircle, className: "bg-destructive/15 text-destructive" },
};

export function NotificationCenter() {
  const { notifications, unreadCount, markAsRead, markAllAsRead, dismiss } = useNotifications();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" size="icon" className="relative">
          <Bell className="size-4" />
          {unreadCount > 0 && (
            <span className="absolute -top-1 -right-1 flex size-4 items-center justify-center rounded-full bg-destructive text-[9px] font-bold text-white">
              {unreadCount > 9 ? "9+" : unreadCount}
            </span>
          )}
          <span className="sr-only">Notifications</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-80 p-0">
        <div className="flex items-center justify-between px-3 py-2.5">
          <span className="text-sm font-semibold">Notifications</span>
          {unreadCount > 0 && (
            <button
              onClick={markAllAsRead}
              className="text-xs font-medium text-primary hover:underline"
            >
              Mark all as read
            </button>
          )}
        </div>
        <div className="h-px bg-border" />
        {notifications.length === 0 ? (
          <div className="px-4 py-8 text-center text-sm text-muted-foreground">
            You're all caught up.
          </div>
        ) : (
          <ScrollArea className="max-h-80">
            <div className="flex flex-col">
              {notifications.map((n) => {
                const { icon: Icon, className } = VARIANT_STYLES[n.variant];
                return (
                  <div
                    key={n.id}
                    className={cn(
                      "flex gap-3 px-3 py-2.5 hover:bg-accent/50 cursor-pointer",
                      !n.read && "bg-accent/30",
                    )}
                    onClick={() => markAsRead(n.id)}
                  >
                    <div className={cn("mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full", className)}>
                      <Icon className="size-3.5" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-semibold leading-snug">{n.title}</p>
                      {n.description && (
                        <p className="mt-0.5 text-xs text-muted-foreground leading-snug">{n.description}</p>
                      )}
                      <div className="mt-1 flex items-center justify-between">
                        <span className="text-[11px] text-muted-foreground">
                          {formatDistanceToNow(new Date(n.createdAt), { addSuffix: true })}
                        </span>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            dismiss(n.id);
                          }}
                          className="text-[11px] text-muted-foreground hover:text-foreground"
                        >
                          Dismiss
                        </button>
                      </div>
                    </div>
                    {!n.read && <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-primary" />}
                  </div>
                );
              })}
            </div>
          </ScrollArea>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
