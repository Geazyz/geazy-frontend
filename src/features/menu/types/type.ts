import type { FoodNutrition } from "@/features/nutrilog/types/type";

export type MenuCategory = "main" | "snack";
export type MenuFocus = "balanced" | "energyKcal" | "proteinG" | "ironMg";
export type MenuArtwork =
  "soup" | "egg" | "leaf" | "fish" | "potato" | "banana";

export interface MenuRecommendation {
  recipe: {
    id: string;
    title: string;
    category: MenuCategory;
    artwork: MenuArtwork;
  };
  nutrition: FoodNutrition;
  missingIds: string[];
  matchPercentage: number;
  isReady: boolean;
}
