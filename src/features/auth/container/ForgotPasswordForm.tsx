"use client";

import Link from "next/link";
import { ArrowLeft, KeyRound, Mail } from "lucide-react";
import AuthInput from "@/features/auth/components/AuthInput";
import RecoveryHeader from "@/features/auth/components/RecoveryHeader";
import RecoveryButton from "@/features/auth/components/RecoveryButton";
import { useForgotPasswordForm } from "@/features/auth/hooks/useForgotPassword";
import { useAuthAnimation } from "@/features/auth/animations/auth.animation";

const ForgotPasswordForm = () => {
  const containerRef = useAuthAnimation();
  const { register, errors, isSubmitting, handleForgotPassword } =
    useForgotPasswordForm();

  return (
    <div ref={containerRef} className="w-full">
      <RecoveryHeader
        title="Lupa Kata Sandi?"
        description="Jangan khawatir! Masukkan alamat email akun Geazy untuk mendapatkan kode verifikasi."
        icon={KeyRound}
      />

      <form
        onSubmit={handleForgotPassword}
        className="flex flex-col gap-5"
        noValidate
      >
        <div data-auth-animate>
          <AuthInput
            id="email"
            label="Alamat Email"
            icon={Mail}
            type="email"
            placeholder="Masukkan alamat email"
            autoComplete="email"
            error={errors.email?.message}
            disabled={isSubmitting}
            {...register("email")}
          />
        </div>

        <RecoveryButton label="Kirim Kode OTP" isSubmitting={isSubmitting} />
      </form>

      <div data-auth-animate className="mt-7 flex justify-center">
        <Link
          href="/login"
          className="group text-secondary-dark hover:text-primary flex items-center gap-2 text-sm font-semibold transition-colors duration-300"
        >
          <ArrowLeft className="size-4 stroke-[1.8] transition-transform duration-300 group-hover:-translate-x-1" />
          Kembali ke Halaman Masuk
        </Link>
      </div>
    </div>
  );
};

export default ForgotPasswordForm;
