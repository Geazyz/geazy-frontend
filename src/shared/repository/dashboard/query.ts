"use client";

import { skipToken, useQuery } from "@tanstack/react-query";
import {
  getDashboardChildren,
  getDashboardGrowth,
  getDashboardNutrition,
  getDashboardRecommendations,
} from "./action";

export const useDashboardChildrenQuery = (enabled: boolean) =>
  useQuery({
    queryKey: ["dashboard", "children"],
    queryFn: ({ signal }) => getDashboardChildren(signal),
    enabled,
  });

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
