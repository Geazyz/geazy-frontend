"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { ArrowRight, Mail } from "lucide-react";
import { Button } from "@/shared/components/ui/button";
import AuthInput from "@/features/auth/components/AuthInput";
import PasswordInput from "@/features/auth/components/PasswordInput";
import GoogleButton from "@/features/auth/components/GoogleButton";
import AuthDivider from "@/features/auth/components/AuthDivider";

const LoginForm = () => {
  const [message, setMessage] = useState("");

  const handleLogin = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);

    const data = {
      email: String(formData.get("email") ?? ""),
      password: String(formData.get("password") ?? ""),
      remember: formData.get("remember") === "on",
    };

    // TODO: Kirim data ke API login.
    if (!data.email || !data.password) return;

    setMessage("Autentikasi belum terhubung dengan server.");
  };

  const handleGoogleLogin = () => {
    // TODO: Integrasikan Google OAuth.
    setMessage("Google OAuth belum terhubung.");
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

      <form onSubmit={handleLogin} className="flex flex-col gap-5">
        <AuthInput
          id="email"
          name="email"
          label="Alamat Email"
          icon={Mail}
          type="email"
          placeholder="Masukkan alamat email"
          autoComplete="email"
          required
        />

        <PasswordInput
          id="password"
          name="password"
          label="Kata Sandi"
          placeholder="Masukkan kata sandi"
          autoComplete="current-password"
          required
        />

        <div className="flex items-center justify-between gap-3">
          <label className="text-secondary-dark flex cursor-pointer items-center gap-2 text-sm">
            <input
              type="checkbox"
              name="remember"
              className="accent-primary size-4 cursor-pointer"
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

        {message && (
          <p role="status" className="text-secondary-dark text-sm">
            {message}
          </p>
        )}

        <Button
          type="submit"
          className="group border-primary-dark bg-accent text-primary mt-2 h-12 w-full cursor-pointer gap-3 rounded-xl border text-base font-semibold transition-all duration-300 ease-out hover:-translate-y-1 hover:bg-[#EDCC94] hover:shadow-md active:translate-y-0 active:scale-95 active:shadow-none"
        >
          Masuk
          <ArrowRight className="size-5 stroke-[1.8] transition-transform duration-300 group-hover:translate-x-1 group-active:translate-x-0" />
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
