import { NutritionTotals } from "@/features/nutrilog/types/type";
import { Beef, Droplets, Flame, LucideIcon } from "lucide-react";
import { MenuArtwork } from "@/features/menu/types/type";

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

export interface FeaturePlaceholderProps {
  title: string;
  description: string;
  icon: LucideIcon;
}

export interface GrowthSummaryCardProps {
  label: string;
  value: string;
  count: number;
  icon: LucideIcon;
  color: string;
}

export interface RecipeArtworkProps {
  artwork: MenuArtwork;
  className?: string;
}
