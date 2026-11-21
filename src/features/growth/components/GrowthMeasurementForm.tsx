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
import {
  growthMeasurementSchema,
  type GrowthMeasurementFormData,
} from "@/features/growth/schemas/growth.schema";
import { getLocalDateString } from "@/features/growth/utils/growth.utils";

interface GrowthMeasurementFormProps {
  onSaved: () => void;
  onCancel: () => void;
}

const GrowthMeasurementForm = ({
  onSaved,
  onCancel,
}: GrowthMeasurementFormProps) => {
  const { selectedChild, selectedChildId, measurements, addMeasurement } =
    useGrowthData();

  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<GrowthMeasurementFormData>({
    resolver: zodResolver(growthMeasurementSchema),
    mode: "onTouched",
    defaultValues: {
      measuredAt: "",
      notes: "",
    },
  });

  const onSubmit: SubmitHandler<GrowthMeasurementFormData> = (data) => {
    if (!selectedChildId) return;

    const exists = measurements.some(
      (measurement) => measurement.measuredAt === data.measuredAt,
    );

    if (exists) {
      setError("measuredAt", {
        type: "manual",
        message:
          "Sudah ada pengukuran pada tanggal ini. Hapus catatan lama jika ingin menggantinya.",
      });

      return;
    }

    addMeasurement({
      childId: selectedChildId,
      measuredAt: data.measuredAt,
      weightKg: data.weightKg,
      lengthCm: data.lengthCm,
      notes: data.notes,
    });

    toast.add({
      title: "Pengukuran Berhasil Dicatat",
      description: `Data pertumbuhan ${selectedChild?.name ?? "si kecil"} berhasil ditambahkan.`,
      type: "success",
    });

    reset();
    onSaved();
  };

  return (
    <section className="rounded-[24px] border border-[#DCE8D4] bg-white p-5 shadow-[0_4px_24px_rgba(40,92,70,0.05)] sm:p-6">
      <div className="mb-6 flex items-start justify-between gap-4">
        <div>
          <h2 className="text-primary text-lg font-bold">Tambah Pengukuran</h2>

          <p className="mt-1 text-sm text-[#789174]">
            Catat hasil pengukuran {selectedChild?.name}.
          </p>
        </div>

        <button
          type="button"
          onClick={onCancel}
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
                min="0.1"
                max="100"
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
              Panjang Badan
            </label>

            <div className="relative">
              <Input
                id="lengthCm"
                type="number"
                min="20"
                max="200"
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

        <div className="space-y-2">
          <label htmlFor="notes" className="text-primary text-sm font-semibold">
            Catatan Tambahan
            <span className="ml-2 font-normal text-[#8B9B86]">Opsional</span>
          </label>

          <textarea
            id="notes"
            rows={3}
            placeholder="Contoh: Pengukuran dilakukan di Posyandu."
            aria-invalid={!!errors.notes}
            className="w-full resize-none rounded-xl border border-[#DDE8D7] bg-white px-4 py-3 text-sm text-[#285C46] transition-colors outline-none placeholder:text-[#9BAA97] focus:border-[#5D8153]"
            {...register("notes")}
          />

          {errors.notes && (
            <p role="alert" className="text-destructive text-xs">
              {errors.notes.message}
            </p>
          )}
        </div>

        <div className="flex flex-col-reverse gap-3 border-t border-[#E9EEE5] pt-5 sm:flex-row sm:justify-end">
          <Button
            type="button"
            variant="outline"
            onClick={onCancel}
            className="text-primary h-11 cursor-pointer rounded-xl border-[#DDE8D7] px-5"
          >
            Batal
          </Button>

          <Button
            type="submit"
            disabled={isSubmitting}
            className="border-primary bg-accent text-primary h-11 cursor-pointer gap-2 rounded-xl border px-5 font-semibold hover:bg-[#EDCC94]"
          >
            {isSubmitting ? (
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
