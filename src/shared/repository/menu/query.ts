"use client";

import {
  skipToken,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import {
  getIngredients,
  getPantry,
  getRecipe,
  logRecipe,
  recommendMenu,
  savePantry,
} from "./action";
import type { RecommendMenuRequestDTO } from "./dto";

const pantryKey = (childId: string) => ["menu", "pantry", childId] as const;

export const useMenuIngredientsQuery = () =>
  useQuery({
    queryKey: ["menu", "ingredients"],
    queryFn: ({ signal }) => getIngredients(signal),
  });

export const usePantryQuery = (childId: string) =>
  useQuery({
    queryKey: pantryKey(childId),
    queryFn: childId ? ({ signal }) => getPantry(childId, signal) : skipToken,
  });

export const useSavePantryMutation = () => {
  const client = useQueryClient();
  return useMutation({
    mutationFn: savePantry,
    onMutate: async ({ childId }) => {
      await client.cancelQueries({ queryKey: pantryKey(childId) });
    },
    onSuccess: (data, { childId, keys }) => {
      client.setQueryData(pantryKey(childId), data?.ingredient_keys ?? keys);
    },
    onSettled: (_, __, { childId }) =>
      client.invalidateQueries({ queryKey: pantryKey(childId) }),
  });
};

export const useMenuRecommendationsQuery = (
  childId: string,
  data: RecommendMenuRequestDTO,
  enabled: boolean,
) =>
  useQuery({
    queryKey: ["menu", "recommendations", childId, data],
    queryFn:
      enabled && childId
        ? ({ signal }) => recommendMenu(childId, data, signal)
        : skipToken,
  });

export const useRecipeQuery = (
  recipeId: string,
  childId: string,
  enabled: boolean,
) =>
  useQuery({
    queryKey: ["menu", "recipe", recipeId, childId],
    queryFn: ({ signal }) => getRecipe(recipeId, childId, signal),
    enabled,
    retry: false,
  });

export const useLogRecipeMutation = () => {
  const client = useQueryClient();
  return useMutation({
    mutationFn: logRecipe,
    onSuccess: async (_, { childId }) => {
      await Promise.all([
        client.invalidateQueries({ queryKey: ["nutrilog", childId] }),
        client.invalidateQueries({
          queryKey: ["menu", "recommendations", childId],
        }),
        client.invalidateQueries({
          queryKey: ["dashboard", "recommendations", childId],
        }),
      ]);
    },
  });
};
