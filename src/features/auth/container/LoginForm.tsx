"use client";

import Link from "next/link";
import { ArrowRight, Mail, LoaderCircle } from "lucide-react";
import { useForm, type SubmitErrorHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/shared/components/ui/button";
import { toast } from "@/shared/components/ui/toast";
import AuthInput from "@/features/auth/components/AuthInput";
import PasswordInput from "@/features/auth/components/PasswordInput";
import GoogleButton from "@/features/auth/components/GoogleButton";
import AuthDivider from "@/features/auth/components/AuthDivider";
import { loginSchema } from "@/features/auth/schemas/auth.schema";
import type { LoginFormData } from "@/features/auth/types/type";

const LoginForm = () => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    mode: "onTouched",
    defaultValues: {
      email: "",
      password: "",
      remember: false,
    },
  });

  const onSubmit = async (data: LoginFormData) => {
    try {
      // TODO: Integrasikan dengan API login.
      // await login(data);

      toast.add({
        title: "Login belum tersedia",
        description: "Autentikasi belum terhubung dengan server.",
        type: "info",
      });
    } catch {
      toast.add({
        title: "Gagal Masuk",
        description: "Terjadi kesalahan. Silakan coba kembali.",
        type: "error",
      });
    }
  };

  const onError: SubmitErrorHandler<LoginFormData> = (errors) => {
    toast.add({
      title: "Validasi Gagal",
      description:
        errors.email?.message ??
        errors.password?.message ??
        errors.remember?.message ??
        "Periksa kembali data yang kamu masukkan.",
      type: "error",
    });
  };

  const handleGoogleLogin = () => {
    // TODO: Integrasikan Google OAuth.

    toast.add({
      title: "Google Login Belum Tersedia",
      description: "Google OAuth belum terhubung.",
      type: "info",
    });
  };

  return (
    <div className="w-full">
      <div className="mb-8">
        <h1 className="text-primary text-3xl leading-tight font-bold tracking-tight sm:text-4xl lg:text-[42px]">
          Selamat Datang
          <span className="block">Kembali!</span>
        </h1>

        <p className="text-secondary-dark mt-4 text-sm leading-relaxed sm:text-base">
          Yuk, lanjutkan perjalanan tumbuh sehat si kecil bersama Geazy.
        </p>
      </div>

      <GoogleButton label="Masuk dengan Google" onClick={handleGoogleLogin} />

      <AuthDivider label="atau masuk dengan email" />

      <form
        onSubmit={handleSubmit(onSubmit, onError)}
        className="flex flex-col gap-5"
        noValidate
      >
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

        <PasswordInput
          id="password"
          label="Kata Sandi"
          placeholder="Masukkan kata sandi"
          autoComplete="current-password"
          error={errors.password?.message}
          disabled={isSubmitting}
          {...register("password")}
        />

        <div className="flex items-center justify-between gap-3">
          <label className="text-secondary-dark flex cursor-pointer items-center gap-2 text-sm">
            <input
              type="checkbox"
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

        <Button
          type="submit"
          disabled={isSubmitting}
          className="group border-primary-dark bg-accent text-primary mt-2 h-12 w-full cursor-pointer gap-3 rounded-xl border text-base font-semibold transition-all duration-300 ease-out hover:-translate-y-1 hover:bg-[#EDCC94] hover:shadow-md active:translate-y-0 active:scale-95 active:shadow-none disabled:cursor-not-allowed disabled:opacity-60"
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
      </form>

      <p className="text-secondary-dark mt-8 text-center text-sm">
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
