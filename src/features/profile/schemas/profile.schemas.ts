import { z } from "zod";
import { getLocalDateString } from "@/features/profile/utils/profile.utils";

export const childProfileSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Nama minimal 2 karakter")
    .max(50, "Nama maksimal 50 karakter"),

  birthDate: z.iso
    .date({ error: "Tanggal lahir tidak valid" })
    .refine(
      (date) => date <= getLocalDateString(),
      "Tanggal lahir tidak boleh di masa depan",
    ),

  gender: z.enum(["male", "female"], {
    error: "Pilih jenis kelamin",
  }),

  feedingType: z.enum(["breastmilk", "formula", "mixed", "other"], {
    error: "Pilih status pemberian ASI/susu",
  }),

  allergies: z.string().max(300, "Daftar alergi maksimal 300 karakter"),
});

export type ChildProfileFormData = z.infer<typeof childProfileSchema>;
