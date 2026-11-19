"use client";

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
    try {
      const payload: ForgotPasswordRequestDTO = {
        email: data.email,
      };

      await mutation.mutateAsync(payload);

      toast.add({
        title: "Permintaan Berhasil",
        description: "Jika email terdaftar, kode OTP akan dikirimkan.",
        type: "success",
      });

      router.push("/verify-otp");
    } catch (error) {
      toast.add({
        title: "Permintaan Gagal",
        description: getRecoveryErrorMessage(error, "forgot-password"),
        type: "error",
      });
    } finally {
      mutation.reset();
    }
  };

  const onError: SubmitErrorHandler<ForgotPasswordFormData> = (errors) => {
    toast.add({
      title: "Validasi Gagal",
      description: errors.email?.message,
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
