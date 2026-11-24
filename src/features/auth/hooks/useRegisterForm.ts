"use client";

import { useRouter } from "next/navigation";
import {
  useForm,
  type SubmitErrorHandler,
  type SubmitHandler,
} from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "@/shared/components/ui/toast";
import { getAuthErrorMessage } from "@/shared/lib/api-error";
import { registerSchema } from "@/features/auth/schemas/auth.schema";
import { useRegisterMutation } from "@/shared/repository/auth/query";
import type { RegisterFormData } from "@/features/auth/types/type";
import type { RegisterRequestDTO } from "@/shared/repository/auth/dto";

export const useRegisterForm = () => {
  const router = useRouter();
  const registerMutation = useRegisterMutation();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
    mode: "onTouched",

    defaultValues: {
      display_name: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
  });

  const onSubmit: SubmitHandler<RegisterFormData> = async (data) => {
    const payload: RegisterRequestDTO = {
      display_name: data.display_name,
      email: data.email,
      password: data.password,
    };

    try {
      await registerMutation.mutateAsync(payload);

      try {
        sessionStorage.setItem("geazy_pending_verification_email", data.email);
      } catch {}

      toast.add({
        title: "Registrasi Berhasil",
        description:
          "Akun berhasil dibuat. Silakan verifikasi email terlebih dahulu.",
        type: "success",
      });

      router.replace("/verify-email");
    } catch (error) {
      toast.add({
        title: "Registrasi Gagal",
        description: getAuthErrorMessage(error, "register"),
        type: "error",
      });
    }
  };

  const onError: SubmitErrorHandler<RegisterFormData> = (errors) => {
    toast.add({
      title: "Validasi Gagal",
      description:
        errors.display_name?.message ??
        errors.email?.message ??
        errors.password?.message ??
        errors.confirmPassword?.message ??
        "Periksa kembali data yang kamu masukkan.",
      type: "error",
    });
  };

  const handleGoogleRegister = () => {
    toast.add({
      title: "Google Register Belum Tersedia",
      description: "Google OAuth belum terhubung.",
      type: "info",
    });
  };

  return {
    register,
    errors,
    isSubmitting: isSubmitting || registerMutation.isPending,
    handleRegister: handleSubmit(onSubmit, onError),
    handleGoogleRegister,
  };
};
