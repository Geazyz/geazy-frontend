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

export interface LoginResponseDTO {
  email: string;
  password: string;
}

export interface AuthMeResponseDTO {
  user: AuthUserDTO;
}
