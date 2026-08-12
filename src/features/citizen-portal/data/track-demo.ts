export type ApplicationStatus = "submitted" | "under_verification" | "waiting_approval" | "completed";

export interface TrackedApplication {
  id: string;
  businessName: string;
  applicantName: string;
  submittedDate: string;
  status: ApplicationStatus;
}

/** Demo records so Track Application is genuinely testable before a backend exists. */
export const DEMO_APPLICATIONS: TrackedApplication[] = [
  {
    id: "ADM-MSE-2026-000125",
    businessName: "Adama Fresh Market Co-op",
    applicantName: "Selamawit Tesfaye",
    submittedDate: "2026-07-29",
    status: "under_verification",
  },
  {
    id: "ADM-MSE-2026-000098",
    businessName: "Getu Furniture Works",
    applicantName: "Dawit Kebede",
    submittedDate: "2026-07-10",
    status: "completed",
  },
  {
    id: "ADM-MSE-2026-000156",
    businessName: "Selam Textiles",
    applicantName: "Meron Alemu",
    submittedDate: "2026-08-01",
    status: "submitted",
  },
  {
    id: "ADM-MSE-2026-000141",
    businessName: "Rift Valley Cafe",
    applicantName: "Nathan Girma",
    submittedDate: "2026-07-24",
    status: "waiting_approval",
  },
];

export const STATUS_LABELS: Record<ApplicationStatus, string> = {
  submitted: "Submitted",
  under_verification: "Under Verification",
  waiting_approval: "Waiting Approval",
  completed: "Completed",
};

const STATUS_ORDER: ApplicationStatus[] = ["submitted", "under_verification", "waiting_approval", "completed"];

export function statusIndex(status: ApplicationStatus): number {
  return STATUS_ORDER.indexOf(status);
}

export { STATUS_ORDER };
