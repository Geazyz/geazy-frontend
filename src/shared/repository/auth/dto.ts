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
  otp: string;
}

export interface ResetPasswordRequestDTO {
  password: string;
}

export interface AuthUserDTO {
  id: string;
  name: string;
  email: string;
}

export interface VerifyEmailRequestDTO {
  email: string;
  otp: string;
}

export interface VerifyEmailUserDTO {
  id: string;
  display_name: string;
  email: string;
  email_verified: boolean;
  avatar_url: string | null;
  created_at: string;
  role: string;
}

export interface VerifyEmailResponseDTO {
  success: boolean;

  data: {
    access_token: string;
    expires_in: number;
    user: VerifyEmailUserDTO;
  } | null;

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

export interface LoginResponseDTO {
  email: string;
  password: string;
}

export interface AuthMeResponseDTO {
  user: AuthUserDTO;
}
