"use client";

import Link from "next/link";
import { ArrowRight, Mail, UserRound, LoaderCircle } from "lucide-react";
import { useForm, type SubmitErrorHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/shared/components/ui/button";
import { toast } from "@/shared/components/ui/toast";
import AuthInput from "@/features/auth/components/AuthInput";
import PasswordInput from "@/features/auth/components/PasswordInput";
import GoogleButton from "@/features/auth/components/GoogleButton";
import AuthDivider from "@/features/auth/components/AuthDivider";
import { registerSchema } from "@/features/auth/schemas/auth.schema";
import type { RegisterFormData } from "@/features/auth/types/type";

const RegisterForm = () => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
    mode: "onTouched",
    defaultValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
  });

  const onSubmit = async () => {
    try {
      // TODO: Integrasikan dengan API register.

      toast.add({
        title: "Registrasi Belum Tersedia",
        description: "Registrasi belum terhubung dengan server.",
        type: "info",
      });
    } catch {
      toast.add({
        title: "Registrasi Gagal",
        description: "Terjadi kesalahan. Silakan coba kembali.",
        type: "error",
      });
    }
  };

  const onError: SubmitErrorHandler<RegisterFormData> = (errors) => {
    toast.add({
      title: "Validasi Gagal",
      description:
        errors.name?.message ??
        errors.email?.message ??
        errors.password?.message ??
        errors.confirmPassword?.message ??
        "Periksa kembali data yang kamu masukkan.",
      type: "error",
    });
  };

  const handleGoogleRegister = () => {
    // TODO: Integrasikan Google OAuth.

    toast.add({
      title: "Google Register Belum Tersedia",
      description: "Google OAuth belum terhubung.",
      type: "info",
    });
  };

  return (
    <div className="w-full">
      <div className="mb-7">
        <h1 className="text-primary text-3xl leading-tight font-bold tracking-tight sm:text-4xl lg:text-[42px]">
          Mulai Perjalanan
          <span className="block">Si Kecil!</span>
        </h1>

        <p className="text-secondary-dark mt-3 text-sm leading-relaxed sm:text-base">
          Buat akun Geazy untuk menemani setiap langkah tumbuh sehat si kecil.
        </p>
      </div>

      <GoogleButton
        label="Daftar dengan Google"
        onClick={handleGoogleRegister}
      />

      <AuthDivider label="atau daftar dengan email" />

      <form
        onSubmit={handleSubmit(onSubmit, onError)}
        className="flex flex-col gap-4"
        noValidate
      >
        <AuthInput
          id="name"
          label="Nama Lengkap"
          icon={UserRound}
          type="text"
          placeholder="Masukkan nama lengkap"
          autoComplete="name"
          error={errors.name?.message}
          disabled={isSubmitting}
          {...register("name")}
        />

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

        <div className="flex flex-col gap-1.5">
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
              Minimal 8 karakter.
            </p>
          )}
        </div>

        <PasswordInput
          id="confirmPassword"
          label="Konfirmasi Kata Sandi"
          placeholder="Ulangi kata sandi"
          autoComplete="new-password"
          error={errors.confirmPassword?.message}
          disabled={isSubmitting}
          {...register("confirmPassword")}
        />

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
              Daftar Sekarang
              <ArrowRight className="size-5 stroke-[1.8] transition-transform duration-300 group-hover:translate-x-1 group-active:translate-x-0" />
            </>
          )}
        </Button>
      </form>

      <p className="text-secondary-dark mt-7 text-center text-sm">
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
