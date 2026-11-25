import type { MealTimeDTO, NutrientsDTO } from "../nutrilog/dto";

export interface HouseholdIngredientDTO {
  ingredient_key: string;
  display_name: string;
  category: string;
}

export interface PantryDTO {
  ingredient_keys: string[] | null;
}

export interface RecipeIngredientDTO {
  ingredient_key: string;
  display_name: string;
  grams: number;
  amount_urt?: string;
  urt_unit?: string;
}

interface RecipeDTO {
  recipe_id: string;
  title: string;
  meal_type: string;
  min_age_months: number;
  max_age_months: number;
  ingredients: RecipeIngredientDTO[] | null;
  base_nutrients: NutrientsDTO;
}

export interface RecommendedRecipeDTO extends RecipeDTO {
  score: number;
}

export interface RecipeDetailDTO extends RecipeDTO {
  steps: string[] | null;
  texture_label: string;
  disclaimer: string;
}

export interface RecommendMenuRequestDTO {
  date: string;
  ingredient_keys?: string[];
  meal_type: "all" | "utama" | "snack";
}

export interface RecommendMenuResponseDTO {
  age_months: number;
  recommendations: RecommendedRecipeDTO[] | null;
  disclaimer: string;
  suggested_add_ons: string[] | null;
}

export interface LogRecipeRequestDTO {
  logged_date: string;
  meal_time: MealTimeDTO;
  portion: number;
}
