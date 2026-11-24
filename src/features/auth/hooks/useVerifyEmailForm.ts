"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { isAxiosError } from "axios";
import {
  useForm,
  type SubmitHandler,
  type SubmitErrorHandler,
} from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "@/shared/components/ui/toast";
import {
  verifyEmailSchema,
  type VerifyEmailFormData,
} from "@/features/auth/schemas/auth.schema";
import { useVerifyEmailMutation } from "@/shared/repository/auth/query";
import type {
  VerifyEmailRequestDTO,
  VerifyEmailResponseDTO,
} from "@/shared/repository/auth/dto";

const getVerifyEmailErrorMessage = (error: unknown): string => {
  if (isAxiosError<VerifyEmailResponseDTO>(error)) {
    const message = error.response?.data?.error?.message;

    if (message) return message;

    if (error.response?.status === 429) {
      return "Terlalu banyak percobaan. Coba lagi nanti.";
    }

    if (!error.response) {
      return "Tidak dapat menghubungi server Geazy.";
    }
  }

  if (error instanceof Error && error.message) {
    return error.message;
  }

  return "Verifikasi email gagal. Periksa kembali kode OTP.";
};

export const useVerifyEmailForm = () => {
  const router = useRouter();
  const mutation = useVerifyEmailMutation();

  const {
    register,
    control,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<VerifyEmailFormData>({
    resolver: zodResolver(verifyEmailSchema),
    mode: "onTouched",

    defaultValues: {
      email: "",
      otp: "",
    },
  });

  useEffect(() => {
    try {
      const pendingEmail = sessionStorage.getItem(
        "geazy_pending_verification_email",
      );

      if (pendingEmail) {
        setValue("email", pendingEmail);
      }
    } catch {}
  }, [setValue]);

  const onSubmit: SubmitHandler<VerifyEmailFormData> = async (data) => {
    const payload: VerifyEmailRequestDTO = {
      email: data.email,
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
        sessionStorage.removeItem("geazy_pending_verification_email");
      } catch {}

      toast.add({
        title: "Verifikasi Berhasil",
        description: "Email berhasil diverifikasi. Silakan masuk ke Geazy.",
        type: "success",
      });

      router.replace("/login");
    } catch (error) {
      toast.add({
        title: "Verifikasi Gagal",
        description: getVerifyEmailErrorMessage(error),
        type: "error",
      });
    }
  };

  const onError: SubmitErrorHandler<VerifyEmailFormData> = (errors) => {
    toast.add({
      title: "Validasi Gagal",
      description:
        errors.email?.message ??
        errors.otp?.message ??
        "Periksa kembali email dan kode OTP.",
      type: "error",
    });
  };

  return {
    register,
    control,
    errors,

    isSubmitting: isSubmitting || mutation.isPending,
    handleVerifyEmail: handleSubmit(onSubmit, onError),
  };
};
