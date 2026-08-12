import type { ManagedUser, NewManagedUser } from "@/features/users/types";

/**
 * In-memory mock data store, same pattern as every other module.
 *
 * This is the ONE place user accounts live — `lib/mock-auth.ts`'s
 * login check reads from this exact store (see `_findByCredentials`
 * below), so a user created here through the admin Users page can
 * actually log in, the same way an appointment booked on the Citizen
 * Portal shows up for admin staff (see the Appointments module).
 * There is deliberately no separate, second list of "valid logins"
 * anywhere else in the app.
 */
let users: ManagedUser[] = [
  {
    id: "usr_001",
    fullName: "Yohannes Behare",
    username: "y.behare",
    email: "yohannesbehare@gmail.com",
    role: "bureau_officer",
    office: "City Bureau Office",
    isActive: true,
    password: "password123",
    createdDate: "2026-01-15",
  },
  {
    id: "usr_002",
    fullName: "System Administrator",
    username: "admin",
    email: "admin@adama.gov.et",
    role: "system_admin",
    office: "City Bureau Office",
    isActive: true,
    password: "admin123",
    createdDate: "2026-01-01",
  },
  {
    id: "usr_003",
    fullName: "Mekdes Kassa",
    username: "m.kassa",
    email: "m.kassa@adama.gov.et",
    role: "followup_officer",
    office: "Bole Sub-city Office",
    isActive: true,
    password: "password123",
    createdDate: "2026-03-02",
  },
  {
    id: "usr_004",
    fullName: "Aster Tekle",
    username: "a.tekle",
    email: "a.tekle@adama.gov.et",
    role: "bureau_head",
    office: "City Bureau Office",
    isActive: true,
    password: "password123",
    createdDate: "2026-02-10",
  },
  {
    id: "usr_005",
    fullName: "Dawit Bekele",
    username: "d.bekele",
    email: "d.bekele@adama.gov.et",
    role: "registration_officer",
    office: "Cheffe Donsa Office",
    isActive: false,
    password: "password123",
    createdDate: "2025-11-20",
  },
];

const NETWORK_DELAY_MS = 500;

function delay<T>(value: T): Promise<T> {
  return new Promise((resolve) => setTimeout(() => resolve(value), NETWORK_DELAY_MS));
}

export function _getAll(): Promise<ManagedUser[]> {
  return delay([...users]);
}

/** Used by lib/mock-auth.ts for the actual login check — kept synchronous (no artificial delay) since login already has its own simulated latency. */
export function _findByCredentials(username: string, password: string): ManagedUser | null {
  return (
    users.find((u) => u.username === username && u.password === password && u.isActive) ?? null
  );
}

function generateUserId(): string {
  return `usr_${Math.random().toString(36).slice(2, 8)}`;
}

export function _create(input: NewManagedUser): Promise<ManagedUser> {
  const usernameTaken = users.some((u) => u.username.toLowerCase() === input.username.toLowerCase());
  if (usernameTaken) {
    return Promise.reject(new Error(`Username "${input.username}" is already taken.`));
  }
  const created: ManagedUser = {
    ...input,
    id: generateUserId(),
    isActive: true,
    createdDate: new Date().toISOString().slice(0, 10),
  };
  users = [created, ...users];
  return delay(created);
}

export function _setActive(id: string, isActive: boolean): Promise<ManagedUser> {
  const target = users.find((u) => u.id === id);
  if (!target) {
    return Promise.reject(new Error("User not found."));
  }
  target.isActive = isActive;
  users = users.map((u) => (u.id === id ? target : u));
  return delay(target);
}
