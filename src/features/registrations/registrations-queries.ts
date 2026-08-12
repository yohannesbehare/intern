import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import {
  fetchRegistrations,
  fetchRegistrationById,
  submitDecision,
  type DecisionInput,
} from "@/features/registrations/registrations-api";

export const registrationsKeys = {
  all: ["registrations"] as const,
  detail: (id: string) => ["registrations", id] as const,
};

export function useRegistrations() {
  return useQuery({
    queryKey: registrationsKeys.all,
    queryFn: fetchRegistrations,
  });
}

export function useRegistration(id: string | undefined) {
  return useQuery({
    queryKey: registrationsKeys.detail(id ?? ""),
    queryFn: () => fetchRegistrationById(id!),
    enabled: Boolean(id),
  });
}

const DECISION_SUCCESS_MESSAGE: Record<DecisionInput["decision"], string> = {
  approved: "Registration approved.",
  rejected: "Registration rejected.",
  returned: "Registration returned for correction.",
};

export function useSubmitDecision() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: submitDecision,
    onSuccess: (updated) => {
      queryClient.invalidateQueries({ queryKey: registrationsKeys.all });
      queryClient.invalidateQueries({ queryKey: registrationsKeys.detail(updated.id) });
      toast.success(DECISION_SUCCESS_MESSAGE[updated.status as DecisionInput["decision"]]);
    },
    onError: (error) => {
      toast.error(error instanceof Error ? error.message : "Something went wrong.");
    },
  });
}
