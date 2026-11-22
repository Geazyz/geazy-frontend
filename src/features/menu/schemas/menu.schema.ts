import { z } from "zod";
import { getLocalDateString } from "@/features/nutrilog/utils/nutrilog.utils";

export const menuLogSchema = z.object({
  date: z.iso
    .date({ error: "Tanggal tidak valid" })
    .refine(
      (date) => date <= getLocalDateString(),
      "Tanggal tidak boleh di masa depan",
    ),

  mealType: z.enum(["breakfast", "lunch", "dinner", "snack"], {
    error: "Pilih waktu makan",
  }),

  consumedPercent: z
    .number({
      error: "Pilih porsi yang dikonsumsi",
    })
    .min(1, "Porsi harus lebih dari 0%")
    .max(100, "Porsi tidak boleh melebihi 100%"),

  notes: z.string().trim().max(200, "Catatan maksimal 200 karakter"),

  reviewed: z.boolean().refine((value) => value, {
    message: "Periksa bahan dan tekstur sebelum mencatat",
  }),
});

export type MenuLogFormData = z.infer<typeof menuLogSchema>;
