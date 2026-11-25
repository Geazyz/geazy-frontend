"use client";

import { create } from "zustand";

interface MenuStore {
  excludedByChild: Record<string, string[]>;
  favoritesByChild: Record<string, string[]>;
  toggleExcludedItem: (childId: string, key: string) => void;
  toggleFavorite: (childId: string, recipeId: string) => void;
}

export const toggleItem = (items: string[], value: string) =>
  items.includes(value)
    ? items.filter((item) => item !== value)
    : [...items, value];

export const useMenuStore = create<MenuStore>()((set) => ({
  excludedByChild: {},
  favoritesByChild: {},
  toggleExcludedItem: (childId, key) =>
    set((state) => ({
      excludedByChild: {
        ...state.excludedByChild,
        [childId]: toggleItem(state.excludedByChild[childId] ?? [], key),
      },
    })),
  toggleFavorite: (childId, recipeId) =>
    set((state) => ({
      favoritesByChild: {
        ...state.favoritesByChild,
        [childId]: toggleItem(state.favoritesByChild[childId] ?? [], recipeId),
      },
    })),
}));
