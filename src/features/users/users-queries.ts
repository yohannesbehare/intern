import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { fetchUsers, createUser, setUserActive } from "@/features/users/users-api";

export const usersKeys = {
  all: ["users"] as const,
};

export function useUsers() {
  return useQuery({
    queryKey: usersKeys.all,
    queryFn: fetchUsers,
  });
}

export function useCreateUser() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createUser,
    onSuccess: (created) => {
      queryClient.invalidateQueries({ queryKey: usersKeys.all });
      toast.success(`${created.fullName}'s account was created. They can sign in immediately.`);
    },
    onError: (error) => {
      toast.error(error instanceof Error ? error.message : "Couldn't create the account.");
    },
  });
}

export function useSetUserActive() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: setUserActive,
    onSuccess: (updated) => {
      queryClient.invalidateQueries({ queryKey: usersKeys.all });
      toast.success(updated.isActive ? `${updated.fullName}'s account was reactivated.` : `${updated.fullName}'s account was deactivated.`);
    },
    onError: () => {
      toast.error("Couldn't update the account. Please try again.");
    },
  });
}
