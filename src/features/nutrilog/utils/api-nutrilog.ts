import {
  foodHistoryLimit,
  type FoodLogDTO,
  type MealTimeDTO,
} from "@/shared/repository/nutrilog/dto";
import { formatNutrilogShortDate } from "./nutrilog.utils";

export const mealTimeLabels: Record<MealTimeDTO, string> = {
  pagi: "Sarapan",
  siang: "Makan Siang",
  sore: "Makan Sore",
  malam: "Makan Malam",
  snack: "Camilan",
};

export function totalLoggedNutrients(logs: FoodLogDTO[]) {
  return logs.reduce(
    (total, { total_nutrients }) => ({
      energyKcal: total.energyKcal + (total_nutrients?.energy_kcal ?? 0),
      proteinG: total.proteinG + (total_nutrients?.protein_g ?? 0),
      ironMg: total.ironMg + (total_nutrients?.iron_mg ?? 0),
      fatG: total.fatG + (total_nutrients?.fat_g ?? 0),
      carbohydrateG: total.carbohydrateG + (total_nutrients?.carbs_g ?? 0),
    }),
    { energyKcal: 0, proteinG: 0, ironMg: 0, fatG: 0, carbohydrateG: 0 },
  );
}

export function getLoggedEnergyTrend(
  history: FoodLogDTO[],
  dailyLogs: FoodLogDTO[] | undefined,
  endDate: string,
) {
  if (!endDate) return [];
  const energyByDate = new Map<string, number>();
  for (const entry of history) {
    const date = entry.logged_date.slice(0, 10);
    energyByDate.set(
      date,
      (energyByDate.get(date) ?? 0) + (entry.total_nutrients?.energy_kcal ?? 0),
    );
  }
  const oldestDate = [...energyByDate.keys()].sort()[0];
  if (dailyLogs)
    energyByDate.set(endDate, totalLoggedNutrients(dailyLogs).energyKcal);

  return Array.from({ length: 7 }, (_, index) => {
    const date = new Date(`${endDate}T00:00:00Z`);
    date.setUTCDate(date.getUTCDate() + index - 6);
    const key = date.toISOString().slice(0, 10);
    const hasFullDay =
      (key === endDate && dailyLogs !== undefined) ||
      history.length < foodHistoryLimit ||
      key > oldestDate;
    return {
      date: key,
      label: formatNutrilogShortDate(key),
      energyKcal: hasFullDay ? Math.round(energyByDate.get(key) ?? 0) : null,
    };
  });
}
