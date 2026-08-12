import type { Appointment, AppointmentStatus } from "@/features/appointments/types";

/**
 * In-memory mock data store, same pattern as the Registrations and
 * Citizens modules. This is the shared source of truth for
 * appointments booked from the Citizen Portal (`/book-appointment`)
 * AND appointments managed from the admin Appointments page — the
 * same record a citizen creates is the record staff see and act on.
 */
let appointments: Appointment[] = [
  {
    id: "APT-40021",
    citizenName: "Selamawit Tesfaye",
    phone: "0911223344",
    serviceType: "registration",
    date: "2026-08-10",
    time: "09:00",
    office: "Bole Sub-city Office",
    status: "confirmed",
    createdVia: "citizen_portal",
  },
  {
    id: "APT-40022",
    citizenName: "Dawit Kebede",
    phone: "0922334455",
    serviceType: "consultation",
    date: "2026-08-05",
    time: "10:30",
    office: "Cheffe Donsa Office",
    status: "completed",
    createdVia: "citizen_portal",
  },
  {
    id: "APT-40023",
    citizenName: "Hana Girma",
    phone: "0999001122",
    serviceType: "training",
    date: "2026-08-08",
    time: "14:00",
    office: "City Bureau Office",
    status: "confirmed",
    createdVia: "staff",
    notes: "Requested a callback confirmation the day before.",
  },
  {
    id: "APT-40024",
    citizenName: "Kebede Alemayehu",
    phone: "0988990011",
    serviceType: "correction",
    date: "2026-08-01",
    time: "11:00",
    office: "Bole Sub-city Office",
    status: "no_show",
    createdVia: "citizen_portal",
  },
  {
    id: "APT-40025",
    citizenName: "Nuru Mohammed",
    phone: "0966778899",
    serviceType: "registration",
    date: "2026-07-28",
    time: "09:30",
    office: "Dabe Wube Office",
    status: "cancelled",
    createdVia: "citizen_portal",
    notes: "Citizen called to reschedule; no follow-up booking yet.",
  },
  {
    id: "APT-40026",
    citizenName: "Meron Alemu",
    phone: "0933445566",
    serviceType: "consultation",
    date: "2026-08-09",
    time: "15:30",
    office: "Chebo Gambeltu Office",
    status: "confirmed",
    createdVia: "staff",
  },
];

const NETWORK_DELAY_MS = 500;

function delay<T>(value: T): Promise<T> {
  return new Promise((resolve) => setTimeout(() => resolve(value), NETWORK_DELAY_MS));
}

export function _getAll(): Promise<Appointment[]> {
  return delay([...appointments]);
}

function generateAppointmentId(): string {
  return `APT-${String(Math.floor(10000 + Math.random() * 90000))}`;
}

export function _create(input: Omit<Appointment, "id" | "status">): Promise<Appointment> {
  const created: Appointment = { ...input, id: generateAppointmentId(), status: "confirmed" };
  appointments = [created, ...appointments];
  return delay(created);
}

export function _updateStatus(id: string, status: AppointmentStatus, notes?: string): Promise<Appointment> {
  const target = appointments.find((a) => a.id === id);
  if (!target) {
    return Promise.reject(new Error("Appointment not found."));
  }
  target.status = status;
  if (notes !== undefined) target.notes = notes;
  appointments = appointments.map((a) => (a.id === id ? target : a));
  return delay(target);
}
