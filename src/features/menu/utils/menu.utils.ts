import type { NutrientsDTO } from "@/shared/repository/nutrilog/dto";

export const getMenuNutrition = (nutrients: NutrientsDTO, portion = 1) => ({
  energyKcal: nutrients.energy_kcal * portion,
  proteinG: nutrients.protein_g * portion,
  fatG: nutrients.fat_g * portion,
  carbohydrateG: nutrients.carbs_g * portion,
  ironMg: nutrients.iron_mg * portion,
});
