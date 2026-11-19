"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  loginAction,
  registerAction,
  getMeAction,
  logoutAction,
  forgotPasswordAction,
  verifyOtpAction,
  resendOtpAction,
  resetPasswordAction,
} from "@/shared/repository/auth/action";

export const useLoginMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ["auth", "login"],
    mutationFn: loginAction,
    retry: false,
    gcTime: 0,
    networkMode: "always",

    onSuccess: async () => {
      await queryClient.cancelQueries({
        queryKey: ["auth", "me"],
      });

      await queryClient.invalidateQueries({
        queryKey: ["auth", "me"],
      });
    },
  });
};

export const useRegisterMutation = () => {
  return useMutation({
    mutationKey: ["auth", "register"],
    mutationFn: registerAction,
    retry: false,
    gcTime: 0,
    networkMode: "always",
  });
};

export const useMeQuery = () => {
  return useQuery({
    queryKey: ["auth", "me"],
    queryFn: ({ signal }) => getMeAction(signal),
    staleTime: 30 * 1000,
    retry: false,
  });
};

export const useLogoutMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ["auth", "logout"],
    mutationFn: logoutAction,
    retry: false,

    onSuccess: async () => {
      await queryClient.cancelQueries();

      queryClient.clear();
      queryClient.setQueryData(["auth", "me"], null);
    },
  });
};

export const useForgotPasswordMutation = () => {
  return useMutation({
    mutationKey: ["auth", "forgot-password"],
    mutationFn: forgotPasswordAction,
    retry: false,
    gcTime: 0,
    networkMode: "always",
  });
};

export const useVerifyOtpMutation = () => {
  return useMutation({
    mutationKey: ["auth", "verify-otp"],
    mutationFn: verifyOtpAction,
    retry: false,
    gcTime: 0,
    networkMode: "always",
  });
};

export const useResendOtpMutation = () => {
  return useMutation({
    mutationKey: ["auth", "resend-otp"],
    mutationFn: resendOtpAction,
    retry: false,
    gcTime: 0,
    networkMode: "always",
  });
};

export const useResetPasswordMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ["auth", "reset-password"],
    mutationFn: resetPasswordAction,
    retry: false,
    gcTime: 0,
    networkMode: "always",

    onSuccess: async () => {
      await queryClient.cancelQueries();

      queryClient.clear();
      queryClient.setQueryData(["auth", "me"], null);
    },
  });
};
