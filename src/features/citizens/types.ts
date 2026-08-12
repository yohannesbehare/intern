export type Gender = "M" | "F";

export interface Citizen {
  id: string;
  nationalId: string;
  fullName: string;
  gender: Gender;
  dateOfBirth: string; // ISO date
  phone: string;
  address: string;
  registeredDate: string; // ISO date — when this citizen's record was first created
}
