export interface LoginRequestDTO {
  email: string;
  password: string;
}

export interface RegisterRequestDTO {
  display_name: string;
  email: string;
  password: string;
}

export interface ForgotPasswordRequestDTO {
  email: string;
}

export interface VerifyOtpRequestDTO {
  email: string;
  otp: string;
}

export interface ResetPasswordRequestDTO {
  password: string;
  reset_token: string;
}

export interface AuthUserDTO {
  id: string;
  display_name: string;
  email: string;
  email_verified: boolean;
  avatar_url: string | null;
  created_at: string;
  role: string;
}

export interface VerifyEmailRequestDTO {
  email: string;
  otp: string;
}

export interface AuthSessionDTO {
  access_token: string;
  expires_in: number;
  user: AuthUserDTO;
}

export interface ApiResponseDTO<T> {
  success: boolean;
  data: T | null;
  error?: {
    code: string;
    message: string;
    details?: {
      field: string;
      message: string;
      tag: string;
      value: string;
    }[];
  } | null;

  request_id?: string;
}

export type VerifyEmailResponseDTO = ApiResponseDTO<AuthSessionDTO>;
export interface AuthMeResponseDTO {
  user: AuthUserDTO;
}
