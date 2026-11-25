"use client";

import { skipToken, useQuery } from "@tanstack/react-query";
import { getDashboardRecommendations } from "./action";

export const useDashboardRecommendationsQuery = (
  childId: string,
  date: string,
) =>
  useQuery({
    queryKey: ["dashboard", "recommendations", childId, date],
    queryFn: childId
      ? ({ signal }) => getDashboardRecommendations(childId, date, signal)
      : skipToken,
  });
