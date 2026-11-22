"use client";

import { useMemo } from "react";
import { useDashboardData } from "@/shared/store/dashboard.store";
import { useMenuStore } from "@/features/menu/store/menu.store";
import {
  getChildAgeMonths,
  getMenuRecommendations,
} from "@/features/menu/utils/menu.utils";
import type { MenuCategory, MenuFocus } from "@/features/menu/types/type";

const EMPTY_ITEMS: string[] = [];

interface UseMenuDataOptions {
  search?: string;
  category?: MenuCategory | "all";
  focus?: MenuFocus;
  onlyReady?: boolean;
  onlyFavorites?: boolean;
}

export const useMenuData = ({
  search = "",
  category = "all",
  focus = "balanced",
  onlyReady = false,
  onlyFavorites = false,
}: UseMenuDataOptions = {}) => {
  const { selectedChild, selectedChildId } = useDashboardData();

  const pantryByChild = useMenuStore((state) => state.pantryByChild);

  const excludedByChild = useMenuStore((state) => state.excludedByChild);

  const favoritesByChild = useMenuStore((state) => state.favoritesByChild);

  const togglePantryItem = useMenuStore((state) => state.togglePantryItem);

  const toggleExcludedItem = useMenuStore((state) => state.toggleExcludedItem);

  const toggleFavorite = useMenuStore((state) => state.toggleFavorite);

  const clearPantry = useMenuStore((state) => state.clearPantry);

  const pantryIds = pantryByChild[selectedChildId] ?? EMPTY_ITEMS;

  const excludedIds = excludedByChild[selectedChildId] ?? EMPTY_ITEMS;

  const favoriteIds = favoritesByChild[selectedChildId] ?? EMPTY_ITEMS;

  const ageMonths = getChildAgeMonths(selectedChild?.ageLabel ?? "");

  const allRecommendations = useMemo(
    () =>
      getMenuRecommendations({
        pantryIds,
        excludedIds,
        favoriteIds,
        ageMonths,
      }),
    [pantryIds, excludedIds, favoriteIds, ageMonths],
  );

  const recommendations = useMemo(
    () =>
      getMenuRecommendations({
        pantryIds,
        excludedIds,
        favoriteIds,
        ageMonths,
        search,
        category,
        focus,
        onlyReady,
        onlyFavorites,
      }),
    [
      pantryIds,
      excludedIds,
      favoriteIds,
      ageMonths,
      search,
      category,
      focus,
      onlyReady,
      onlyFavorites,
    ],
  );

  return {
    selectedChild,
    selectedChildId,
    ageMonths,
    pantryIds,
    excludedIds,
    favoriteIds,
    allRecommendations,
    recommendations,
    readyCount: allRecommendations.filter((item) => item.isReady).length,
    favoriteCount: favoriteIds.length,
    togglePantryItem,
    toggleExcludedItem,
    toggleFavorite,
    clearPantry,
  };
};
