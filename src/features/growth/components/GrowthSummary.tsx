"use client";

import { CalendarDays, Ruler, Weight } from "lucide-react";
import { useGrowthData } from "@/features/growth/hooks/useGrowthData";
import {
  formatGrowthDate,
  formatGrowthNumber,
} from "@/features/growth/utils/growth.utils";

const GrowthSummary = () => {
  const { measurements, latestMeasurement, previousMeasurement } =
    useGrowthData();

  const weightDifference =
    latestMeasurement && previousMeasurement
      ? latestMeasurement.weightKg - previousMeasurement.weightKg
      : null;

  const lengthDifference =
    latestMeasurement && previousMeasurement
      ? latestMeasurement.lengthCm - previousMeasurement.lengthCm
      : null;

  const formatDifference = (value: number | null, unit: string) => {
    if (value === null) return "Belum ada pembanding";

    const sign = value > 0 ? "+" : "";

    return `${sign}${formatGrowthNumber(value)} ${unit} dari pengukuran sebelumnya`;
  };

  const stats = [
    {
      label: "Berat Badan Terakhir",
      value: latestMeasurement
        ? `${formatGrowthNumber(latestMeasurement.weightKg)} kg`
        : "—",
      description: formatDifference(weightDifference, "kg"),
      icon: Weight,
      color: "bg-[#E0ECD6]",
    },
    {
      label: "Panjang Badan Terakhir",
      value: latestMeasurement
        ? `${formatGrowthNumber(latestMeasurement.lengthCm)} cm`
        : "—",
      description: formatDifference(lengthDifference, "cm"),
      icon: Ruler,
      color: "bg-[#FFF0D8]",
    },
    {
      label: "Total Pengukuran",
      value: String(measurements.length),
      description: latestMeasurement
        ? `Terakhir: ${formatGrowthDate(latestMeasurement.measuredAt)}`
        : "Belum ada pengukuran",
      icon: CalendarDays,
      color: "bg-[#E7EDF7]",
    },
  ];

  return (
    <section
      aria-label="Ringkasan pertumbuhan"
      className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3"
    >
      {stats.map((stat) => {
        const Icon = stat.icon;

        return (
          <article
            key={stat.label}
            className="rounded-[22px] border border-[#E6ECE2] bg-white p-5 shadow-[0_3px_12px_rgba(30,70,45,0.03)]"
          >
            <div
              className={`mb-4 flex size-11 items-center justify-center rounded-2xl ${stat.color}`}
            >
              <Icon className="size-5 text-[#4C7954]" strokeWidth={1.8} />
            </div>

            <p className="text-xs font-medium text-[#789174]">{stat.label}</p>

            <h3 className="text-primary mt-2 text-2xl font-bold tracking-tight">
              {stat.value}
            </h3>

            <p className="mt-2 text-xs leading-5 text-[#8A9B88]">
              {stat.description}
            </p>
          </article>
        );
      })}
    </section>
  );
};

export default GrowthSummary;
