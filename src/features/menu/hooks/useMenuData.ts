"use client";

import { useDashboardChild } from "@/features/dashboard/container/DashboardChildProvider";
import {
  useMenuRecommendationsQuery,
  usePantryQuery,
} from "@/shared/repository/menu/query";
import { useMenuStore } from "@/features/menu/store/menu.store";
import { getMenuNutrition } from "@/features/menu/utils/menu.utils";
import { getLocalDateString } from "@/features/nutrilog/utils/nutrilog.utils";
import type {
  MenuCategory,
  MenuFocus,
  MenuRecommendation,
} from "@/features/menu/types/type";

const emptyKeys: string[] = [];

export function useMenuChild() {
  const selection = useDashboardChild();
  const profiles = selection?.children;
  const selectedChild = selection?.selectedChild;
  const selectedChildId = selectedChild?.id ?? "";
  const pantry = usePantryQuery(selectedChildId);
  const excludedIds =
    useMenuStore((state) => state.excludedByChild[selectedChildId]) ??
    emptyKeys;
  const favoriteIds =
    useMenuStore((state) => state.favoritesByChild[selectedChildId]) ??
    emptyKeys;
  const toggleExcludedItem = useMenuStore((state) => state.toggleExcludedItem);
  const toggleFavorite = useMenuStore((state) => state.toggleFavorite);
  const pantryIds = (pantry.data ?? emptyKeys).filter(
    (key) => !excludedIds.includes(key),
  );

  return {
    profiles,
    selectedChild,
    selectedChildId,
    pantry,
    pantryIds,
    excludedIds,
    favoriteIds,
    ageMonths: selectedChild?.age_months ?? null,
    toggleFavorite,
    toggleExcludedItem,
  };
}

export function useMenuData({
  search,
  category,
  focus,
  onlyReady,
  onlyFavorites,
}: {
  search: string;
  category: MenuCategory | "all";
  focus: MenuFocus;
  onlyReady: boolean;
  onlyFavorites: boolean;
}) {
  const child = useMenuChild();
  const {
    selectedChildId,
    pantry,
    pantryIds,
    excludedIds,
    favoriteIds,
    ageMonths,
  } = child;
  const query = useMenuRecommendationsQuery(
    selectedChildId,
    {
      date: getLocalDateString(),
      ingredient_keys: pantryIds,
      meal_type: category === "main" ? "utama" : category,
    },
    pantry.data !== undefined && (ageMonths === null || ageMonths >= 6),
  );

  const keyword = search.trim().toLowerCase();
  const allRecommendations = (query.data?.recommendations ?? []).flatMap(
    (item): MenuRecommendation[] => {
      const ingredients = item.ingredients ?? [];
      if (
        ingredients.some(({ ingredient_key }) =>
          excludedIds.includes(ingredient_key),
        )
      ) {
        return [];
      }

      const keys = [
        ...new Set(ingredients.map(({ ingredient_key }) => ingredient_key)),
      ];
      const missingIds = keys.filter((key) => !pantryIds.includes(key));
      const isSnack = item.meal_type === "snack";
      return [
        {
          recipe: {
            id: item.recipe_id,
            title: item.title,
            category: isSnack ? "snack" : "main",
            artwork: isSnack ? "banana" : "soup",
          },
          nutrition: getMenuNutrition(item.base_nutrients),
          missingIds,
          matchPercentage: keys.length
            ? Math.round((1 - missingIds.length / keys.length) * 100)
            : 0,
          isReady: keys.length > 0 && missingIds.length === 0,
        },
      ];
    },
  );

  const recommendations = allRecommendations.filter(({ recipe, isReady }) => {
    if (onlyReady && !isReady) return false;
    if (onlyFavorites && !favoriteIds.includes(recipe.id)) return false;
    const ingredients =
      query.data?.recommendations?.find((item) => item.recipe_id === recipe.id)
        ?.ingredients ?? [];
    return [recipe.title, ...ingredients.map((item) => item.display_name)].some(
      (label) => label.toLowerCase().includes(keyword),
    );
  });
  if (focus !== "balanced") {
    recommendations.sort((a, b) => b.nutrition[focus] - a.nutrition[focus]);
  }

  return {
    ...child,
    query,
    recommendations,
    allRecommendations,
    readyCount: allRecommendations.filter((item) => item.isReady).length,
    favoriteCount: favoriteIds.length,
  };
}
