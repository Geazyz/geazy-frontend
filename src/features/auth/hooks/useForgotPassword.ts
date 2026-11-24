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
import { forgotPasswordSchema } from "@/features/auth/schemas/auth.schema";
import { useForgotPasswordMutation } from "@/shared/repository/auth/query";
import { getRecoveryErrorMessage } from "@/features/auth/utils/recovery-error";
import type { ForgotPasswordFormData } from "@/features/auth/types/type";
import type { ForgotPasswordRequestDTO } from "@/shared/repository/auth/dto";
import { recoveryEmailKey, setRecoveryToken } from "@/features/auth/utils/recovery-session";

export const useForgotPasswordForm = () => {
  const router = useRouter();
  const mutation = useForgotPasswordMutation();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ForgotPasswordFormData>({
    resolver: zodResolver(forgotPasswordSchema),

    mode: "onTouched",

    defaultValues: {
      email: "",
    },
  });

  const onSubmit: SubmitHandler<ForgotPasswordFormData> = async (data) => {
    const payload: ForgotPasswordRequestDTO = {
      email: data.email,
    };

    try {
      await mutation.mutateAsync(payload);
      sessionStorage.setItem(recoveryEmailKey, data.email);
      setRecoveryToken();

      toast.add({
        title: "Permintaan Berhasil",
        description: "Jika email terdaftar, kode OTP akan dikirimkan.",
        type: "success",
      });

      router.push(loginPaths.verifyOtp);
    } catch (error) {
      toast.add({
        title: "Permintaan Gagal",
        description: getRecoveryErrorMessage(error, "forgot-password"),
        type: "error",
      });
    }
  };

  const onError: SubmitErrorHandler<ForgotPasswordFormData> = (errors) => {
    toast.add({
      title: "Validasi Gagal",
      description: errors.email?.message ?? "Periksa kembali alamat email.",
      type: "error",
    });
  };

  return {
    register,
    errors,

    isSubmitting: isSubmitting || mutation.isPending,
    handleForgotPassword: handleSubmit(onSubmit, onError),
  };
};
