import type { RegistrationStatus } from "@/features/registrations/types";
import type { StatusTone } from "@/components/common/status-badge";

export const REGISTRATION_STATUS_TONE: Record<RegistrationStatus, StatusTone> = {
  pending_review: "warning",
  approved: "success",
  rejected: "danger",
  returned: "info",
};
