"use client";

import { loginPaths } from "@/features/auth/utils/login-paths";

import Link from "next/link";
import { ArrowLeft, ShieldCheck } from "lucide-react";
import { Controller } from "react-hook-form";
import { REGEXP_ONLY_DIGITS } from "input-otp";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/shared/components/ui/input-otp";
import RecoveryHeader from "@/features/auth/components/RecoveryHeader";
import RecoveryButton from "@/features/auth/components/RecoveryButton";
import { useVerifyOtpForm } from "@/features/auth/hooks/useVerifyOtpForm";
import { useAuthAnimation } from "@/features/auth/animations/auth.animation";

const VerifyOtpForm = () => {
  const containerRef = useAuthAnimation();
  const {
    control,
    errors,
    isSubmitting,
    isResending,
    handleVerifyOtp,
    handleResendOtp,
  } = useVerifyOtpForm();

  return (
    <div ref={containerRef} className="w-full">
      <RecoveryHeader
        title="Verifikasi Email"
        description="Jika email kamu terdaftar, kami telah mengirimkan kode verifikasi. Masukkan 5 digit kode OTP untuk melanjutkan."
        icon={ShieldCheck}
      />

      <form
        onSubmit={handleVerifyOtp}
        className="flex flex-col gap-6"
        noValidate
      >
        <div data-auth-animate className="flex flex-col items-center gap-3">
          <label htmlFor="otp" className="text-primary text-sm font-semibold">
            Kode Verifikasi
          </label>

          <Controller
            name="otp"
            control={control}
            render={({ field }) => (
              <InputOTP
                id="otp"
                ref={field.ref}
                name={field.name}
                value={field.value}
                onChange={field.onChange}
                onBlur={field.onBlur}
                maxLength={5}
                pattern={REGEXP_ONLY_DIGITS}
                inputMode="numeric"
                autoComplete="one-time-code"
                disabled={isSubmitting || isResending}

                containerClassName="w-full justify-center"
              >
                <InputOTPGroup className="grid w-full grid-cols-5 gap-1.5 sm:gap-2">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <InputOTPSlot
                      key={index}
                      index={index}
                      className="border-primary-dark/40 bg-background text-primary data-[active=true]:border-primary data-[active=true]:ring-primary/20 aspect-square h-auto w-full rounded-xl border text-lg font-bold shadow-none first:rounded-xl last:rounded-xl sm:text-2xl"
                    />
                  ))}
                </InputOTPGroup>
              </InputOTP>
            )}
          />

          {errors.otp && (
            <p
              id="otp-error"
              role="alert"
              className="text-destructive text-center text-xs"
            >
              {errors.otp.message}
            </p>
          )}
        </div>

        <RecoveryButton
          label="Verifikasi Kode"
          isSubmitting={isSubmitting}
          disabled={isResending}
        />
      </form>

      <div
        data-auth-animate
        className="mt-6 flex flex-wrap items-center justify-center gap-1.5 text-center text-sm"
      >
        <span className="text-secondary-dark">Belum menerima kode?</span>

        <button
          type="button"
          onClick={handleResendOtp}
          disabled={isSubmitting || isResending}
          className="text-primary cursor-pointer font-bold transition-colors hover:underline disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isResending ? "Mengirim..." : "Kirim Ulang"}
        </button>
      </div>

      <p
        data-auth-animate
        className="text-secondary-dark mt-3 text-center text-xs leading-relaxed"
      >
        Periksa juga folder spam atau junk mail.
      </p>

      <div
        data-auth-animate
        className="border-primary-dark/20 mt-7 flex justify-center border-t pt-6"
      >
        <Link
          href={loginPaths.forgotPassword}
          className="group text-secondary-dark hover:text-primary flex items-center gap-2 text-sm font-semibold transition-colors duration-300"
        >
          <ArrowLeft className="size-4 stroke-[1.8] transition-transform duration-300 group-hover:-translate-x-1" />
          Ganti Alamat Email
        </Link>
      </div>
    </div>
  );
};

export default VerifyOtpForm;
