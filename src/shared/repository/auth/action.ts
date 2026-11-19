import { isAxiosError } from "axios";
import api from "@/shared/lib/axios";
import type {
  LoginRequestDTO,
  RegisterRequestDTO,
  AuthMeResponseDTO,
  ForgotPasswordRequestDTO,
  VerifyOtpRequestDTO,
  ResetPasswordRequestDTO,
} from "@/shared/repository/auth/dto";

export const loginAction = async (payload: LoginRequestDTO): Promise<void> => {
  await api.post("/auth/login", payload);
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
    const response = await api.get<AuthMeResponseDTO>("/auth/me", { signal });

    return response.data;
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
