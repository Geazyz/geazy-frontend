"use client";

import {
  useForm,
  type SubmitErrorHandler,
  type SubmitHandler,
} from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "@/shared/components/ui/toast";
import { registerSchema } from "@/features/auth/schemas/auth.schema";
import type { RegisterFormData } from "@/features/auth/types/type";

export const useRegisterForm = () => {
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

  const onSubmit: SubmitHandler<RegisterFormData> = async () => {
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

  return {
    register,
    errors,
    isSubmitting,
    handleRegister: handleSubmit(onSubmit, onError),
    handleGoogleRegister,
  };
};
