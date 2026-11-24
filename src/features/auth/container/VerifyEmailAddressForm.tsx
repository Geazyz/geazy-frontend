"use client";

import Link from "next/link";
import { ArrowRight, LoaderCircle, Mail, MailCheck } from "lucide-react";
import { Button } from "@/shared/components/ui/button";
import AuthInput from "@/features/auth/components/AuthInput";
import RecoveryHeader from "@/features/auth/components/RecoveryHeader";
import { useAuthAnimation } from "@/features/auth/animations/auth.animation";
import { useVerifyEmailAddressForm } from "@/features/auth/hooks/useVerifyEmailAddressForm";

const VerifyEmailAddressForm = () => {
  const containerRef = useAuthAnimation();
  const { register, isSubmitting, handleContinue } =
    useVerifyEmailAddressForm();

  return (
    <div ref={containerRef} className="w-full">
      <RecoveryHeader
        title="Verifikasi Email"
        description="Masukkan alamat email yang digunakan saat mendaftar untuk melanjutkan verifikasi akun Geazy."
        icon={MailCheck}
      />

      <form
        onSubmit={handleContinue}
        className="flex flex-col gap-5"
        noValidate
      >
        <div data-auth-animate className="space-y-1.5">
          <AuthInput
            id="verification-email"
            label="Alamat Email"
            icon={Mail}
            type="email"
            placeholder="Masukkan alamat email"
            autoComplete="email"
            disabled={isSubmitting}
            {...register("email")}
          />
        </div>

        <div data-auth-animate>
          <Button
            type="submit"
            disabled={isSubmitting}
            className="group border-primary-dark bg-accent text-primary h-12 w-full cursor-pointer gap-3 rounded-xl border text-base font-semibold transition-all duration-300 hover:-translate-y-1 hover:bg-[#EDCC94] hover:shadow-md active:translate-y-0 disabled:opacity-60"
          >
            {isSubmitting ? (
              <>
                <LoaderCircle className="size-5 animate-spin" />
                Memproses...
              </>
            ) : (
              <>
                Lanjutkan
                <ArrowRight className="size-5" />
              </>
            )}
          </Button>
        </div>
      </form>

      <p
        data-auth-animate
        className="text-secondary-dark mt-7 text-center text-sm"
      >
        Sudah memverifikasi email?{" "}
        <Link href="/login" className="text-primary font-bold hover:underline">
          Masuk Sekarang
        </Link>
      </p>
    </div>
  );
};

export default VerifyEmailAddressForm;
