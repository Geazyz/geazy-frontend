"use client";

import { loginPaths } from "@/features/auth/utils/login-paths";

import Link from "next/link";
import { Controller } from "react-hook-form";
import { REGEXP_ONLY_DIGITS } from "input-otp";
import { ArrowLeft, ArrowRight, LoaderCircle, MailCheck } from "lucide-react";
import { Button } from "@/shared/components/ui/button";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/shared/components/ui/input-otp";
import RecoveryHeader from "@/features/auth/components/RecoveryHeader";
import { useAuthAnimation } from "@/features/auth/animations/auth.animation";
import { useVerifyEmailOtpForm } from "@/features/auth/hooks/useVerifyEmailOtpForm";

const VerifyEmailOtpForm = () => {
  const containerRef = useAuthAnimation();
  const { email, control, errors, isSubmitting, isResending, handleResend, handleVerifyOtp } =
    useVerifyEmailOtpForm();

  return (
    <div ref={containerRef} className="w-full">
      <RecoveryHeader
        title="Masukkan Kode OTP"
        description="Masukkan kode verifikasi 5 digit yang dikirim ke alamat email kamu."
        icon={MailCheck}
      />

      <div data-auth-animate className="mb-7 text-center">
        <p className="text-secondary-dark text-sm">Email yang diverifikasi</p>

        <p className="text-primary mt-1 text-sm font-semibold break-all">
          {email ?? "Memuat email..."}
        </p>

        <Link
          href={loginPaths.verifyEmail}
          className="text-secondary-dark mt-2 inline-flex items-center gap-1 text-xs font-semibold hover:underline"
        >
          <ArrowLeft className="size-3.5" />
          Ubah Email
        </Link>
      </div>

      <form
        onSubmit={handleVerifyOtp}
        className="flex flex-col gap-6"
        noValidate
      >
        <div data-auth-animate className="flex flex-col gap-3">
          <label
            htmlFor="verification-otp"
            className="text-primary text-sm font-semibold"
          >
            Kode Verifikasi
          </label>

          <Controller
            name="otp"
            control={control}
            render={({ field }) => (
              <InputOTP
                id="verification-otp"
                ref={field.ref}
                maxLength={5}
                pattern={REGEXP_ONLY_DIGITS}
                value={field.value ?? ""}
                onChange={field.onChange}
                onBlur={field.onBlur}
                disabled={isSubmitting || !email}
                containerClassName="w-full justify-center"
              >
                <InputOTPGroup className="gap-2 sm:gap-3">
                  {Array.from({ length: 5 }, (_, index) => (
                    <InputOTPSlot
                      key={index}
                      index={index}
                      className="border-primary-dark/40 text-primary data-[active=true]:border-primary data-[active=true]:ring-primary/20 size-12 rounded-xl border-l bg-white text-xl font-bold shadow-none first:rounded-xl last:rounded-xl sm:size-14"
                    />
                  ))}
                </InputOTPGroup>
              </InputOTP>
            )}
          />

          {errors.otp ? (
            <p className="text-center text-xs text-red-600">
              {errors.otp.message}
            </p>
          ) : (
            <p className="text-secondary-dark text-center text-xs">
              Masukkan 5 digit kode dari email.
            </p>
          )}
        </div>

        <div data-auth-animate className="mt-2">
          <Button
            type="submit"
            disabled={isSubmitting || !email}
            className="group border-primary-dark bg-accent text-primary h-12 w-full cursor-pointer gap-3 rounded-xl border text-base font-semibold transition-all duration-300 hover:-translate-y-1 hover:bg-[#EDCC94] hover:shadow-md active:translate-y-0 disabled:opacity-60"
          >
            {isSubmitting ? (
              <>
                <LoaderCircle className="size-5 animate-spin" />
                Memverifikasi...
              </>
            ) : (
              <>
                Verifikasi Email
                <ArrowRight className="size-5" />
              </>
            )}
          </Button>
        </div>
      </form>

      <div className="mt-4 text-center">
        <Button type="button" variant="ghost" disabled={!email || isResending || isSubmitting} onClick={handleResend}>
          {isResending ? "Mengirim kode…" : "Kirim ulang kode"}
        </Button>
      </div>

      <p
        data-auth-animate
        className="text-secondary-dark mt-7 text-center text-sm"
      >
        Sudah berhasil verifikasi?{" "}
        <Link href="/login" className="text-primary font-bold hover:underline">
          Masuk Sekarang
        </Link>
      </p>
    </div>
  );
};

export default VerifyEmailOtpForm;
