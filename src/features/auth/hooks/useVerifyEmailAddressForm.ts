"use client";

import { loginPaths } from "@/features/auth/utils/login-paths";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  useForm,
  type SubmitHandler,
  type SubmitErrorHandler,
} from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "@/shared/components/ui/toast";
import { useResendVerificationMutation } from "@/shared/repository/auth/query";
import {
  verifyEmailAddressSchema,
  type VerifyEmailAddressFormData,
} from "@/features/auth/schemas/auth.schema";

const EMAIL_STORAGE_KEY = "geazy_pending_verification_email";

export const useVerifyEmailAddressForm = () => {
  const router = useRouter();
  const resend = useResendVerificationMutation();

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<VerifyEmailAddressFormData>({
    resolver: zodResolver(verifyEmailAddressSchema),
    mode: "onTouched",

    defaultValues: {
      email: "",
    },
  });

  useEffect(() => {
    try {
      const savedEmail = sessionStorage.getItem(EMAIL_STORAGE_KEY);

      if (savedEmail) {
        setValue("email", savedEmail);
      }
    } catch {}
  }, [setValue]);

  const onSubmit: SubmitHandler<VerifyEmailAddressFormData> = async (data) => {
    try {
      sessionStorage.setItem(EMAIL_STORAGE_KEY, data.email);
      await resend.mutateAsync(data.email);
      router.push(loginPaths.verifyEmailOtp);
    } catch {
      toast.add({
        title: "Gagal Melanjutkan",
        description: "Kode verifikasi tidak dapat dikirim. Silakan coba lagi.",
        type: "error",
      });
    }
  };

  const onError: SubmitErrorHandler<VerifyEmailAddressFormData> = (errors) => {
    toast.add({
      title: "Validasi Gagal",
      description: errors.email?.message ?? "Periksa kembali alamat email.",
      type: "error",
    });
  };

  return {
    register,
    errors,
    isSubmitting,
    handleContinue: handleSubmit(onSubmit, onError),
  };
};
