import type { AppNotification } from "@/types/notification";

/**
 * Seed data so the Notification Center has something to render during
 * frontend development. Replace with a real query
 * (`useQuery(["notifications"], ...)`) once the backend exists.
 */
export const MOCK_NOTIFICATIONS: AppNotification[] = [
  {
    id: "ntf_1",
    title: "15 applications waiting approval",
    description: "Registrations submitted in the last 24 hours need review.",
    variant: "warning",
    createdAt: new Date(Date.now() - 1000 * 60 * 12).toISOString(),
    read: false,
  },
  {
    id: "ntf_2",
    title: "Duplicate registration attempt blocked",
    description: "National ID •••512 was flagged at the Bole Sub-city office.",
    variant: "danger",
    createdAt: new Date(Date.now() - 1000 * 60 * 48).toISOString(),
    read: false,
  },
  {
    id: "ntf_3",
    title: "Follow-up visit overdue",
    description: "Getu Furniture Works is 6 days past its scheduled visit.",
    variant: "warning",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 3).toISOString(),
    read: false,
  },
  {
    id: "ntf_4",
    title: "Transformation approved",
    description: "Bekele Spice Traders moved from Micro to Small.",
    variant: "success",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 20).toISOString(),
    read: true,
  },
];
