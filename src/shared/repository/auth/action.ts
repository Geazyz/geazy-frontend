import { isAxiosError } from "axios";

import api from "@/shared/lib/axios";

import type {
  LoginRequestDTO,
  RegisterRequestDTO,
  AuthMeResponseDTO,
  ForgotPasswordRequestDTO,
  VerifyOtpRequestDTO,
  ResetPasswordRequestDTO,
  VerifyEmailRequestDTO,
  VerifyEmailResponseDTO,
} from "./dto";

export const loginAction = async (
  payload: LoginRequestDTO,
): Promise<unknown> => {
  const { data } = await api.post("/auth/login", payload);
  return data;
};

export const registerAction = async (
  payload: RegisterRequestDTO,
): Promise<void> => {
  await api.post("/auth/register", payload);
};

export const getMeAction = async (
  signal?: AbortSignal,
): Promise<AuthMeResponseDTO | null> => {
  try {
    const { data } = await api.get<AuthMeResponseDTO>("/auth/me", { signal });

    return data;
  } catch (error) {
    if (isAxiosError(error) && error.response?.status === 401) {
      return null;
    }

    throw error;
  }
};

export const logoutAction = async (): Promise<void> => {
  await api.post("/auth/logout");
};

export const forgotPasswordAction = async (
  payload: ForgotPasswordRequestDTO,
): Promise<void> => {
  await api.post("/auth/forgot-password", payload);
};

export const verifyOtpAction = async (
  payload: VerifyOtpRequestDTO,
): Promise<void> => {
  await api.post("/auth/verify-otp", payload);
};

export const resendOtpAction = async (): Promise<void> => {
  await api.post("/auth/resend-otp");
};

export const resetPasswordAction = async (
  payload: ResetPasswordRequestDTO,
): Promise<void> => {
  await api.post("/auth/reset-password", payload);
};

export const verifyEmailAction = async (
  payload: VerifyEmailRequestDTO,
): Promise<VerifyEmailResponseDTO> => {
  const { data } = await api.post<VerifyEmailResponseDTO>(
    "/auth/verify-email",
    payload,
  );

  return data;
};
