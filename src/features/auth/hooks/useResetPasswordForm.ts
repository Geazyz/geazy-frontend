"use client";

import { loginPaths } from "@/features/auth/utils/login-paths";

import { useRouter } from "next/navigation";
import {
  useForm,
  type SubmitHandler,
  type SubmitErrorHandler,
} from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "@/shared/components/ui/toast";
import { resetPasswordSchema } from "@/features/auth/schemas/auth.schema";
import { useResetPasswordMutation } from "@/shared/repository/auth/query";
import { getRecoveryErrorMessage } from "@/features/auth/utils/recovery-error";
import type { ResetPasswordFormData } from "@/features/auth/types/type";
import type { ResetPasswordRequestDTO } from "@/shared/repository/auth/dto";
import { getRecoveryToken, recoveryEmailKey, setRecoveryToken } from "@/features/auth/utils/recovery-session";

export const useResetPasswordForm = () => {
  const router = useRouter();
  const mutation = useResetPasswordMutation();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ResetPasswordFormData>({
    resolver: zodResolver(resetPasswordSchema),

    mode: "onTouched",

    defaultValues: {
      password: "",
      confirmPassword: "",
    },
  });

  const onSubmit: SubmitHandler<ResetPasswordFormData> = async (data) => {
    const token = getRecoveryToken();
    if (!token) {
      router.replace(loginPaths.forgotPassword);
      return;
    }
    const payload: ResetPasswordRequestDTO = {
      password: data.password,
      reset_token: token,
    };

    try {
      await mutation.mutateAsync(payload);
      setRecoveryToken();
      sessionStorage.removeItem(recoveryEmailKey);

      reset({
        password: "",
        confirmPassword: "",
      });

      toast.add({
        title: "Kata Sandi Berhasil Diperbarui",
        description: "Silakan masuk menggunakan kata sandi baru.",
        type: "success",
      });

      router.replace("/login");
      router.refresh();
    } catch (error) {
      toast.add({
        title: "Gagal Mengatur Ulang Kata Sandi",
        description: getRecoveryErrorMessage(error, "reset-password"),
        type: "error",
      });
    }
  };

  const onError: SubmitErrorHandler<ResetPasswordFormData> = (errors) => {
    toast.add({
      title: "Validasi Gagal",
      description:
        errors.password?.message ??
        errors.confirmPassword?.message ??
        "Periksa kembali kata sandi kamu.",
      type: "error",
    });
  };

  return {
    register,
    errors,

    isSubmitting: isSubmitting || mutation.isPending,
    handleResetPassword: handleSubmit(onSubmit, onError),
  };
};
