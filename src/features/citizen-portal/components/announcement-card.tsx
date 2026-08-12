import { Megaphone } from "lucide-react";
import type { Announcement, AnnouncementCategory } from "@/features/citizen-portal/data/announcements";
import { StatusBadge, type StatusTone } from "@/components/common/status-badge";
import { Card, CardContent } from "@/components/ui/card";

const CATEGORY_TONE: Record<AnnouncementCategory, StatusTone> = {
  Training: "info",
  Policy: "warning",
  Program: "success",
  Notice: "neutral",
};

export function AnnouncementCard({ announcement }: { announcement: Announcement }) {
  const date = new Date(announcement.date).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  return (
    <Card className="transition-shadow duration-300 hover:shadow-md">
      <CardContent className="flex items-start gap-4 p-5">
        <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-warning/15 text-warning">
          <Megaphone className="size-4.5" />
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <StatusBadge label={announcement.category} tone={CATEGORY_TONE[announcement.category]} />
            <span className="font-identifier text-xs text-muted-foreground">{date}</span>
          </div>
          <h3 className="mt-2 text-sm font-semibold text-foreground">{announcement.title}</h3>
          <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{announcement.summary}</p>
        </div>
      </CardContent>
    </Card>
  );
}
