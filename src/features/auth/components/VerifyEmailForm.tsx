"use client";

import Link from "next/link";
import { Controller } from "react-hook-form";
import { REGEXP_ONLY_DIGITS } from "input-otp";
import { ArrowRight, LoaderCircle, Mail, MailCheck } from "lucide-react";
import { Button } from "@/shared/components/ui/button";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/shared/components/ui/input-otp";
import AuthInput from "@/features/auth/components/AuthInput";
import RecoveryHeader from "@/features/auth/components/RecoveryHeader";
import { useVerifyEmailForm } from "@/features/auth/hooks/useVerifyEmailForm";
import { useAuthAnimation } from "@/features/auth/animations/auth.animation";

const VerifyEmailForm = () => {
  const containerRef = useAuthAnimation();

  const { register, control, errors, isSubmitting, handleVerifyEmail } =
    useVerifyEmailForm();

  return (
    <div ref={containerRef} className="w-full">
      <RecoveryHeader
        title="Verifikasi Email"
        description="Kami telah mengirimkan kode verifikasi ke email kamu. Masukkan 5 digit kode tersebut untuk mengaktifkan akun Geazy."
        icon={MailCheck}
      />

      <form
        onSubmit={handleVerifyEmail}
        className="flex flex-col gap-6"
        noValidate
      >
        <div data-auth-animate className="space-y-1.5">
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

        <div data-auth-animate className="flex flex-col gap-3">
          <label className="text-primary text-sm font-semibold">
            Kode Verifikasi
          </label>

          <Controller
            name="otp"
            control={control}
            render={({ field }) => (
              <InputOTP
                maxLength={5}
                pattern={REGEXP_ONLY_DIGITS}
                value={field.value}
                onChange={field.onChange}
                onBlur={field.onBlur}
                disabled={isSubmitting}
                containerClassName="w-full justify-center"
              >
                <InputOTPGroup className="gap-3">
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
              Masukkan 5 digit kode OTP dari email.
            </p>
          )}
        </div>

        <div data-auth-animate className="mt-2">
          <Button
            type="submit"
            disabled={isSubmitting}
            className="group border-primary-dark bg-accent text-primary h-12 w-full cursor-pointer gap-3 rounded-xl border text-base font-semibold transition-all duration-300 ease-out hover:-translate-y-1 hover:bg-[#EDCC94] hover:shadow-md active:translate-y-0 active:scale-95 active:shadow-none disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSubmitting ? (
              <>
                <LoaderCircle className="size-5 animate-spin" />
                Memverifikasi...
              </>
            ) : (
              <>
                Verifikasi Email
                <ArrowRight className="size-5 stroke-[1.8] transition-transform duration-300 group-hover:translate-x-1 group-active:translate-x-0" />
              </>
            )}
          </Button>
        </div>
      </form>

      <p
        data-auth-animate
        className="text-secondary-dark mt-7 text-center text-sm"
      >
        Sudah melakukan verifikasi?{" "}
        <Link
          href="/login"
          className="text-primary font-bold transition-colors hover:underline"
        >
          Masuk Sekarang
        </Link>
      </p>
    </div>
  );
};

export default VerifyEmailForm;
