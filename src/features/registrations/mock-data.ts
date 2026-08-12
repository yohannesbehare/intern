import type { Registration } from "@/features/registrations/types";

/**
 * In-memory mock data store, standing in for the backend until the
 * real API exists. Held at module scope (not component state) so
 * mutations from the approval workflow persist across navigation
 * within the session — the same pattern `mock-auth.ts` and
 * `mock-notifications.ts` use in Step 1.
 */
let registrations: Registration[] = [
  {
    id: "reg_001",
    registrationNumber: null,
    businessName: "Adama Fresh Market Co-op",
    ownerName: "Selamawit Tesfaye",
    nationalId: "0192837465012",
    phone: "0911223344",
    sector: "Trade",
    office: "Bole Sub-city Office",
    location: "Bole Sub-city, Kebele 04",
    capital: 45000,
    employees: 3,
    submittedDate: "2026-07-29",
    status: "pending_review",
    documents: [
      { id: "d1", label: "National ID Scan", type: "national_id" },
      { id: "d2", label: "Business Photo", type: "photo" },
    ],
  },
  {
    id: "reg_002",
    registrationNumber: "ADM-MSE-2026-000098",
    businessName: "Getu Furniture Works",
    ownerName: "Dawit Kebede",
    nationalId: "0184756392011",
    phone: "0922334455",
    sector: "Manufacturing",
    office: "Cheffe Donsa Office",
    location: "Cheffe Donsa, Kebele 09",
    capital: 120000,
    employees: 7,
    submittedDate: "2026-07-10",
    status: "approved",
    reviewedBy: "Yohannes Behare",
    reviewedDate: "2026-07-13",
    documents: [
      { id: "d1", label: "National ID Scan", type: "national_id" },
      { id: "d2", label: "Business License", type: "business_license" },
    ],
  },
  {
    id: "reg_003",
    registrationNumber: null,
    businessName: "Selam Textiles",
    ownerName: "Meron Alemu",
    nationalId: "0175647382910",
    phone: "0933445566",
    sector: "Manufacturing",
    office: "Chebo Gambeltu Office",
    location: "Chebo Gambeltu, Kebele 02",
    capital: 30000,
    employees: 2,
    submittedDate: "2026-08-01",
    status: "pending_review",
    documents: [{ id: "d1", label: "National ID Scan", type: "national_id" }],
  },
  {
    id: "reg_004",
    registrationNumber: null,
    businessName: "Rift Valley Cafe",
    ownerName: "Nathan Girma",
    nationalId: "0166554433221",
    phone: "0944556677",
    sector: "Service",
    office: "Migira Office",
    location: "Migira, Kebele 06",
    capital: 25000,
    employees: 4,
    submittedDate: "2026-07-24",
    status: "pending_review",
    documents: [
      { id: "d1", label: "National ID Scan", type: "national_id" },
      { id: "d2", label: "Business Photo", type: "photo" },
    ],
  },
  {
    id: "reg_005",
    registrationNumber: null,
    businessName: "Bekele Spice Traders",
    ownerName: "Abebe Bekele",
    nationalId: "0157463829102",
    phone: "0955667788",
    sector: "Trade",
    office: "Bole Sub-city Office",
    location: "Bole Sub-city, Kebele 01",
    capital: 60000,
    employees: 5,
    submittedDate: "2026-07-18",
    status: "rejected",
    reviewedBy: "Yohannes Behare",
    reviewedDate: "2026-07-20",
    decisionReason: "Business location documentation was incomplete and inconsistent with the stated sub-city.",
    documents: [{ id: "d1", label: "National ID Scan", type: "national_id" }],
  },
  {
    id: "reg_006",
    registrationNumber: null,
    businessName: "Nur Auto Repair",
    ownerName: "Nuru Mohammed",
    nationalId: "0148372910384",
    phone: "0966778899",
    sector: "Service",
    office: "Dabe Wube Office",
    location: "Dabe Wube, Kebele 03",
    capital: 55000,
    employees: 3,
    submittedDate: "2026-07-30",
    status: "returned",
    reviewedBy: "Yohannes Behare",
    reviewedDate: "2026-07-31",
    decisionReason: "Employee count doesn't match the business photo provided. Please confirm and resubmit.",
    documents: [
      { id: "d1", label: "National ID Scan", type: "national_id" },
      { id: "d2", label: "Business Photo", type: "photo" },
    ],
  },
  {
    id: "reg_007",
    registrationNumber: null,
    businessName: "Denbela Grain Mill",
    ownerName: "Tigist Worku",
    nationalId: "0139284756103",
    phone: "0977889900",
    sector: "Manufacturing",
    office: "Denbela Office",
    location: "Denbela, Kebele 07",
    capital: 80000,
    employees: 6,
    submittedDate: "2026-08-02",
    status: "pending_review",
    isDuplicateException: true,
    documents: [
      { id: "d1", label: "National ID Scan", type: "national_id" },
      { id: "d2", label: "Business License", type: "business_license" },
    ],
  },
  // Earlier-dated, already-decided registrations — give the dashboard's
  // trend and sector charts real month-over-month texture to show
  // instead of a single-month cluster.
  {
    id: "reg_008",
    registrationNumber: "ADM-MSE-2026-000041",
    businessName: "Adama Leather Crafts",
    ownerName: "Genet Alemayehu",
    nationalId: "0121122334455",
    phone: "0911001122",
    sector: "Manufacturing",
    office: "Bole Sub-city Office",
    location: "Bole Sub-city, Kebele 02",
    capital: 38000,
    employees: 3,
    submittedDate: "2026-03-14",
    status: "approved",
    reviewedBy: "Yohannes Behare",
    reviewedDate: "2026-03-18",
    documents: [{ id: "d1", label: "National ID Scan", type: "national_id" }],
  },
  {
    id: "reg_009",
    registrationNumber: "ADM-MSE-2026-000057",
    businessName: "Migira Bakery",
    ownerName: "Yordanos Tesfaye",
    nationalId: "0122233445566",
    phone: "0922112233",
    sector: "Trade",
    office: "Migira Office",
    location: "Migira, Kebele 03",
    capital: 22000,
    employees: 2,
    submittedDate: "2026-04-22",
    status: "approved",
    reviewedBy: "Yohannes Behare",
    reviewedDate: "2026-04-25",
    documents: [{ id: "d1", label: "National ID Scan", type: "national_id" }],
  },
  {
    id: "reg_010",
    businessName: "Chebo Auto Parts",
    registrationNumber: "ADM-MSE-2026-000073",
    ownerName: "Solomon Tadesse",
    nationalId: "0133344556677",
    phone: "0933223344",
    sector: "Service",
    office: "Chebo Gambeltu Office",
    location: "Chebo Gambeltu, Kebele 05",
    capital: 41000,
    employees: 4,
    submittedDate: "2026-05-09",
    status: "approved",
    reviewedBy: "Yohannes Behare",
    reviewedDate: "2026-05-13",
    documents: [{ id: "d1", label: "National ID Scan", type: "national_id" }],
  },
  {
    id: "reg_011",
    registrationNumber: null,
    businessName: "Dabe Wube Construction Supplies",
    ownerName: "Mulugeta Fikru",
    nationalId: "0144455667788",
    phone: "0944334455",
    sector: "Construction",
    office: "Dabe Wube Office",
    location: "Dabe Wube, Kebele 01",
    capital: 95000,
    employees: 8,
    submittedDate: "2026-06-17",
    status: "rejected",
    reviewedBy: "Yohannes Behare",
    reviewedDate: "2026-06-21",
    decisionReason: "Construction site documentation did not match the declared business location.",
    documents: [{ id: "d1", label: "National ID Scan", type: "national_id" }],
  },
];

const NETWORK_DELAY_MS = 500;

function delay<T>(value: T): Promise<T> {
  return new Promise((resolve) => setTimeout(() => resolve(value), NETWORK_DELAY_MS));
}

export function _getAll(): Promise<Registration[]> {
  return delay([...registrations]);
}

export function _getById(id: string): Promise<Registration | null> {
  return delay(registrations.find((r) => r.id === id) ?? null);
}

function generateRegistrationNumber(): string {
  const year = new Date().getFullYear();
  const suffix = String(Math.floor(100000 + Math.random() * 900000)).slice(0, 6);
  return `ADM-MSE-${year}-${suffix}`;
}

export function _decide(
  id: string,
  decision: "approved" | "rejected" | "returned",
  reason: string | undefined,
  reviewerName: string,
): Promise<Registration> {
  const target = registrations.find((r) => r.id === id);
  if (!target) {
    return Promise.reject(new Error("Registration not found."));
  }
  target.status = decision;
  target.reviewedBy = reviewerName;
  target.reviewedDate = new Date().toISOString().slice(0, 10);
  target.decisionReason = reason;
  if (decision === "approved") {
    target.registrationNumber = generateRegistrationNumber();
  }
  registrations = registrations.map((r) => (r.id === id ? target : r));
  return delay(target);
}
