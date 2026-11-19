"use client";

import {
  useForm,
  type SubmitErrorHandler,
  type SubmitHandler,
} from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { toast } from "@/shared/components/ui/toast";
import { loginSchema } from "@/features/auth/schemas/auth.schema";
import type { LoginFormData } from "@/features/auth/types/type";

export const useLoginForm = () => {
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

  const onSubmit: SubmitHandler<LoginFormData> = async (data) => {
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

  return {
    register,
    errors,
    isSubmitting,
    handleLogin: handleSubmit(onSubmit, onError),
    handleGoogleLogin,
  };
};
