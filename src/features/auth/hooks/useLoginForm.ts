"use client";

import { useRouter } from "next/navigation";
import { useQueryClient } from "@tanstack/react-query";
import {
  useForm,
  type SubmitErrorHandler,
  type SubmitHandler,
} from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "@/shared/components/ui/toast";
import { getAuthErrorMessage } from "@/shared/lib/api-error";
import { loginSchema } from "@/features/auth/schemas/auth.schema";
import { useLoginMutation, authKeys } from "@/shared/repository/auth/query";
import { getMeAction } from "@/shared/repository/auth/action";
import type { LoginFormData } from "@/features/auth/types/type";
import type { LoginRequestDTO } from "@/shared/repository/auth/dto";

export const useLoginForm = () => {
  const router = useRouter();
  const queryClient = useQueryClient();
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
    const payload: LoginRequestDTO = {
      email: data.email,
      password: data.password,
      remember: data.remember,
    };

    try {
      await loginMutation.mutateAsync(payload);
    } catch (error) {
      toast.add({
        title: "Gagal Masuk",
        description: getAuthErrorMessage(error, "login"),
        type: "error",
      });

      return;
    }

    try {
      const session = await getMeAction();

      if (!session?.user) {
        toast.add({
          title: "Sesi Tidak Tersedia",
          description:
            "Login diterima, tetapi sesi pengguna belum dapat diverifikasi.",
          type: "error",
        });

        return;
      }

      queryClient.setQueryData(authKeys.me, session);

      toast.add({
        title: "Berhasil Masuk",
        description: "Selamat datang kembali di Geazy!",
        type: "success",
      });

      router.replace("/dashboard");
      router.refresh();
    } catch {
      toast.add({
        title: "Gagal Memeriksa Sesi",
        description:
          "Login diterima, tetapi terjadi kesalahan saat mengambil data pengguna. Silakan coba kembali.",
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
