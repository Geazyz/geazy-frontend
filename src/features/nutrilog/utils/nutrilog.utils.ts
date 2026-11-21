import { foodCatalog } from "@/features/nutrilog/data/data";
import type {
  FoodNutrition,
  FoodPortion,
  MealType,
  NutrilogEntry,
  NutritionTotals,
  NutritionTrendPoint,
} from "@/features/nutrilog/types/type";

export const mealLabels: Record<MealType, string> = {
  breakfast: "Sarapan",
  lunch: "Makan Siang",
  dinner: "Makan Malam",
  snack: "Camilan",
};

export const mealOrder: Record<MealType, number> = {
  breakfast: 0,
  lunch: 1,
  snack: 2,
  dinner: 3,
};

export const emptyNutrition = (): NutritionTotals => ({
  energyKcal: 0,
  proteinG: 0,
  fatG: 0,
  carbohydrateG: 0,
  ironMg: 0,
});

export const formatNutritionNumber = (value: number) =>
  new Intl.NumberFormat("id-ID", {
    maximumFractionDigits: 1,
  }).format(value);

export const getLocalDateString = (date = new Date()) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

export const formatNutrilogDate = (date: string) => {
  if (!date) return "Pilih tanggal";

  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${date}T00:00:00Z`));
};

export const formatNutrilogShortDate = (date: string) => {
  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "short",
    timeZone: "UTC",
  }).format(new Date(`${date}T00:00:00Z`));
};

export const getFoodById = (id: string) => {
  return foodCatalog.find((food) => food.id === id);
};

export const addNutrition = (
  first: NutritionTotals,
  second: FoodNutrition,
): NutritionTotals => ({
  energyKcal: first.energyKcal + second.energyKcal,
  proteinG: first.proteinG + second.proteinG,
  fatG: first.fatG + second.fatG,
  carbohydrateG: first.carbohydrateG + second.carbohydrateG,
  ironMg: first.ironMg + second.ironMg,
});

export const getPortionNutrition = (portion: FoodPortion): NutritionTotals => {
  const food = getFoodById(portion.foodId);

  if (!food || !Number.isFinite(portion.grams) || portion.grams <= 0) {
    return emptyNutrition();
  }

  const ratio = portion.grams / 100;

  return {
    energyKcal: food.nutritionPer100g.energyKcal * ratio,
    proteinG: food.nutritionPer100g.proteinG * ratio,
    fatG: food.nutritionPer100g.fatG * ratio,
    carbohydrateG: food.nutritionPer100g.carbohydrateG * ratio,
    ironMg: food.nutritionPer100g.ironMg * ratio,
  };
};

export const getItemsNutrition = (items: FoodPortion[]): NutritionTotals => {
  return items.reduce(
    (totals, portion) => addNutrition(totals, getPortionNutrition(portion)),
    emptyNutrition(),
  );
};

export const getEntriesNutrition = (
  entries: NutrilogEntry[],
): NutritionTotals => {
  return entries.reduce(
    (totals, entry) => addNutrition(totals, getItemsNutrition(entry.items)),
    emptyNutrition(),
  );
};

export const getNutritionTrend = (
  entries: NutrilogEntry[],
  endDate: string,
  count = 7,
): NutritionTrendPoint[] => {
  if (!endDate) return [];

  const result: NutritionTrendPoint[] = [];

  for (let index = count - 1; index >= 0; index--) {
    const date = new Date(`${endDate}T00:00:00Z`);

    date.setUTCDate(date.getUTCDate() - index);

    const dateString = date.toISOString().slice(0, 10);

    const dailyEntries = entries.filter((entry) => entry.date === dateString);

    result.push({
      date: dateString,
      label: formatNutrilogShortDate(dateString),
      energyKcal: Math.round(getEntriesNutrition(dailyEntries).energyKcal),
    });
  }

  return result;
};
