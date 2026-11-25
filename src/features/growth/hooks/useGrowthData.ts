"use client";

import { useMemo } from "react";
import { useDashboardChild } from "@/features/dashboard/container/DashboardChildProvider";
import { useGrowthRecordsQuery } from "@/shared/repository/growth/query";
import type { GrowthMeasurement } from "@/features/growth/types/type";

export const useGrowthData = () => {
  const selection = useDashboardChild();
  const selectedChild = selection?.selectedChild;
  const records = useGrowthRecordsQuery(selectedChild?.id ?? "");
  const measurements = useMemo<GrowthMeasurement[]>(
    () =>
      (records.data ?? [])
        .map((record) => ({
          id: record.id,
          measuredAt: record.measured_at.slice(0, 10),
          weightKg: record.weight_kg,
          lengthCm: record.height_cm,
          summary: record.summary_sentence,
        }))
        .sort((first, second) =>
          second.measuredAt.localeCompare(first.measuredAt),
        ),
    [records.data],
  );

  return {
    profiles: selection?.children,
    selectedChild,
    records,
    measurements,
    latestMeasurement: measurements[0] ?? null,
    previousMeasurement: measurements[1] ?? null,
  };
};
