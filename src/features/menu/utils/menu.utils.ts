import { menuRecipes } from "@/features/menu/data/data";
import { foodCatalog } from "@/features/nutrilog/data/data";
import { getItemsNutrition } from "@/features/nutrilog/utils/nutrilog.utils";
import type {
  MenuCategory,
  MenuFocus,
  MenuRecommendation,
  MenuRecipe,
} from "@/features/menu/types/type";

export const getMenuRecipeById = (id: string) =>
  menuRecipes.find((recipe) => recipe.id === id);

export const getMenuRecipeNutrition = (recipe: MenuRecipe) =>
  getItemsNutrition(recipe.ingredients);

export const getChildAgeMonths = (ageLabel: string): number | null => {
  const match = ageLabel.match(/(\d+)\s*bulan/i);

  if (!match) return null;

  const months = Number(match[1]);

  return Number.isFinite(months) ? months : null;
};

export const getRecipeTexture = (
  recipe: MenuRecipe,
  ageMonths: number | null,
) => {
  if (ageMonths === null) {
    return "Sesuaikan tekstur dengan kemampuan makan anak.";
  }

  if (ageMonths < 9) {
    return recipe.texture.sixToEight;
  }

  if (ageMonths < 12) {
    return recipe.texture.nineToEleven;
  }

  return recipe.texture.twelvePlus;
};

export const getRecipeAllergens = (recipe: MenuRecipe): string[] => {
  const foodIds = recipe.ingredients.map((item) => item.foodId);

  const allergens: string[] = [];

  if (foodIds.includes("egg")) allergens.push("Telur");
  if (foodIds.includes("fish")) allergens.push("Ikan");
  if (foodIds.includes("tofu")) allergens.push("Kedelai");

  return allergens;
};

export const getRecipeIngredientNames = (recipe: MenuRecipe) =>
  recipe.ingredients.map((ingredient) => {
    const food = foodCatalog.find((item) => item.id === ingredient.foodId);

    return food?.name ?? ingredient.foodId;
  });

export const getMenuRecommendations = ({
  pantryIds,
  excludedIds,
  favoriteIds,
  focus = "balanced",
  category = "all",
  search = "",
  onlyReady = false,
  onlyFavorites = false,
  ageMonths,
}: {
  pantryIds: string[];
  excludedIds: string[];
  favoriteIds: string[];
  focus?: MenuFocus;
  category?: MenuCategory | "all";
  search?: string;
  onlyReady?: boolean;
  onlyFavorites?: boolean;
  ageMonths: number | null;
}): MenuRecommendation[] => {
  if (ageMonths !== null && ageMonths < 6) {
    return [];
  }

  const normalizedSearch = search.trim().toLowerCase();

  return menuRecipes
    .filter((recipe) => ageMonths === null || ageMonths >= recipe.minAgeMonths)
    .filter(
      (recipe) =>
        !recipe.ingredients.some((ingredient) =>
          excludedIds.includes(ingredient.foodId),
        ),
    )
    .filter((recipe) => category === "all" || recipe.category === category)
    .filter((recipe) => !onlyFavorites || favoriteIds.includes(recipe.id))
    .filter((recipe) => {
      if (!normalizedSearch) return true;

      const searchableText = [
        recipe.title,
        recipe.description,
        ...getRecipeIngredientNames(recipe),
      ]
        .join(" ")
        .toLowerCase();

      return searchableText.includes(normalizedSearch);
    })
    .map((recipe) => {
      const requiredIds = recipe.ingredients.map(
        (ingredient) => ingredient.foodId,
      );

      const missingIds = requiredIds.filter((id) => !pantryIds.includes(id));

      const availableCount = requiredIds.length - missingIds.length;

      const matchPercentage = Math.round(
        (availableCount / requiredIds.length) * 100,
      );

      const isReady = pantryIds.length > 0 && missingIds.length === 0;

      const nutrition = getMenuRecipeNutrition(recipe);

      const focusScore =
        focus === "energyKcal"
          ? nutrition.energyKcal / 200
          : focus === "proteinG"
            ? nutrition.proteinG / 15
            : focus === "ironMg"
              ? nutrition.ironMg / 3
              : 0;

      const score = (isReady ? 20 : 0) + matchPercentage / 10 + focusScore * 4;

      return {
        recipe,
        nutrition,
        missingIds,
        availableCount,
        matchPercentage,
        isReady,
        score,
      };
    })
    .filter((recommendation) => !onlyReady || recommendation.isReady)
    .sort((first, second) => second.score - first.score);
};
