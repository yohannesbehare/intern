import { _getAll, _getById } from "@/features/citizens/mock-data";
import { ApiError } from "@/lib/api-client";
import type { Citizen } from "@/features/citizens/types";

export function fetchCitizens(): Promise<Citizen[]> {
  return _getAll();
}

export async function fetchCitizenById(id: string): Promise<Citizen> {
  const record = await _getById(id);
  if (!record) {
    throw new ApiError(`Citizen ${id} not found.`, 404);
  }
  return record;
}
