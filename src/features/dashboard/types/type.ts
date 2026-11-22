import { NutritionTotals } from "@/features/nutrilog/types/type";
import { Beef, Droplets, Flame } from "lucide-react";

export interface NutritionStatsProps {
  totals: NutritionTotals;
}

export interface NutritionEntryCountProps {
  count: number;
}

export const nutritionStats = [
  {
    key: "energyKcal",
    label: "Energi",
    unit: "kkal",
    icon: Flame,
  },
  {
    key: "proteinG",
    label: "Protein",
    unit: "g",
    icon: Beef,
  },
  {
    key: "ironMg",
    label: "Zat Besi",
    unit: "mg",
    icon: Droplets,
  },
] as const;