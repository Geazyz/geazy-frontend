"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  useForm,
  type SubmitHandler,
  type SubmitErrorHandler,
} from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "@/shared/components/ui/toast";
import {
  verifyEmailAddressSchema,
  type VerifyEmailAddressFormData,
} from "@/features/auth/schemas/auth.schema";

const EMAIL_STORAGE_KEY = "geazy_pending_verification_email";

export const useVerifyEmailAddressForm = () => {
  const router = useRouter();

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
    } catch {
      // Pengguna tetap bisa mengisi email manual.
    }
  }, [setValue]);

  const onSubmit: SubmitHandler<VerifyEmailAddressFormData> = (data) => {
    try {
      sessionStorage.setItem(EMAIL_STORAGE_KEY, data.email);

      router.push("/verify-email/otp");
    } catch {
      toast.add({
        title: "Gagal Melanjutkan",
        description: "Penyimpanan sementara browser tidak tersedia.",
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
