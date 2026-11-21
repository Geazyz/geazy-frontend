"use client";

import { useMemo } from "react";
import { useDashboardData } from "@/shared/store/dashboard.store";
import { useGrowthStore } from "@/features/growth/store/growth.store";

export const useGrowthData = () => {
  const { selectedChild, selectedChildId } = useDashboardData();
  const measurements = useGrowthStore((state) => state.measurements);
  const addMeasurement = useGrowthStore((state) => state.addMeasurement);
  const removeMeasurement = useGrowthStore((state) => state.removeMeasurement);

  const childMeasurements = useMemo(
    () =>
      measurements
        .filter((measurement) => measurement.childId === selectedChildId)
        .sort((a, b) => b.measuredAt.localeCompare(a.measuredAt)),
    [measurements, selectedChildId],
  );

  const latestMeasurement = childMeasurements[0] ?? null;

  const previousMeasurement = childMeasurements[1] ?? null;

  return {
    selectedChild,
    selectedChildId,
    measurements: childMeasurements,
    latestMeasurement,
    previousMeasurement,
    addMeasurement,
    removeMeasurement,
  };
};
