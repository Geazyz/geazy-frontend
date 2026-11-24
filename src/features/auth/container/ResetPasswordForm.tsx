"use client";

import { loginPaths } from "@/features/auth/utils/login-paths";

import Link from "next/link";
import { ArrowLeft, LockKeyhole } from "lucide-react";
import PasswordInput from "@/features/auth/components/PasswordInput";
import RecoveryHeader from "@/features/auth/components/RecoveryHeader";
import RecoveryButton from "@/features/auth/components/RecoveryButton";
import { useResetPasswordForm } from "@/features/auth/hooks/useResetPasswordForm";
import { useAuthAnimation } from "@/features/auth/animations/auth.animation";

const ResetPasswordForm = () => {
  const containerRef = useAuthAnimation();
  const { register, errors, isSubmitting, handleResetPassword } =
    useResetPasswordForm();

  return (
    <div ref={containerRef} className="w-full">
      <RecoveryHeader
        title="Buat Kata Sandi Baru"
        description="Gunakan kata sandi baru untuk menjaga keamanan akun Geazy kamu."
        icon={LockKeyhole}
      />

      <form
        onSubmit={handleResetPassword}
        className="flex flex-col gap-5"
        noValidate
      >
        <div data-auth-animate className="flex flex-col gap-1.5">
          <PasswordInput
            id="password"
            label="Kata Sandi Baru"
            placeholder="Buat kata sandi baru"
            autoComplete="new-password"
            error={errors.password?.message}
            disabled={isSubmitting}
            {...register("password", {
              deps: ["confirmPassword"],
            })}
          />

          {!errors.password && (
            <p className="text-secondary-dark text-xs">Minimal 10 karakter.</p>
          )}
        </div>

        <div data-auth-animate>
          <PasswordInput
            id="confirmPassword"
            label="Konfirmasi Kata Sandi"
            placeholder="Ulangi kata sandi baru"
            autoComplete="new-password"
            error={errors.confirmPassword?.message}
            disabled={isSubmitting}
            {...register("confirmPassword")}
          />
        </div>

        <RecoveryButton label="Simpan Kata Sandi" isSubmitting={isSubmitting} />
      </form>

      <div data-auth-animate className="mt-7 flex justify-center">
        <Link
          href={loginPaths.forgotPassword}
          className="group text-secondary-dark hover:text-primary flex items-center gap-2 text-sm font-semibold transition-colors duration-300"
        >
          <ArrowLeft className="size-4 stroke-[1.8] transition-transform duration-300 group-hover:-translate-x-1" />
          Mulai Ulang Pemulihan
        </Link>
      </div>
    </div>
  );
};

export default ResetPasswordForm;
