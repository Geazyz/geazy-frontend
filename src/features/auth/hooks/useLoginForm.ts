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
import { loginSchema } from "@/features/auth/schemas/auth.schema";
import { useLoginMutation } from "@/shared/repository/auth/query";
import type { LoginFormData } from "@/features/auth/types/type";
import type { LoginRequestDTO } from "@/shared/repository/auth/dto";

export const useLoginForm = () => {
  const router = useRouter();
  const loginMutation = useLoginMutation();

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
      const payload: LoginRequestDTO = {
        email: data.email,
        password: data.password,
        remember: data.remember,
      };

      await loginMutation.mutateAsync(payload);

      toast.add({
        title: "Berhasil Masuk",
        description: "Selamat datang kembali di Geazy!",
        type: "success",
      });

      router.replace("/dashboard");
    } catch (error) {
      toast.add({
        title: "Gagal Masuk",
        description: getAuthErrorMessage(error, "login"),
        type: "error",
      });
    } finally {
      loginMutation.reset();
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
    // TODO: Integrasikan Google OAuth dengan backend.

    toast.add({
      title: "Google Login Belum Tersedia",
      description: "Google OAuth belum terhubung.",
      type: "info",
    });
  };

  return {
    register,
    errors,
    isSubmitting: isSubmitting || loginMutation.isPending,
    handleLogin: handleSubmit(onSubmit, onError),
    handleGoogleLogin,
  };
};
