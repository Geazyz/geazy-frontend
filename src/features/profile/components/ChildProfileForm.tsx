"use client";

import { Baby, CalendarDays, Check, HeartPulse, X } from "lucide-react";
import { useForm, type SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/shared/components/ui/button";
import { Input } from "@/shared/components/ui/input";
import type {
  ChildProfileDTO,
  SaveChildProfileDTO,
} from "@/shared/repository/profile/dto";
import {
  childProfileSchema,
  type ChildProfileFormData,
} from "@/features/profile/schemas/profile.schemas";
import {
  genderLabels,
  getLocalDateString,
} from "@/features/profile/utils/profile.utils";

interface ChildProfileFormProps {
  initialChild?: ChildProfileDTO | null;
  onSave: (data: SaveChildProfileDTO) => void;
  onCancel: () => void;
  busy: boolean;
  error?: string;
}

const ChildProfileForm = ({
  initialChild,
  onSave,
  onCancel,
  busy,
  error,
}: ChildProfileFormProps) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ChildProfileFormData>({
    resolver: zodResolver(childProfileSchema),
    mode: "onTouched",
    defaultValues: {
      nickname: initialChild?.nickname ?? "",
      birth_date: initialChild?.birth_date.slice(0, 10) ?? "",
      gender: initialChild?.gender ?? "male",
      is_breastfeeding: initialChild?.is_breastfeeding ?? false,
    },
  });

  const onSubmit: SubmitHandler<ChildProfileFormData> = (data) => {
    onSave(data);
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
          disabled={busy}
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
            aria-invalid={!!errors.nickname}
            maxLength={60}
            className="h-12 rounded-xl border-[#DDE8D7]"
            {...register("nickname")}
          />

          {errors.nickname && (
            <p role="alert" className="text-destructive text-xs">
              {errors.nickname.message}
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
              max={getLocalDateString()}
              aria-invalid={!!errors.birth_date}
              className="h-12 rounded-xl border-[#DDE8D7]"
              {...register("birth_date")}
            />

            {errors.birth_date && (
              <p role="alert" className="text-destructive text-xs">
                {errors.birth_date.message}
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
              {Object.entries(genderLabels).map(([value, label]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>

            {errors.gender && (
              <p role="alert" className="text-destructive text-xs">
                {errors.gender.message}
              </p>
            )}
          </div>
        </div>

        <label className="flex items-center gap-2 text-sm font-semibold text-[#285C46]">
          <HeartPulse aria-hidden="true" className="size-4" />
          <input type="checkbox" {...register("is_breastfeeding")} />
          Anak masih mendapat ASI
        </label>

        {error && (
          <p role="alert" className="text-destructive text-sm">
            {error}
          </p>
        )}

        <div className="flex flex-col-reverse gap-3 border-t border-[#E9EEE5] pt-5 sm:flex-row sm:justify-end">
          <Button
            type="button"
            variant="outline"
            onClick={onCancel}
            disabled={busy}
            className="h-11 cursor-pointer rounded-xl border-[#DDE8D7] px-5 text-[#285C46]"
          >
            Batal
          </Button>

          <Button
            type="submit"
            disabled={busy}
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
