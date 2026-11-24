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
  verifyEmailAction,
  resendVerificationAction,
} from "@/shared/repository/auth/action";

export const authKeys = {
  all: ["auth"] as const,
  me: ["auth", "me"] as const,
};

export const useMeQuery = () => {
  return useQuery({
    queryKey: authKeys.me,
    queryFn: ({ signal }) => getMeAction(signal),
    staleTime: 30 * 1000,
    retry: false,
    refetchOnWindowFocus: true,
  });
};

export const useLoginMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ["auth", "login"],
    mutationFn: loginAction,
    retry: false,

    onSuccess: async () => {
      await queryClient.cancelQueries({
        queryKey: authKeys.me,
      });

      queryClient.removeQueries({
        queryKey: authKeys.me,
      });
    },
  });
};

export const useRegisterMutation = () => {
  return useMutation({
    mutationKey: ["auth", "register"],
    mutationFn: registerAction,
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
      queryClient.setQueryData(authKeys.me, null);
    },
  });
};

export const useForgotPasswordMutation = () => {
  return useMutation({
    mutationKey: ["auth", "forgot-password"],
    mutationFn: forgotPasswordAction,
    retry: false,
  });
};

export const useVerifyEmailMutation = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationKey: ["auth", "verify-email"],
    mutationFn: verifyEmailAction,
    retry: false,
    onSuccess: async (response) => {
      if (!response.success || !response.data?.user.email_verified) return;
      await queryClient.cancelQueries({ queryKey: authKeys.me });
      queryClient.setQueryData(authKeys.me, response.data);
    },
  });
};

export const useResendVerificationMutation = () => {
  return useMutation({
    mutationKey: ["auth", "resend-verification"],
    mutationFn: resendVerificationAction,
    retry: false,
  });
};

export const useVerifyOtpMutation = () => {
  return useMutation({
    mutationKey: ["auth", "verify-otp"],
    mutationFn: verifyOtpAction,
    retry: false,
  });
};

export const useResendOtpMutation = () => {
  return useMutation({
    mutationKey: ["auth", "resend-otp"],
    mutationFn: resendOtpAction,
    retry: false,
  });
};

export const useResetPasswordMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ["auth", "reset-password"],
    mutationFn: resetPasswordAction,
    retry: false,

    onSuccess: async () => {
      await queryClient.cancelQueries();
      queryClient.clear();
      queryClient.setQueryData(authKeys.me, null);
    },
  });
};
