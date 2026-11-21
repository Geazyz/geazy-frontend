"use client";

import { useMemo, useState } from "react";
import { useDashboardData } from "@/shared/store/dashboard.store";
import { useNutrilogStore } from "@/features/nutrilog/store/nutrilog.store";
import {
  getEntriesNutrition,
  getLocalDateString,
  getNutritionTrend,
  mealOrder,
} from "@/features/nutrilog/utils/nutrilog.utils";

export const useNutrilogData = () => {
  const { selectedChild, selectedChildId } = useDashboardData();

  const [selectedDate, setSelectedDate] = useState(() => getLocalDateString());

  const entries = useNutrilogStore((state) => state.entries);
  const addEntry = useNutrilogStore((state) => state.addEntry);
  const removeEntry = useNutrilogStore((state) => state.removeEntry);

  const childEntries = useMemo(
    () => entries.filter((entry) => entry.childId === selectedChildId),
    [entries, selectedChildId],
  );

  const dailyEntries = useMemo(
    () =>
      childEntries
        .filter((entry) => entry.date === selectedDate)
        .sort(
          (a, b) =>
            mealOrder[a.mealType] - mealOrder[b.mealType] ||
            a.createdAt.localeCompare(b.createdAt),
        ),
    [childEntries, selectedDate],
  );

  const dailyTotals = useMemo(
    () => getEntriesNutrition(dailyEntries),
    [dailyEntries],
  );

  const trend = useMemo(
    () => getNutritionTrend(childEntries, selectedDate, 7),
    [childEntries, selectedDate],
  );

  return {
    selectedChild,
    selectedChildId,
    selectedDate,
    setSelectedDate,
    childEntries,
    dailyEntries,
    dailyTotals,
    trend,
    addEntry,
    removeEntry,
  };
};
