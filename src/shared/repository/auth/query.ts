"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  loginAction,
  registerAction,
  getMeAction,
  logoutAction,
} from "@/shared/repository/auth/action";

export const authKeys = {
  all: ["auth"] as const,
  me: ["auth", "me"] as const,
  login: ["auth", "login"] as const,
  register: ["auth", "register"] as const,
  logout: ["auth", "logout"] as const,
};

export const useLoginMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: authKeys.login,
    mutationFn: loginAction,
    retry: false,
    gcTime: 0,
    networkMode: "always",

    onSuccess: async () => {
      await queryClient.cancelQueries({
        queryKey: authKeys.me,
      });

      await queryClient.invalidateQueries({
        queryKey: authKeys.me,
      });
    },
  });
};

export const useRegisterMutation = () => {
  return useMutation({
    mutationKey: authKeys.register,
    mutationFn: registerAction,
    retry: false,
    gcTime: 0,
    networkMode: "always",
  });
};

export const useMeQuery = () => {
  return useQuery({
    queryKey: authKeys.me,
    queryFn: ({ signal }) => getMeAction(signal),
    staleTime: 30 * 1000,
    retry: false,
  });
};

export const useLogoutMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: authKeys.logout,
    mutationFn: logoutAction,
    retry: false,

    onSuccess: async () => {
      await queryClient.cancelQueries();

      queryClient.clear();

      queryClient.setQueryData(authKeys.me, null);
    },
  });
};
