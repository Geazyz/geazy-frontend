export const mealTimes = ["pagi", "siang", "sore", "malam", "snack"] as const;
export const foodHistoryLimit = 30;
export type MealTimeDTO = (typeof mealTimes)[number];

export interface NutrientsDTO {
  energy_kcal: number;
  protein_g: number;
  iron_mg: number;
  fat_g: number;
  carbs_g: number;
}

export interface FoodLogItemDTO {
  tkpi_food_id: string;
  tkpi_food_name?: string;
  input_name?: string;
  amount: number;
  unit: string;
  grams: number;
}

export interface FoodLogDTO {
  id: string;
  logged_date: string;
  meal_time: MealTimeDTO;
  raw_text?: string;
  items: FoodLogItemDTO[];
  total_nutrients: NutrientsDTO;
}

export interface SaveFoodLogDTO {
  logged_date: string;
  meal_time: MealTimeDTO;
  raw_text?: string;
  items: FoodLogItemDTO[];
}

export interface DailySummaryDTO {
  logs: FoodLogDTO[] | null;
  logs_count: number;
  target_label: string;
  disclaimer: string;
  progress:
    | {
        key: string;
        label: string;
        consumed: number;
        target: number;
        unit: string;
        is_low: boolean;
      }[]
    | null;
}

export interface ParsedFoodDTO {
  items: FoodLogItemDTO[] | null;
  disclaimer: string;
}

export interface TKPIFoodDTO {
  food_id: string;
  name: string;
  category?: string;
}
