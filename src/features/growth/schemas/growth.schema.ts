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
    .min(0.5, "Berat badan minimal 0,5 kg")
    .max(40, "Berat badan maksimal 40 kg"),

  lengthCm: z
    .number({
      error: "Panjang badan harus berupa angka",
    })
    .finite()
    .min(25, "Panjang atau tinggi badan minimal 25 cm")
    .max(140, "Panjang atau tinggi badan maksimal 140 cm"),
});

export type GrowthMeasurementFormData = z.infer<typeof growthMeasurementSchema>;
