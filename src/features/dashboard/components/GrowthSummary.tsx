"use client";

import type { DashboardMeasurement } from "@/features/dashboard/types/type";
import {
  formatGrowthDate,
  formatGrowthNumber,
} from "@/features/growth/utils/growth.utils";
import { growthSummaryConfig } from "@/features/dashboard/constant/growth-summary-constant";
import GrowthSummaryCard from "@/features/dashboard/components/GrowthSummaryCard";

const GrowthSummary = ({
  measurements,
}: {
  measurements: DashboardMeasurement[];
}) => {
  const latestMeasurement = measurements.at(-1);

  const values = {
    weight: latestMeasurement
      ? `${formatGrowthNumber(latestMeasurement.weightKg)} kg`
      : "—",

    length: latestMeasurement
      ? `${formatGrowthNumber(latestMeasurement.lengthCm)} cm`
      : "—",

    date: latestMeasurement
      ? formatGrowthDate(latestMeasurement.measuredAt)
      : "Belum ada data",
  };

  return (
    <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {growthSummaryConfig.map((stat) => (
        <GrowthSummaryCard
          key={stat.key}
          label={stat.label}
          value={values[stat.key]}
          count={measurements.length}
          icon={stat.icon}
          color={stat.color}
        />
      ))}
    </section>
  );
};

export default GrowthSummary;
