"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  useForm,
  type SubmitHandler,
  type SubmitErrorHandler,
} from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { isAxiosError } from "axios";
import { toast } from "@/shared/components/ui/toast";
import {
  verifyEmailOtpSchema,
  type VerifyEmailOtpFormData,
} from "@/features/auth/schemas/auth.schema";
import { useVerifyEmailMutation } from "@/shared/repository/auth/query";
import type { VerifyEmailRequestDTO } from "@/shared/repository/auth/dto";

const EMAIL_STORAGE_KEY = "geazy_pending_verification_email";

type VerifyEmailErrorResponse = {
  error?: {
    code?: string;
    message?: string;
  };
};

const getVerifyEmailErrorMessage = (error: unknown): string => {
  if (isAxiosError<VerifyEmailErrorResponse>(error)) {
    const message = error.response?.data?.error?.message;

    if (message) return message;

    if (error.response?.status === 429) {
      return "Terlalu banyak percobaan. Coba lagi nanti.";
    }

    if (!error.response) {
      return "Tidak dapat menghubungi server Geazy.";
    }
  }

  if (error instanceof Error) {
    return error.message;
  }

  return "Kode OTP tidak valid atau sudah kedaluwarsa.";
};

export const useVerifyEmailOtpForm = () => {
  const router = useRouter();
  const mutation = useVerifyEmailMutation();
  const [email, setEmail] = useState<string | null>(null);

  const {
    control,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<VerifyEmailOtpFormData>({
    resolver: zodResolver(verifyEmailOtpSchema),
    mode: "onTouched",

    defaultValues: {
      otp: "",
    },
  });

  useEffect(() => {
    try {
      const savedEmail = sessionStorage.getItem(EMAIL_STORAGE_KEY);

      if (!savedEmail) {
        router.replace("/verify-email");
        return;
      }

      setEmail(savedEmail);
    } catch {
      router.replace("/verify-email");
    }
  }, [router]);

  const onSubmit: SubmitHandler<VerifyEmailOtpFormData> = async (data) => {
    if (!email) {
      router.replace("/verify-email");
      return;
    }

    const payload: VerifyEmailRequestDTO = {
      email,
      otp: data.otp,
    };

    try {
      const response = await mutation.mutateAsync(payload);

      if (!response.success || !response.data?.user?.email_verified) {
        throw new Error(
          response.error?.message ?? "Email belum berhasil diverifikasi.",
        );
      }

      try {
        sessionStorage.removeItem(EMAIL_STORAGE_KEY);
      } catch {}

      mutation.reset();

      toast.add({
        title: "Verifikasi Berhasil",
        description: "Email berhasil diverifikasi. Silakan masuk ke Geazy.",
        type: "success",
      });

      router.replace("/login");
    } catch (error) {
      const message = getVerifyEmailErrorMessage(error);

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

  const onError: SubmitErrorHandler<VerifyEmailOtpFormData> = (errors) => {
    toast.add({
      title: "Validasi Gagal",
      description: errors.otp?.message ?? "Periksa kembali kode OTP.",
      type: "error",
    });
  };

  return {
    email,
    control,
    errors,
    isSubmitting: isSubmitting || mutation.isPending,
    handleVerifyOtp: handleSubmit(onSubmit, onError),
  };
};
