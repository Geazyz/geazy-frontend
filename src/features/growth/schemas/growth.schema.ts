import { z } from "zod";
import { getLocalDateString } from "@/features/growth/utils/growth.utils";

export const growthMeasurementSchema = z.object({
  measuredAt: z.iso
    .date("Tanggal pengukuran tidak valid")
    .refine(
      (date) => date <= getLocalDateString(),
      "Tanggal pengukuran tidak boleh di masa depan",
    ),

  weightKg: z
    .number({
      error: "Berat badan harus berupa angka",
    })
    .finite()
    .min(0.1, "Berat badan harus lebih dari 0 kg")
    .max(100, "Periksa kembali nilai berat badan"),

  lengthCm: z
    .number({
      error: "Panjang badan harus berupa angka",
    })
    .finite()
    .min(20, "Periksa kembali panjang badan")
    .max(200, "Periksa kembali panjang badan"),

  notes: z.string().trim().max(200, "Catatan maksimal 200 karakter"),
});

export type GrowthMeasurementFormData = z.infer<typeof growthMeasurementSchema>;
