import { useMemo, useState } from "react";
import { ANNOUNCEMENTS, type AnnouncementCategory } from "@/features/citizen-portal/data/announcements";
import { PageHero } from "@/features/citizen-portal/components/page-hero";
import { AnnouncementCard } from "@/features/citizen-portal/components/announcement-card";
import { EmptyState } from "@/components/common/empty-state";
import { Reveal } from "@/components/common/reveal";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Megaphone } from "lucide-react";

const CATEGORIES: (AnnouncementCategory | "All")[] = ["All", "Training", "Policy", "Program", "Notice"];

export default function AnnouncementsPage() {
  const [filter, setFilter] = useState<(typeof CATEGORIES)[number]>("All");

  const filtered = useMemo(() => {
    if (filter === "All") return ANNOUNCEMENTS;
    return ANNOUNCEMENTS.filter((a) => a.category === filter);
  }, [filter]);

  return (
    <div>
      <PageHero
        eyebrow="Stay informed"
        title="Announcements"
        description="Program updates, policy changes, and notices from WCHUO — all in one place."
      />

      <section className="mx-auto max-w-3xl px-6 py-16 md:py-20">
        <div className="mb-6 flex flex-wrap gap-2">
          {CATEGORIES.map((category) => (
            <Button
              key={category}
              size="sm"
              variant={filter === category ? "default" : "outline"}
              className={cn("rounded-full")}
              onClick={() => setFilter(category)}
            >
              {category}
            </Button>
          ))}
        </div>

        {filtered.length > 0 ? (
          <div className="space-y-3">
            {filtered.map((a, i) => (
              <Reveal key={a.id} delay={i * 50}>
                <AnnouncementCard announcement={a} />
              </Reveal>
            ))}
          </div>
        ) : (
          <EmptyState
            icon={Megaphone}
            title="No announcements in this category"
            description="Check back later or view all announcements."
            action={
              <Button variant="outline" size="sm" onClick={() => setFilter("All")}>
                View all announcements
              </Button>
            }
          />
        )}
      </section>
    </div>
  );
}
