import { _getAll, _create, _setActive } from "@/features/users/mock-data";
import type { ManagedUser, NewManagedUser } from "@/features/users/types";

export function fetchUsers(): Promise<ManagedUser[]> {
  return _getAll();
}

export function createUser(input: NewManagedUser): Promise<ManagedUser> {
  return _create(input);
}

export interface SetUserActiveInput {
  id: string;
  isActive: boolean;
}

export function setUserActive(input: SetUserActiveInput): Promise<ManagedUser> {
  return _setActive(input.id, input.isActive);
}
