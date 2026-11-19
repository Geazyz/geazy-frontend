"use client";

import Link from "next/link";
import { ArrowRight, Mail, LoaderCircle } from "lucide-react";
import { Button } from "@/shared/components/ui/button";
import AuthInput from "@/features/auth/components/AuthInput";
import PasswordInput from "@/features/auth/components/PasswordInput";
import GoogleButton from "@/features/auth/components/GoogleButton";
import AuthDivider from "@/features/auth/components/AuthDivider";
import { useLoginForm } from "@/features/auth/hooks/useLoginForm";
import { useAuthAnimation } from "@/features/auth/animations/auth.animation";

const LoginForm = () => {
  const containerRef = useAuthAnimation();
  const { register, errors, isSubmitting, handleLogin, handleGoogleLogin } =
    useLoginForm();

  return (
    <div ref={containerRef} className="w-full">
      <div className="mb-8">
        <h1
          data-auth-animate
          className="text-primary text-3xl leading-tight font-bold tracking-tight sm:text-4xl lg:text-[42px]"
        >
          Selamat Datang
          <span className="block">Kembali!</span>
        </h1>

        <p
          data-auth-animate
          className="text-secondary-dark mt-4 text-sm leading-relaxed sm:text-base"
        >
          Yuk, lanjutkan perjalanan tumbuh sehat si kecil bersama Geazy.
        </p>
      </div>

      <div data-auth-animate>
        <GoogleButton label="Masuk dengan Google" onClick={handleGoogleLogin} />
      </div>

      <div data-auth-animate>
        <AuthDivider label="atau masuk dengan email" />
      </div>

      <form onSubmit={handleLogin} className="flex flex-col gap-5" noValidate>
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

        <div data-auth-animate>
          <PasswordInput
            id="password"
            label="Kata Sandi"
            placeholder="Masukkan kata sandi"
            autoComplete="current-password"
            error={errors.password?.message}
            disabled={isSubmitting}
            {...register("password")}
          />
        </div>

        <div
          data-auth-animate
          className="flex items-center justify-between gap-3"
        >
          <label className="text-secondary-dark flex cursor-pointer items-center gap-2 text-sm">
            <input
              type="checkbox"
              disabled={isSubmitting}
              className="accent-primary size-4 cursor-pointer"
              {...register("remember")}
            />
            Ingat saya
          </label>
          <Link
            href="/forgot-password"
            className="text-primary text-sm font-semibold hover:underline"
          >
            Lupa kata sandi?
          </Link>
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
                Masuk
                <ArrowRight className="size-5 stroke-[1.8] transition-transform duration-300 group-hover:translate-x-1 group-active:translate-x-0" />
              </>
            )}
          </Button>
        </div>
      </form>

      <p
        data-auth-animate
        className="text-secondary-dark mt-8 text-center text-sm"
      >
        Belum punya akun?{" "}
        <Link
          href="/register"
          className="text-primary font-bold transition-colors hover:underline"
        >
          Daftar Sekarang
        </Link>
      </p>
    </div>
  );
};

export default LoginForm;
