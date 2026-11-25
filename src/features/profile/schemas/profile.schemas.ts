import { z } from "zod";
import { getLocalDateString } from "@/features/profile/utils/profile.utils";

export const childProfileSchema = z.object({
  nickname: z
    .string()
    .trim()
    .min(1, "Nama anak wajib diisi")
    .max(60, "Nama maksimal 60 karakter"),

  birth_date: z.iso
    .date({ error: "Tanggal lahir tidak valid" })
    .refine(
      (date) => date <= getLocalDateString(),
      "Tanggal lahir tidak boleh di masa depan",
    ),

  gender: z.enum(["male", "female"], {
    error: "Pilih jenis kelamin",
  }),

  is_breastfeeding: z.boolean(),
});

export type ChildProfileFormData = z.infer<typeof childProfileSchema>;
