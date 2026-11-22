import type {
  FoodPortion,
  FoodNutrition,
} from "@/features/nutrilog/types/type";

export type MenuCategory = "main" | "snack";

export type MenuFocus = "balanced" | "energyKcal" | "proteinG" | "ironMg";

export type MenuArtwork =
  "soup" | "egg" | "leaf" | "fish" | "potato" | "banana";

export interface MenuTextureGuide {
  sixToEight: string;
  nineToEleven: string;
  twelvePlus: string;
}

export interface MenuRecipe {
  id: string;
  title: string;
  description: string;
  category: MenuCategory;
  artwork: MenuArtwork;
  minutes: number;
  servings: number;
  minAgeMonths: number;
  ingredients: FoodPortion[];
  steps: string[];
  texture: MenuTextureGuide;
  tips: string[];
}

export interface MenuRecommendation {
  recipe: MenuRecipe;
  nutrition: FoodNutrition;
  missingIds: string[];
  availableCount: number;
  matchPercentage: number;
  isReady: boolean;
  score: number;
}
