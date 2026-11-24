interface DashboardNutrientsDTO {
  energy_kcal: number;
  protein_g: number;
  iron_mg: number;
}

export interface DashboardNutritionDTO {
  logs_count: number;
  logs: { total_nutrients: DashboardNutrientsDTO }[] | null;
}

export interface DashboardRecipeDTO {
  recipe_id: string;
  title: string;
  meal_type: string;
  texture: string;
  base_nutrients: DashboardNutrientsDTO;
}

export interface DashboardRecommendationsDTO {
  recommendations: DashboardRecipeDTO[] | null;
}
