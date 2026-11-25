export type MealType = "breakfast" | "lunch" | "dinner" | "snack";

export interface FoodNutrition {
  energyKcal: number;
  proteinG: number;
  fatG: number;
  carbohydrateG: number;
  ironMg: number;
}

export interface FoodCatalogItem {
  id: string;
  name: string;
  category: string;
  nutritionPer100g: FoodNutrition;
}

export interface FoodPortion {
  foodId: string;
  grams: number;
}

export interface NutrilogEntry {
  id: string;
  childId: string;
  date: string;
  mealType: MealType;
  items: FoodPortion[];
  notes: string;
  createdAt: string;
}

export type CreateNutrilogEntry = Omit<NutrilogEntry, "id" | "createdAt">;

export interface NutritionTrendPoint {
  date: string;
  label: string;
  energyKcal: number | null;
}

export type NutritionTotals = FoodNutrition;
