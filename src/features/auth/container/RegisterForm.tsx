"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { ArrowRight, Mail, UserRound } from "lucide-react";

import { Button } from "@/shared/components/ui/button";
import AuthInput from "@/features/auth/components/AuthInput";
import PasswordInput from "@/features/auth/components/PasswordInput";
import GoogleButton from "@/features/auth/components/GoogleButton";
import AuthDivider from "@/features/auth/components/AuthDivider";

const RegisterForm = () => {
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const handleRegister = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    setError("");
    setMessage("");

    const formData = new FormData(event.currentTarget);

    const data = {
      name: String(formData.get("name") ?? "").trim(),
      email: String(formData.get("email") ?? ""),
      password: String(formData.get("password") ?? ""),
      confirmPassword: String(formData.get("confirmPassword") ?? ""),
    };

    if (!data.name) {
      setError("Nama lengkap wajib diisi.");
      return;
    }

    if (data.password.length < 8) {
      setError("Kata sandi minimal 8 karakter.");
      return;
    }

    if (data.password !== data.confirmPassword) {
      setError("Konfirmasi kata sandi tidak sesuai.");
      return;
    }

    // TODO: Kirim data ke API register.
    setMessage("Registrasi belum terhubung dengan server.");
  };

  const handleGoogleRegister = () => {
    // TODO: Integrasikan Google OAuth.
    setError("");
    setMessage("Google OAuth belum terhubung.");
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

      <form onSubmit={handleRegister} className="flex flex-col gap-4">
        <AuthInput
          id="name"
          name="name"
          label="Nama Lengkap"
          icon={UserRound}
          type="text"
          placeholder="Masukkan nama lengkap"
          autoComplete="name"
          required
        />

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

        <div className="flex flex-col gap-1.5">
          <PasswordInput
            id="password"
            name="password"
            label="Kata Sandi"
            placeholder="Buat kata sandi"
            autoComplete="new-password"
            aria-describedby="password-hint"
            minLength={8}
            required
          />

          <p id="password-hint" className="text-secondary-dark text-xs">
            Minimal 8 karakter.
          </p>
        </div>

        <PasswordInput
          id="confirmPassword"
          name="confirmPassword"
          label="Konfirmasi Kata Sandi"
          placeholder="Ulangi kata sandi"
          autoComplete="new-password"
          minLength={8}
          required
          aria-invalid={error === "Konfirmasi kata sandi tidak sesuai."}
          onChange={() => setError("")}
        />

        {error && (
          <div
            role="alert"
            className="border-destructive/30 bg-destructive/10 rounded-xl border px-4 py-3"
          >
            <p className="text-destructive text-sm">{error}</p>
          </div>
        )}

        {message && (
          <p role="status" className="text-secondary-dark text-sm">
            {message}
          </p>
        )}

        <Button
          type="submit"
          className="group border-primary-dark bg-accent text-primary mt-2 h-12 w-full cursor-pointer gap-3 rounded-xl border text-base font-semibold transition-all duration-300 ease-out hover:-translate-y-1 hover:bg-[#EDCC94] hover:shadow-md active:translate-y-0 active:scale-95 active:shadow-none"
        >
          Daftar Sekarang
          <ArrowRight className="size-5 stroke-[1.8] transition-transform duration-300 group-hover:translate-x-1 group-active:translate-x-0" />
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
