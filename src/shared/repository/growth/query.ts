"use client";

import {
  skipToken,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import {
  deleteGrowthRecord,
  getGrowthRecords,
  saveGrowthRecord,
} from "./action";

export const growthRecordsKey = (childId: string) =>
  ["growth", childId] as const;

export const useGrowthRecordsQuery = (childId: string) =>
  useQuery({
    queryKey: growthRecordsKey(childId),
    queryFn: childId
      ? ({ signal }) => getGrowthRecords(childId, signal)
      : skipToken,
  });

function useRefreshGrowthRecords() {
  const client = useQueryClient();
  return async (childId: string) => {
    await Promise.all([
      client.invalidateQueries({ queryKey: growthRecordsKey(childId) }),
      client.invalidateQueries({
        queryKey: ["dashboard", "recommendations", childId],
      }),
    ]);
  };
}

export const useSaveGrowthRecordMutation = () => {
  const refresh = useRefreshGrowthRecords();
  return useMutation({
    mutationFn: saveGrowthRecord,
    onSuccess: (_, { childId }) => refresh(childId),
  });
};

export const useDeleteGrowthRecordMutation = () => {
  const refresh = useRefreshGrowthRecords();
  return useMutation({
    mutationFn: ({ recordId }: { childId: string; recordId: string }) =>
      deleteGrowthRecord(recordId),
    onSuccess: (_, { childId }) => refresh(childId),
  });
};
