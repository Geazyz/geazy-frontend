"use client";

import { skipToken, useQuery } from "@tanstack/react-query";
import {
  getDashboardGrowth,
  getDashboardNutrition,
  getDashboardRecommendations,
} from "./action";

export const useDashboardGrowthQuery = (childId: string) =>
  useQuery({
    queryKey: ["dashboard", "growth", childId],
    queryFn: childId
      ? ({ signal }) => getDashboardGrowth(childId, signal)
      : skipToken,
  });

export const useDashboardNutritionQuery = (childId: string, date: string) =>
  useQuery({
    queryKey: ["dashboard", "nutrition", childId, date],
    queryFn: childId
      ? ({ signal }) => getDashboardNutrition(childId, date, signal)
      : skipToken,
  });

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
