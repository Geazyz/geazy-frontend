"use client";

import {
  skipToken,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import {
  deleteFoodLog,
  getDailySummary,
  getFoodHistory,
  parseFood,
  saveFoodLog,
  searchFoods,
} from "./action";

const logKey = (childId: string) => ["nutrilog", childId] as const;

export const useDailySummaryQuery = (childId: string, date: string) =>
  useQuery({
    queryKey: [...logKey(childId), "summary", date],
    queryFn:
      childId && date
        ? ({ signal }) => getDailySummary(childId, date, signal)
        : skipToken,
  });

export const useFoodHistoryQuery = (childId: string) =>
  useQuery({
    queryKey: [...logKey(childId), "history"],
    queryFn: childId
      ? ({ signal }) => getFoodHistory(childId, signal)
      : skipToken,
  });

export const useFoodSearchQuery = (keyword: string) =>
  useQuery({
    queryKey: ["nutrilog-foods", keyword],
    queryFn: keyword ? ({ signal }) => searchFoods(keyword, signal) : skipToken,
  });

export const useParseFoodMutation = () =>
  useMutation({ mutationKey: ["nutrilog", "parse"], mutationFn: parseFood });

function useRefreshFoodLogs() {
  const client = useQueryClient();
  return async (childId: string) => {
    await Promise.all([
      client.invalidateQueries({ queryKey: logKey(childId) }),
      client.invalidateQueries({
        queryKey: ["dashboard", "recommendations", childId],
      }),
    ]);
  };
}

export const useSaveFoodLogMutation = () => {
  const refresh = useRefreshFoodLogs();
  return useMutation({
    mutationKey: ["nutrilog", "save"],
    mutationFn: saveFoodLog,
    onSuccess: (_, { childId }) => refresh(childId),
  });
};

export const useDeleteFoodLogMutation = () => {
  const refresh = useRefreshFoodLogs();
  return useMutation({
    mutationKey: ["nutrilog", "delete"],
    mutationFn: ({ logId }: { childId: string; logId: string }) =>
      deleteFoodLog(logId),
    onSuccess: (_, { childId }) => refresh(childId),
  });
};
