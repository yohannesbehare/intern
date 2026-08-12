export type AnnouncementCategory = "Training" | "Policy" | "Program" | "Notice";

export interface Announcement {
  id: string;
  title: string;
  summary: string;
  category: AnnouncementCategory;
  date: string; // ISO date
}

export const ANNOUNCEMENTS: Announcement[] = [
  {
    id: "ann-1",
    title: "New entrepreneurship training program available",
    summary:
      "A six-week program covering business planning, bookkeeping, and digital marketing basics opens for registration this month at the City Bureau Office.",
    category: "Training",
    date: "2026-07-28",
  },
  {
    id: "ann-2",
    title: "MSE registration requirements updated",
    summary:
      "Effective this quarter, business location documentation has been simplified for home-based service businesses. See the updated Registration Requirements page for details.",
    category: "Policy",
    date: "2026-07-15",
  },
  {
    id: "ann-3",
    title: "Upcoming business support and financing program",
    summary:
      "WCHUO is partnering with regional microfinance institutions to open a credit-facilitation window for Small-stage enterprises in the manufacturing sector.",
    category: "Program",
    date: "2026-07-02",
  },
  {
    id: "ann-4",
    title: "Office hours extended ahead of registration deadline",
    summary:
      "Sub-city offices will remain open until 6:00 PM on weekdays through the end of the month to accommodate new registrations.",
    category: "Notice",
    date: "2026-06-20",
  },
  {
    id: "ann-5",
    title: "Digital marketing workshop for registered MSEs",
    summary:
      "A one-day intensive workshop on using social media and mobile platforms to reach customers, open to all registered Micro and Small enterprises.",
    category: "Training",
    date: "2026-06-10",
  },
  {
    id: "ann-6",
    title: "Transformation recognition ceremony — Q2 2026",
    summary:
      "WCHUO recognized 34 businesses that transformed from Micro to Small enterprise status in the second quarter, at a ceremony held at the City Bureau Office.",
    category: "Program",
    date: "2026-05-30",
  },
];
