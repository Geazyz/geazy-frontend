"use client";

import { useGrowthData } from "@/features/growth/hooks/useGrowthData";
import {
  formatGrowthDate,
  formatGrowthNumber,
} from "@/features/growth/utils/growth.utils";
import { growthSummaryConfig } from "@/features/dashboard/constant/growth-summary-constant";
import GrowthSummaryCard from "@/features/dashboard/components/GrowthSummaryCard";

const GrowthSummary = () => {
  const { latestMeasurement, measurements } = useGrowthData();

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
