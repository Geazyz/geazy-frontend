import { isAxiosError } from "axios";
import api from "@/shared/lib/axios";
import { sessionApiConfig } from "@/shared/lib/session-api";
import {
  endAuthSession,
  setAuthSession,
  withAuthSession,
} from "@/shared/lib/auth-session";
import type {
  LoginRequestDTO,
  RegisterRequestDTO,
  AuthMeResponseDTO,
  ForgotPasswordRequestDTO,
  VerifyOtpRequestDTO,
  ResetPasswordRequestDTO,
  VerifyEmailRequestDTO,
  VerifyEmailResponseDTO,
  ApiResponseDTO,
  AuthSessionDTO,
  AuthUserDTO,
} from "./dto";

export const loginAction = async (
  payload: LoginRequestDTO,
): Promise<AuthMeResponseDTO> => {
  const { data } = await api.post<ApiResponseDTO<AuthSessionDTO>>(
    "/auth/login",
    payload,
    sessionApiConfig(),
  );

  if (!data.success || !data.data?.access_token || !data.data.user) {
    throw new Error(data.error?.message ?? "Sesi tidak tersedia.");
  }

  setAuthSession(data.data);

  return { user: data.data.user };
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
    const result = await withAuthSession((token) =>
      api.get<ApiResponseDTO<AuthUserDTO>>("/auth/me", {
        signal,
        headers: { Authorization: `Bearer ${token}` },
      }),
    );

    return result?.data.data ? { user: result.data.data } : null;
  } catch (error) {
    if (isAxiosError(error) && error.response?.status === 401) {
      return null;
    }

    throw error;
  }
};

export const logoutAction = async (): Promise<void> => {
  await endAuthSession();
};

export const changePasswordAction = async (payload: {
  old_password: string;
  new_password: string;
}): Promise<void> => {
  const result = await withAuthSession((token) =>
    api.post("/auth/change-password", payload, {
      headers: { Authorization: `Bearer ${token}` },
    }),
  );

  if (!result) throw new Error("Sesi tidak tersedia.");
};

export const forgotPasswordAction = async (
  payload: ForgotPasswordRequestDTO,
): Promise<void> => {
  await api.post("/auth/forgot-password", payload);
};

export const verifyOtpAction = async (
  payload: VerifyOtpRequestDTO,
): Promise<string> => {
  const { data } = await api.post<
    ApiResponseDTO<{ reset_token?: string; token?: string }>
  >("/auth/verify-otp", payload);

  const token = data.data?.reset_token ?? data.data?.token;

  if (!data.success || !token) {
    throw new Error(data.error?.message ?? "Token pemulihan tidak tersedia.");
  }

  return token;
};

export const resendOtpAction = async (
  payload: ForgotPasswordRequestDTO,
): Promise<void> => {
  await api.post("/auth/resend-otp", payload);
};

export const resetPasswordAction = async (
  payload: ResetPasswordRequestDTO,
): Promise<void> => {
  await api.post("/auth/reset-password", payload);

  setAuthSession(null);
};

export const verifyEmailAction = async (
  payload: VerifyEmailRequestDTO,
): Promise<ApiResponseDTO<AuthMeResponseDTO>> => {
  const { data } = await api.post<VerifyEmailResponseDTO>(
    "/auth/verify-email",
    payload,
    sessionApiConfig(),
  );

  if (
    data.success &&
    data.data?.access_token &&
    data.data.user?.email_verified
  ) {
    setAuthSession(data.data);
  }
  const { data: session, ...response } = data;

  return {
    ...response,
    data: session?.access_token && session.user ? { user: session.user } : null,
  };
};

export const resendVerificationAction = async (
  email: string,
): Promise<void> => {
  await api.post("/auth/resend-verification", { email });
};
