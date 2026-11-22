"use client";

import { useEffect, useState } from "react";
import { Baby, CalendarDays, Check, HeartPulse, X } from "lucide-react";
import { useForm, type SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/shared/components/ui/button";
import { Input } from "@/shared/components/ui/input";
import type { DashboardChild } from "@/shared/types/type";
import type {
  ChildGender,
  ChildProfileInput,
} from "@/features/profile/types/type";
import {
  childProfileSchema,
  type ChildProfileFormData,
} from "@/features/profile/schemas/profile.schemas";
import {
  feedingLabels,
  genderLabels,
  getLocalDateString,
  parseAllergies,
} from "@/features/profile/utils/profile.utils";

interface ChildProfileFormProps {
  initialChild?: DashboardChild | null;
  onSave: (data: ChildProfileInput) => void;
  onCancel: () => void;
}

const ChildProfileForm = ({
  initialChild,
  onSave,
  onCancel,
}: ChildProfileFormProps) => {
  const [today, setToday] = useState("");

  useEffect(() => {
    setToday(getLocalDateString());
  }, []);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ChildProfileFormData>({
    resolver: zodResolver(childProfileSchema),
    mode: "onTouched",
    defaultValues: {
      name: initialChild?.name ?? "",
      birthDate: initialChild?.birthDate ?? "",
      gender:
        initialChild?.gender ??
        (initialChild?.genderLabel === "Perempuan" ? "female" : "male"),
      feedingType: initialChild?.feedingType ?? "other",
      allergies: initialChild?.allergies?.join(", ") ?? "",
    },
  });

  const onSubmit: SubmitHandler<ChildProfileFormData> = (data) => {
    onSave({
      name: data.name,
      birthDate: data.birthDate,
      gender: data.gender,
      feedingType: data.feedingType,
      allergies: parseAllergies(data.allergies),
    });
  };

  return (
    <section className="rounded-[24px] border border-[#DCE8D4] bg-white p-5 shadow-[0_4px_24px_rgba(40,92,70,0.05)] sm:p-7">
      <div className="mb-6 flex items-start justify-between gap-3">
        <div>
          <div className="mb-2 flex items-center gap-2">
            <Baby className="size-5 text-[#5D8153]" />

            <h2 className="text-lg font-bold text-[#285C46]">
              {initialChild ? "Edit Profil Anak" : "Tambah Profil Anak"}
            </h2>
          </div>

          <p className="text-sm leading-6 text-[#789174]">
            Lengkapi informasi si kecil untuk personalisasi fitur Geazy.
          </p>
        </div>

        <button
          type="button"
          aria-label="Tutup form profil"
          onClick={onCancel}
          className="flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-xl text-[#789174] hover:bg-[#F0F5EB]"
        >
          <X className="size-5" />
        </button>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
        <div className="space-y-2">
          <label
            htmlFor="child-name"
            className="text-sm font-semibold text-[#285C46]"
          >
            Nama Anak
          </label>

          <Input
            id="child-name"
            placeholder="Contoh: Arsa"
            aria-invalid={!!errors.name}
            className="h-12 rounded-xl border-[#DDE8D7]"
            {...register("name")}
          />

          {errors.name && (
            <p role="alert" className="text-destructive text-xs">
              {errors.name.message}
            </p>
          )}
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div className="space-y-2">
            <label
              htmlFor="child-birth-date"
              className="flex items-center gap-2 text-sm font-semibold text-[#285C46]"
            >
              <CalendarDays className="size-4" />
              Tanggal Lahir
            </label>

            <Input
              id="child-birth-date"
              type="date"
              max={today || undefined}
              aria-invalid={!!errors.birthDate}
              className="h-12 rounded-xl border-[#DDE8D7]"
              {...register("birthDate")}
            />

            {errors.birthDate && (
              <p role="alert" className="text-destructive text-xs">
                {errors.birthDate.message}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <label
              htmlFor="child-gender"
              className="text-sm font-semibold text-[#285C46]"
            >
              Jenis Kelamin
            </label>

            <select
              id="child-gender"
              aria-invalid={!!errors.gender}
              className="h-12 w-full rounded-xl border border-[#DDE8D7] bg-white px-4 text-sm text-[#285C46] outline-none focus:border-[#5D8153]"
              {...register("gender")}
            >
              {(Object.entries(genderLabels) as [ChildGender, string][]).map(
                ([value, label]) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ),
              )}
            </select>

            {errors.gender && (
              <p role="alert" className="text-destructive text-xs">
                {errors.gender.message}
              </p>
            )}
          </div>
        </div>

        <div className="space-y-2">
          <label
            htmlFor="feeding-type"
            className="flex items-center gap-2 text-sm font-semibold text-[#285C46]"
          >
            <HeartPulse className="size-4" />
            Status Pemberian ASI / Susu
          </label>

          <select
            id="feeding-type"
            aria-invalid={!!errors.feedingType}
            className="h-12 w-full rounded-xl border border-[#DDE8D7] bg-white px-4 text-sm text-[#285C46] outline-none focus:border-[#5D8153]"
            {...register("feedingType")}
          >
            {Object.entries(feedingLabels).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>

          {errors.feedingType && (
            <p role="alert" className="text-destructive text-xs">
              {errors.feedingType.message}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <label
            htmlFor="child-allergies"
            className="text-sm font-semibold text-[#285C46]"
          >
            Bahan yang Pernah Memicu Reaksi Alergi
            <span className="ml-2 font-normal text-[#8A9B88]">Opsional</span>
          </label>

          <textarea
            id="child-allergies"
            rows={3}
            placeholder="Contoh: telur, udang, susu sapi"
            aria-invalid={!!errors.allergies}
            className="w-full resize-none rounded-xl border border-[#DDE8D7] bg-white px-4 py-3 text-sm text-[#285C46] outline-none placeholder:text-[#A0AD9C] focus:border-[#5D8153]"
            {...register("allergies")}
          />

          <p className="text-xs leading-5 text-[#8A9B88]">
            Pisahkan setiap bahan dengan koma. Gunakan hanya informasi yang
            sudah diketahui; jangan menebak alergi dari gejala yang belum
            diperiksa.
          </p>

          {errors.allergies && (
            <p role="alert" className="text-destructive text-xs">
              {errors.allergies.message}
            </p>
          )}
        </div>

        <div className="flex flex-col-reverse gap-3 border-t border-[#E9EEE5] pt-5 sm:flex-row sm:justify-end">
          <Button
            type="button"
            variant="outline"
            onClick={onCancel}
            className="h-11 cursor-pointer rounded-xl border-[#DDE8D7] px-5 text-[#285C46]"
          >
            Batal
          </Button>

          <Button
            type="submit"
            disabled={isSubmitting}
            className="h-11 cursor-pointer gap-2 rounded-xl border border-[#285C46] bg-[#F5D8A6] px-5 font-semibold text-[#285C46] hover:bg-[#EDCC94]"
          >
            <Check className="size-4" />

            {initialChild ? "Simpan Perubahan" : "Tambahkan Anak"}
          </Button>
        </div>
      </form>
    </section>
  );
};

export default ChildProfileForm;
