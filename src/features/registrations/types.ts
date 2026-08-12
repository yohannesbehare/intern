export type RegistrationStatus = "pending_review" | "approved" | "rejected" | "returned";

export type BusinessSector = "Manufacturing" | "Service" | "Trade" | "Construction";

export interface RegistrationDocument {
  id: string;
  label: string;
  type: "national_id" | "business_license" | "photo" | "other";
}

export interface Registration {
  id: string;
  registrationNumber: string | null;
  businessName: string;
  ownerName: string;
  nationalId: string;
  phone: string;
  sector: BusinessSector;
  office: string;
  location: string;
  capital: number;
  employees: number;
  submittedDate: string; // ISO date
  status: RegistrationStatus;
  reviewedBy?: string;
  reviewedDate?: string;
  decisionReason?: string;
  isDuplicateException?: boolean;
  documents: RegistrationDocument[];
}

export const REGISTRATION_STATUS_LABELS: Record<RegistrationStatus, string> = {
  pending_review: "Pending Review",
  approved: "Approved",
  rejected: "Rejected",
  returned: "Returned for Correction",
};
