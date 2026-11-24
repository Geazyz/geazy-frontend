import { z } from "zod";

const emailSchema = z
  .string()
  .trim()
  .min(1, "Alamat email wajib diisi")
  .pipe(z.email("Format alamat email tidak valid"));

const passwordSchema = z
  .string()
  .min(8, "Kata sandi minimal 8 karakter")
  .max(128, "Kata sandi maksimal 128 karakter");

const confirmPasswordSchema = z
  .string()
  .min(1, "Konfirmasi kata sandi wajib diisi");

export const loginSchema = z.object({
  email: emailSchema,
  password: z.string().min(1, "Kata sandi wajib diisi"),
  remember: z.boolean(),
});

export const verifyEmailSchema = z.object({
  email: emailSchema,

  otp: z
    .string()
    .trim()
    .min(1, "Kode OTP wajib diisi")
    .regex(/^\d{5}$/, "Kode OTP harus terdiri dari 5 digit angka"),
});

export const registerSchema = z
  .object({
    display_name: z
      .string()
      .trim()
      .min(2, "Nama lengkap minimal 2 karakter")
      .max(100, "Nama lengkap maksimal 100 karakter"),
    email: emailSchema,
    password: passwordSchema,
    confirmPassword: confirmPasswordSchema,
  })
  .superRefine((data, ctx) => {
    if (data.password !== data.confirmPassword) {
      ctx.addIssue({
        code: "custom",
        path: ["confirmPassword"],
        message: "Konfirmasi kata sandi tidak sesuai",
      });
    }

    const nameParts = data.display_name
      .toLowerCase()
      .split(/\s+/)
      .filter((part) => part.length >= 4);

    const emailUsername = data.email.split("@")[0].toLowerCase();

    const emailParts = emailUsername
      .split(/[._+-]/)
      .filter((part) => part.length >= 4);

    const personalInformation = [...nameParts, ...emailParts];

    const normalizedPassword = data.password.toLowerCase();

    const containsPersonalInfo = personalInformation.some((part) =>
      normalizedPassword.includes(part),
    );

    if (containsPersonalInfo) {
      ctx.addIssue({
        code: "custom",
        path: ["password"],
        message:
          "Kata sandi tidak boleh mengandung nama atau bagian alamat email.",
      });
    }
  });

export const forgotPasswordSchema = z.object({
  email: emailSchema,
});

export const verifyOtpSchema = z.object({
  otp: z
    .string()
    .min(1, "Kode OTP wajib diisi")
    .pipe(
      z.string().regex(/^\d{6}$/, "Kode OTP harus terdiri dari 6 digit angka"),
    ),
});

export const resetPasswordSchema = z
  .object({
    password: passwordSchema,
    confirmPassword: confirmPasswordSchema,
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Konfirmasi kata sandi tidak sesuai",
    path: ["confirmPassword"],
  });

export const verifyEmailAddressSchema = verifyEmailSchema.pick({
  email: true,
});

export const verifyEmailOtpSchema = verifyEmailSchema.pick({
  otp: true,
});

export type LoginFormData = z.infer<typeof loginSchema>;
export type RegisterFormData = z.infer<typeof registerSchema>;
export type ForgotPasswordFormData = z.infer<typeof forgotPasswordSchema>;
export type VerifyOtpFormData = z.infer<typeof verifyOtpSchema>;
export type ResetPasswordFormData = z.infer<typeof resetPasswordSchema>;
export type VerifyEmailFormData = z.infer<typeof verifyEmailSchema>;
export type VerifyEmailAddressFormData = z.infer<
  typeof verifyEmailAddressSchema
>;
export type VerifyEmailOtpFormData = z.infer<typeof verifyEmailOtpSchema>;
