/**
 * WCHUO office locations, shared by any module that needs to assign
 * a record to a specific office (Appointments, Users, and eventually
 * Registrations/Follow-up if they move off free-text office names).
 */
export const OFFICES = [
  "City Bureau Office",
  "Bole Sub-city Office",
  "Cheffe Donsa Office",
  "Chebo Gambeltu Office",
  "Migira Office",
  "Dabe Wube Office",
  "Denbela Office",
] as const;

export type Office = (typeof OFFICES)[number];
