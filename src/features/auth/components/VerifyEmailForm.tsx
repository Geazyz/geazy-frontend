"use client";

import Link from "next/link";
import { Mail, KeyRound } from "lucide-react";
import AuthInput from "@/features/auth/components/AuthInput";
import RecoveryButton from "@/features/auth/components/RecoveryButton";
import { useVerifyEmailForm } from "@/features/auth/hooks/useVerifyEmailForm";

const VerifyEmailForm = () => {
  const { register, errors, isSubmitting, handleVerifyEmail } =
    useVerifyEmailForm();

  return (
    <form
      onSubmit={handleVerifyEmail}
      noValidate
      className="flex flex-col gap-5"
    >
      <div className="space-y-1">
        <AuthInput
          id="verify-email"
          label="Alamat Email"
          icon={Mail}
          type="email"
          placeholder="Masukkan alamat email"
          autoComplete="email"
          disabled={isSubmitting}
          {...register("email")}
        />

        {errors.email && (
          <p className="text-xs text-red-600">{errors.email.message}</p>
        )}
      </div>

      <div className="space-y-1">
        <AuthInput
          id="verify-email-otp"
          label="Kode OTP"
          icon={KeyRound}
          type="text"
          inputMode="numeric"
          autoComplete="one-time-code"
          maxLength={5}
          placeholder="Masukkan 5 digit OTP"
          disabled={isSubmitting}
          {...register("otp")}
        />

        {errors.otp ? (
          <p className="text-xs text-red-600">{errors.otp.message}</p>
        ) : (
          <p className="text-secondary-dark text-xs">
            Masukkan 5 digit kode verifikasi email.
          </p>
        )}
      </div>

      <RecoveryButton label="Verifikasi Email" isSubmitting={isSubmitting} />

      <p className="text-secondary-dark text-center text-sm">
        Sudah terverifikasi?{" "}
        <Link href="/login" className="text-primary font-bold hover:underline">
          Masuk Sekarang
        </Link>
      </p>
    </form>
  );
};

export default VerifyEmailForm;
