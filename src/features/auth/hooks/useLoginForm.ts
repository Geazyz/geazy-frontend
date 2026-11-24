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
    },
  });

  const onSubmit: SubmitHandler<LoginFormData> = async (data) => {
    const payload: LoginRequestDTO = {
      email: data.email,
      password: data.password,
    };

    try {
      const session = await loginMutation.mutateAsync(payload);
      queryClient.setQueryData(authKeys.me, session);
    } catch (error) {
      toast.add({
        title: "Gagal Masuk",
        description: getAuthErrorMessage(error, "login"),
        type: "error",
      });

      return;
    }

    toast.add({
      title: "Berhasil Masuk",
      description: "Selamat datang kembali di Geazy!",
      type: "success",
    });

    router.replace("/dashboard");
  };

  const onError: SubmitErrorHandler<LoginFormData> = (errors) => {
    toast.add({
      title: "Validasi Gagal",

      description:
        errors.email?.message ??
        errors.password?.message ??
        "Periksa kembali data yang kamu masukkan.",

      type: "error",
    });
  };

  return {
    register,
    errors,

    isSubmitting: isSubmitting || loginMutation.isPending,
    handleLogin: handleSubmit(onSubmit, onError),
  };
};
