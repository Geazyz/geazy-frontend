"use client";

import Link from "next/link";
import { ArrowRight, Mail, UserRound, LoaderCircle } from "lucide-react";
import { Button } from "@/shared/components/ui/button";
import AuthInput from "@/features/auth/components/AuthInput";
import PasswordInput from "@/features/auth/components/PasswordInput";
import GoogleButton from "@/features/auth/components/GoogleButton";
import AuthDivider from "@/features/auth/components/AuthDivider";
import { useRegisterForm } from "@/features/auth/hooks/useRegisterForm";
import { useAuthAnimation } from "@/features/auth/animations/auth.animation";

const RegisterForm = () => {
  const containerRef = useAuthAnimation();

  const {
    register,
    errors,
    isSubmitting,
    handleRegister,
    handleGoogleRegister,
  } = useRegisterForm();

  return (
    <div ref={containerRef} className="w-full">
      <div className="mb-7">
        <h1
          data-auth-animate
          className="text-primary text-3xl leading-tight font-bold tracking-tight sm:text-4xl lg:text-[42px]"
        >
          Mulai Perjalanan
          <span className="block">Si Kecil!</span>
        </h1>
        <p
          data-auth-animate
          className="text-secondary-dark mt-3 text-sm leading-relaxed sm:text-base"
        >
          Buat akun Geazy untuk menemani setiap langkah tumbuh sehat si kecil.
        </p>
      </div>

      <div data-auth-animate>
        <GoogleButton
          label="Daftar dengan Google"
          onClick={handleGoogleRegister}
        />
      </div>

      <div data-auth-animate>
        <AuthDivider label="atau daftar dengan email" />
      </div>

      <form
        onSubmit={handleRegister}
        className="flex flex-col gap-4"
        noValidate
      >
        <div data-auth-animate>
          <AuthInput
            id="name"
            label="Nama Lengkap"
            icon={UserRound}
            type="text"
            placeholder="Masukkan nama lengkap"
            autoComplete="name"
            disabled={isSubmitting}
            {...register("display_name")}
          />
        </div>

        <div data-auth-animate>
          <AuthInput
            id="email"
            label="Alamat Email"
            icon={Mail}
            type="email"
            placeholder="Masukkan alamat email"
            autoComplete="email"
            disabled={isSubmitting}
            {...register("email")}
          />
        </div>

        <div data-auth-animate className="flex flex-col gap-1.5">
          <PasswordInput
            id="password"
            label="Kata Sandi"
            placeholder="Buat kata sandi"
            autoComplete="new-password"
            error={errors.password?.message}
            disabled={isSubmitting}
            {...register("password", {
              deps: ["confirmPassword"],
            })}
          />

          {!errors.password && (
            <p id="password-hint" className="text-secondary-dark text-xs">
              Minimal 10 karakter. Hindari kata sandi umum, urutan angka, atau
              informasi pribadi.
            </p>
          )}
        </div>

        <div data-auth-animate>
          <PasswordInput
            id="confirmPassword"
            label="Konfirmasi Kata Sandi"
            placeholder="Ulangi kata sandi"
            autoComplete="new-password"
            error={errors.confirmPassword?.message}
            disabled={isSubmitting}
            {...register("confirmPassword")}
          />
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
                Memproses...
              </>
            ) : (
              <>
                Daftar Sekarang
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
        Sudah punya akun?{" "}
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

export default RegisterForm;
