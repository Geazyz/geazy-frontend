"use client";

import { loginPaths } from "@/features/auth/utils/login-paths";

import { useRouter } from "next/navigation";
import {
  useForm,
  type SubmitHandler,
  type SubmitErrorHandler,
} from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { isAxiosError } from "axios";
import { toast } from "@/shared/components/ui/toast";
import { verifyOtpSchema } from "@/features/auth/schemas/auth.schema";
import {
  useVerifyOtpMutation,
  useResendOtpMutation,
} from "@/shared/repository/auth/query";
import { getRecoveryErrorMessage } from "@/features/auth/utils/recovery-error";
import type { VerifyOtpFormData } from "@/features/auth/types/type";
import type { VerifyOtpRequestDTO } from "@/shared/repository/auth/dto";
import { recoveryEmailKey, setRecoveryToken } from "@/features/auth/utils/recovery-session";

export const useVerifyOtpForm = () => {
  const router = useRouter();
  const verifyMutation = useVerifyOtpMutation();
  const resendMutation = useResendOtpMutation();

  const {
    control,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<VerifyOtpFormData>({
    resolver: zodResolver(verifyOtpSchema),

    mode: "onTouched",

    defaultValues: {
      otp: "",
    },
  });

  const onSubmit: SubmitHandler<VerifyOtpFormData> = async (data) => {
    const email = sessionStorage.getItem(recoveryEmailKey);
    if (!email) {
      router.replace(loginPaths.forgotPassword);
      return;
    }
    const payload: VerifyOtpRequestDTO = {
      email,
      otp: data.otp,
    };

    try {
      setRecoveryToken(await verifyMutation.mutateAsync(payload));
      verifyMutation.reset();

      reset({
        otp: "",
      });

      toast.add({
        title: "Verifikasi Berhasil",
        description: "Silakan buat kata sandi baru.",
        type: "success",
      });

      router.replace(loginPaths.resetPassword);
    } catch (error) {
      const message = getRecoveryErrorMessage(error, "verify-otp");

      if (
        isAxiosError(error) &&
        [400, 422].includes(error.response?.status ?? 0)
      ) {
        setError("otp", {
          type: "server",
          message,
        });
      }

      toast.add({
        title: "Verifikasi Gagal",
        description: message,
        type: "error",
      });
    }
  };

  const onError: SubmitErrorHandler<VerifyOtpFormData> = (errors) => {
    toast.add({
      title: "Validasi Gagal",

      description: errors.otp?.message ?? "Periksa kembali kode OTP.",

      type: "error",
    });
  };

  const handleResendOtp = async () => {
    if (resendMutation.isPending || verifyMutation.isPending || isSubmitting) {
      return;
    }

    try {
      const email = sessionStorage.getItem(recoveryEmailKey);
      if (!email) {
        router.replace(loginPaths.forgotPassword);
        return;
      }
      await resendMutation.mutateAsync({ email });

      reset({
        otp: "",
      });

      toast.add({
        title: "Permintaan Berhasil",
        description: "Jika akun terdaftar, kode OTP baru akan dikirimkan.",
        type: "success",
      });
    } catch (error) {
      toast.add({
        title: "Gagal Mengirim Ulang",
        description: getRecoveryErrorMessage(error, "resend-otp"),
        type: "error",
      });
    }
  };

  return {
    control,
    errors,

    isSubmitting: isSubmitting || verifyMutation.isPending,
    isResending: resendMutation.isPending,
    handleVerifyOtp: handleSubmit(onSubmit, onError),
    handleResendOtp,
  };
};
