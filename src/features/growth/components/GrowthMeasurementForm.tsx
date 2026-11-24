"use client";

import {
  CalendarDays,
  Check,
  LoaderCircle,
  Ruler,
  Weight,
  X,
} from "lucide-react";
import { useForm, type SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/shared/components/ui/button";
import { Input } from "@/shared/components/ui/input";
import { toast } from "@/shared/components/ui/toast";
import { useGrowthData } from "@/features/growth/hooks/useGrowthData";
import type { GrowthMeasurement } from "@/features/growth/types/type";
import { useSaveGrowthRecordMutation } from "@/shared/repository/growth/query";
import {
  growthMeasurementSchema,
  type GrowthMeasurementFormData,
} from "@/features/growth/schemas/growth.schema";
import { getLocalDateString } from "@/features/growth/utils/growth.utils";

interface GrowthMeasurementFormProps {
  measurement?: GrowthMeasurement;
  onSaved: () => void;
  onCancel: () => void;
}

const GrowthMeasurementForm = ({
  measurement,
  onSaved,
  onCancel,
}: GrowthMeasurementFormProps) => {
  const { selectedChild, measurements } = useGrowthData();
  const save = useSaveGrowthRecordMutation();

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<GrowthMeasurementFormData>({
    resolver: zodResolver(growthMeasurementSchema),
    mode: "onTouched",
    defaultValues: {
      measuredAt: measurement?.measuredAt ?? "",
      weightKg: measurement?.weightKg,
      lengthCm: measurement?.lengthCm,
    },
  });

  const onSubmit: SubmitHandler<GrowthMeasurementFormData> = (data) => {
    if (!selectedChild || save.isPending) return;

    const exists = measurements.some(
      (record) =>
        record.id !== measurement?.id && record.measuredAt === data.measuredAt,
    );

    if (exists) {
      setError("measuredAt", {
        type: "manual",
        message:
          "Sudah ada pengukuran pada tanggal ini. Edit pengukuran tersebut untuk memperbaruinya.",
      });

      return;
    }

    save.mutate(
      {
        childId: selectedChild.id,
        recordId: measurement?.id,
        data: {
          measured_at: data.measuredAt,
          weight_kg: data.weightKg,
          height_cm: data.lengthCm,
        },
      },
      {
        onSuccess: () => {
          toast.add({ title: "Pengukuran berhasil disimpan", type: "success" });
          onSaved();
        },
      },
    );
  };

  return (
    <section className="rounded-[24px] border border-[#DCE8D4] bg-white p-5 shadow-[0_4px_24px_rgba(40,92,70,0.05)] sm:p-6">
      <div className="mb-6 flex items-start justify-between gap-4">
        <div>
          <h2 className="text-primary text-lg font-bold">
            {measurement ? "Edit Pengukuran" : "Tambah Pengukuran"}
          </h2>

          <p className="mt-1 text-sm text-[#789174]">
            Catat hasil pengukuran {selectedChild?.nickname}.
          </p>
        </div>

        <button
          type="button"
          onClick={onCancel}
          disabled={save.isPending}
          aria-label="Tutup form"
          className="hover:text-primary flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-xl text-[#789174] transition-colors hover:bg-[#F0F5EB]"
        >
          <X className="size-5" />
        </button>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
        <div className="space-y-2">
          <label
            htmlFor="measuredAt"
            className="text-primary flex items-center gap-2 text-sm font-semibold"
          >
            <CalendarDays className="size-4" />
            Tanggal Pengukuran
          </label>

          <Input
            id="measuredAt"
            type="date"
            max={getLocalDateString()}
            aria-invalid={!!errors.measuredAt}
            className="h-12 rounded-xl border-[#DDE8D7] bg-white"
            {...register("measuredAt")}
          />

          {errors.measuredAt && (
            <p role="alert" className="text-destructive text-xs">
              {errors.measuredAt.message}
            </p>
          )}
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div className="space-y-2">
            <label
              htmlFor="weightKg"
              className="text-primary flex items-center gap-2 text-sm font-semibold"
            >
              <Weight className="size-4" />
              Berat Badan
            </label>

            <div className="relative">
              <Input
                id="weightKg"
                type="number"
                min="0.5"
                max="40"
                step="0.01"
                inputMode="decimal"
                placeholder="Contoh: 9.2"
                aria-invalid={!!errors.weightKg}
                className="h-12 rounded-xl border-[#DDE8D7] bg-white pr-12"
                {...register("weightKg", {
                  valueAsNumber: true,
                })}
              />

              <span className="pointer-events-none absolute inset-y-0 right-4 flex items-center text-sm text-[#829580]">
                kg
              </span>
            </div>

            {errors.weightKg && (
              <p role="alert" className="text-destructive text-xs">
                {errors.weightKg.message}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <label
              htmlFor="lengthCm"
              className="text-primary flex items-center gap-2 text-sm font-semibold"
            >
              <Ruler className="size-4" />
              Panjang atau Tinggi Badan
            </label>

            <div className="relative">
              <Input
                id="lengthCm"
                type="number"
                min="25"
                max="140"
                step="0.1"
                inputMode="decimal"
                placeholder="Contoh: 75"
                aria-invalid={!!errors.lengthCm}
                className="h-12 rounded-xl border-[#DDE8D7] bg-white pr-12"
                {...register("lengthCm", {
                  valueAsNumber: true,
                })}
              />

              <span className="pointer-events-none absolute inset-y-0 right-4 flex items-center text-sm text-[#829580]">
                cm
              </span>
            </div>

            {errors.lengthCm && (
              <p role="alert" className="text-destructive text-xs">
                {errors.lengthCm.message}
              </p>
            )}
          </div>
        </div>

        {save.isError && (
          <p role="alert" className="text-destructive text-sm">
            Gagal menyimpan pengukuran. Silakan coba lagi.
          </p>
        )}

        <div className="flex flex-col-reverse gap-3 border-t border-[#E9EEE5] pt-5 sm:flex-row sm:justify-end">
          <Button
            type="button"
            variant="outline"
            onClick={onCancel}
            disabled={save.isPending}
            className="text-primary h-11 cursor-pointer rounded-xl border-[#DDE8D7] px-5"
          >
            Batal
          </Button>

          <Button
            type="submit"
            disabled={isSubmitting || save.isPending}
            className="border-primary bg-accent text-primary h-11 cursor-pointer gap-2 rounded-xl border px-5 font-semibold hover:bg-[#EDCC94]"
          >
            {save.isPending ? (
              <>
                <LoaderCircle className="size-4 animate-spin" />
                Menyimpan...
              </>
            ) : (
              <>
                <Check className="size-4" />
                Simpan Pengukuran
              </>
            )}
          </Button>
        </div>
      </form>
    </section>
  );
};

export default GrowthMeasurementForm;
