import type { Citizen } from "@/features/citizens/types";

/**
 * In-memory mock data store, same pattern as
 * `features/registrations/mock-data.ts`.
 *
 * Several of these National IDs deliberately match the applicants in
 * `features/registrations/mock-data.ts`, so a citizen's profile page
 * can show their real linked registrations (see
 * `citizens-api.ts::fetchCitizenRegistrations`) — demonstrating how
 * two feature modules read the same underlying data without
 * duplicating it, the way they would against a real shared database.
 * A couple of citizens intentionally have no registrations, to
 * exercise the profile page's empty state.
 */
const citizens: Citizen[] = [
  {
    id: "cit_001",
    nationalId: "0192837465012",
    fullName: "Selamawit Tesfaye",
    gender: "F",
    dateOfBirth: "1994-03-12",
    phone: "0911223344",
    address: "Bole Sub-city, Kebele 04",
    registeredDate: "2026-07-29",
  },
  {
    id: "cit_002",
    nationalId: "0184756392011",
    fullName: "Dawit Kebede",
    gender: "M",
    dateOfBirth: "1988-11-02",
    phone: "0922334455",
    address: "Cheffe Donsa, Kebele 09",
    registeredDate: "2026-07-10",
  },
  {
    id: "cit_003",
    nationalId: "0175647382910",
    fullName: "Meron Alemu",
    gender: "F",
    dateOfBirth: "1996-06-25",
    phone: "0933445566",
    address: "Chebo Gambeltu, Kebele 02",
    registeredDate: "2026-08-01",
  },
  {
    id: "cit_004",
    nationalId: "0166554433221",
    fullName: "Nathan Girma",
    gender: "M",
    dateOfBirth: "1990-01-18",
    phone: "0944556677",
    address: "Migira, Kebele 06",
    registeredDate: "2026-07-24",
  },
  {
    id: "cit_005",
    nationalId: "0157463829102",
    fullName: "Abebe Bekele",
    gender: "M",
    dateOfBirth: "1979-09-08",
    phone: "0955667788",
    address: "Bole Sub-city, Kebele 01",
    registeredDate: "2026-07-18",
  },
  {
    id: "cit_006",
    nationalId: "0148372910384",
    fullName: "Nuru Mohammed",
    gender: "M",
    dateOfBirth: "1985-04-30",
    phone: "0966778899",
    address: "Dabe Wube, Kebele 03",
    registeredDate: "2026-07-30",
  },
  {
    id: "cit_007",
    nationalId: "0139284756103",
    fullName: "Tigist Worku",
    gender: "F",
    dateOfBirth: "1992-12-05",
    phone: "0977889900",
    address: "Denbela, Kebele 07",
    registeredDate: "2026-08-02",
  },
  // Citizens with no linked registrations yet — exercises the empty state.
  {
    id: "cit_008",
    nationalId: "0128374659201",
    fullName: "Kebede Alemayehu",
    gender: "M",
    dateOfBirth: "1997-02-14",
    phone: "0988990011",
    address: "Bole Sub-city, Kebele 05",
    registeredDate: "2026-06-15",
  },
  {
    id: "cit_009",
    nationalId: "0117263548190",
    fullName: "Hana Girma",
    gender: "F",
    dateOfBirth: "1999-08-21",
    phone: "0999001122",
    address: "Migira, Kebele 02",
    registeredDate: "2026-05-28",
  },
];

const NETWORK_DELAY_MS = 500;

function delay<T>(value: T): Promise<T> {
  return new Promise((resolve) => setTimeout(() => resolve(value), NETWORK_DELAY_MS));
}

export function _getAll(): Promise<Citizen[]> {
  return delay([...citizens]);
}

export function _getById(id: string): Promise<Citizen | null> {
  return delay(citizens.find((c) => c.id === id) ?? null);
}

export function _getByNationalId(nationalId: string): Promise<Citizen | null> {
  return delay(citizens.find((c) => c.nationalId === nationalId) ?? null);
}
