import { useQuery } from "@tanstack/react-query";
import { fetchCitizens, fetchCitizenById } from "@/features/citizens/citizens-api";
import { fetchRegistrationsByNationalId } from "@/features/registrations/registrations-api";

export const citizensKeys = {
  all: ["citizens"] as const,
  detail: (id: string) => ["citizens", id] as const,
  registrations: (nationalId: string) => ["citizens", "registrations", nationalId] as const,
};

export function useCitizens() {
  return useQuery({
    queryKey: citizensKeys.all,
    queryFn: fetchCitizens,
  });
}

export function useCitizen(id: string | undefined) {
  return useQuery({
    queryKey: citizensKeys.detail(id ?? ""),
    queryFn: () => fetchCitizenById(id!),
    enabled: Boolean(id),
  });
}

/** A citizen's linked registrations, looked up by National ID against the Registrations module. */
export function useCitizenRegistrations(nationalId: string | undefined) {
  return useQuery({
    queryKey: citizensKeys.registrations(nationalId ?? ""),
    queryFn: () => fetchRegistrationsByNationalId(nationalId!),
    enabled: Boolean(nationalId),
  });
}
