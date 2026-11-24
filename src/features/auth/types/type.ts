import { ComponentProps, ComponentPropsWithRef } from "react";
import { Input } from "@/shared/components/ui/input";
import { LucideIcon } from "lucide-react";
import type { z } from "zod";
import {
  loginSchema,
  registerSchema,
  forgotPasswordSchema,
  resetPasswordSchema,
  verifyOtpSchema,
} from "../schemas/auth.schema";

export interface GoogleButtonProps {
  label: string;
  onClick: () => void;
}

export interface AuthInputProps extends ComponentPropsWithRef<"input"> {
  id: string;
  label: string;
  icon: LucideIcon;
}

export interface PasswordInputProps extends Omit<
  ComponentPropsWithRef<"input">,
  "type"
> {
  id: string;
  label: string;
}

export interface PasswordInputProps extends ComponentProps<typeof Input> {
  label: string;
  error?: string;
}

export interface AuthDividerProps {
  label: string;
}

export interface RecoveryHeaderProps {
  title: string;
  description: string;
  icon: LucideIcon;
}

export interface RecoveryButtonProps {
  label: string;
  isSubmitting: boolean;
  disabled?: boolean;
}

export type LoginFormData = z.infer<typeof loginSchema>;
export type RegisterFormData = z.infer<typeof registerSchema>;
export type ForgotPasswordFormData = z.infer<typeof forgotPasswordSchema>;
export type VerifyOtpFormData = z.infer<typeof verifyOtpSchema>;
export type ResetPasswordFormData = z.infer<typeof resetPasswordSchema>;
