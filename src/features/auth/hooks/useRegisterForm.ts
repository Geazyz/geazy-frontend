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
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
  });

  const onSubmit: SubmitHandler<RegisterFormData> = async (data) => {
    try {
      const payload: RegisterRequestDTO = {
        name: data.name,
        email: data.email,
        password: data.password,
      };

      await registerMutation.mutateAsync(payload);

      toast.add({
        title: "Registrasi Berhasil",
        description: "Akun berhasil dibuat. Silakan masuk.",
        type: "success",
      });

      router.replace("/login");
    } catch (error) {
      toast.add({
        title: "Registrasi Gagal",
        description: getAuthErrorMessage(error, "register"),
        type: "error",
      });
    } finally {
      registerMutation.reset();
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
    // TODO: Integrasikan Google OAuth dengan backend.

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
