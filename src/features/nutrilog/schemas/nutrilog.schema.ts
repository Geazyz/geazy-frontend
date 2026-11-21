import { z } from "zod";

import { foodCatalog } from "@/features/nutrilog/data/data";
import { getLocalDateString } from "@/features/nutrilog/utils/nutrilog.utils";

const foodPortionSchema = z.object({
  foodId: z
    .string()
    .min(1, "Pilih bahan makanan")
    .refine(
      (id) => foodCatalog.some((food) => food.id === id),
      "Bahan makanan tidak ditemukan",
    ),

  grams: z
    .number({
      error: "Porsi harus berupa angka",
    })
    .finite()
    .min(1, "Porsi minimal 1 gram")
    .max(1000, "Periksa kembali berat porsi"),
});

export const nutrilogEntrySchema = z.object({
  date: z.iso
    .date({ error: "Tanggal tidak valid" })
    .refine(
      (date) => date <= getLocalDateString(),
      "Tanggal tidak boleh di masa depan",
    ),

  mealType: z.enum(["breakfast", "lunch", "dinner", "snack"], {
    error: "Pilih waktu makan",
  }),

  items: z
    .array(foodPortionSchema)
    .min(1, "Tambahkan minimal satu makanan")
    .max(12, "Maksimal 12 bahan dalam satu catatan"),

  notes: z.string().trim().max(300, "Catatan maksimal 300 karakter"),
});

export type NutrilogEntryFormData = z.infer<typeof nutrilogEntrySchema>;
