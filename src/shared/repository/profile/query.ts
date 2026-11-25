"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  deleteChildProfile,
  getChildProfiles,
  saveChildProfile,
} from "./action";

const childProfilesKey = ["profile", "children"] as const;

export const useChildProfilesQuery = (enabled: boolean) =>
  useQuery({
    queryKey: childProfilesKey,
    queryFn: ({ signal }) => getChildProfiles(signal),
    enabled,
  });

function useRefreshChildProfiles() {
  const client = useQueryClient();
  return async () => {
    await Promise.all([
      client.invalidateQueries({ queryKey: childProfilesKey }),
      client.invalidateQueries({ queryKey: ["dashboard"] }),
      client.invalidateQueries({ queryKey: ["growth"] }),
      client.invalidateQueries({ queryKey: ["nutrilog"] }),
    ]);
  };
}

export const useSaveChildProfileMutation = () =>
  useMutation({
    mutationFn: saveChildProfile,
    onSuccess: useRefreshChildProfiles(),
  });

export const useDeleteChildProfileMutation = () =>
  useMutation({
    mutationFn: deleteChildProfile,
    onSuccess: useRefreshChildProfiles(),
  });
