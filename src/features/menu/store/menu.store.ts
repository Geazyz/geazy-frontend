"use client";

import { create } from "zustand";

interface MenuStore {
  pantryByChild: Record<string, string[]>;
  excludedByChild: Record<string, string[]>;
  favoritesByChild: Record<string, string[]>;

  togglePantryItem: (childId: string, foodId: string) => void;

  toggleExcludedItem: (childId: string, foodId: string) => void;

  toggleFavorite: (childId: string, recipeId: string) => void;

  clearPantry: (childId: string) => void;
}

const toggleItem = (items: string[], value: string): string[] =>
  items.includes(value)
    ? items.filter((item) => item !== value)
    : [...items, value];

export const useMenuStore = create<MenuStore>()((set) => ({
  pantryByChild: {},
  excludedByChild: {},
  favoritesByChild: {},

  togglePantryItem: (childId, foodId) =>
    set((state) => {
      const excluded = state.excludedByChild[childId] ?? [];

      if (excluded.includes(foodId)) {
        return state;
      }

      const current = state.pantryByChild[childId] ?? [];

      return {
        pantryByChild: {
          ...state.pantryByChild,
          [childId]: toggleItem(current, foodId),
        },
      };
    }),

  toggleExcludedItem: (childId, foodId) =>
    set((state) => {
      const currentExcluded = state.excludedByChild[childId] ?? [];

      const nextExcluded = toggleItem(currentExcluded, foodId);

      const currentPantry = state.pantryByChild[childId] ?? [];

      return {
        excludedByChild: {
          ...state.excludedByChild,
          [childId]: nextExcluded,
        },

        pantryByChild: {
          ...state.pantryByChild,
          [childId]: nextExcluded.includes(foodId)
            ? currentPantry.filter((id) => id !== foodId)
            : currentPantry,
        },
      };
    }),

  toggleFavorite: (childId, recipeId) =>
    set((state) => ({
      favoritesByChild: {
        ...state.favoritesByChild,
        [childId]: toggleItem(state.favoritesByChild[childId] ?? [], recipeId),
      },
    })),

  clearPantry: (childId) =>
    set((state) => ({
      pantryByChild: {
        ...state.pantryByChild,
        [childId]: [],
      },
    })),
}));
