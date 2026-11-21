"use client";

import Link from "next/link";
import { ArrowUpRight, CalendarDays, Ruler, Weight } from "lucide-react";
import { useGrowthData } from "@/features/growth/hooks/useGrowthData";
import {
  formatGrowthDate,
  formatGrowthNumber,
} from "@/features/growth/utils/growth.utils";

const GrowthSummary = () => {
  const { latestMeasurement, measurements } = useGrowthData();

  const stats = [
    {
      label: "Berat badan terakhir",
      value: latestMeasurement
        ? `${formatGrowthNumber(latestMeasurement.weightKg)} kg`
        : "—",
      icon: Weight,
      color: "bg-[#E8F0E2]",
    },
    {
      label: "Panjang badan terakhir",
      value: latestMeasurement
        ? `${formatGrowthNumber(latestMeasurement.lengthCm)} cm`
        : "—",
      icon: Ruler,
      color: "bg-[#FFF0D7]",
    },
    {
      label: "Pengukuran terakhir",
      value: latestMeasurement
        ? formatGrowthDate(latestMeasurement.measuredAt)
        : "Belum ada data",
      icon: CalendarDays,
      color: "bg-[#E9EDF7]",
    },
  ];

  return (
    <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {stats.map((stat) => {
        const Icon = stat.icon;

        return (
          <article
            key={stat.label}
            className="rounded-[22px] border border-[#E8EDE4] bg-white p-5 shadow-[0_3px_12px_rgba(30,70,45,0.03)]"
          >
            <div className="mb-4 flex items-center justify-between">
              <div
                className={`flex size-11 items-center justify-center rounded-2xl ${stat.color}`}
              >
                <Icon className="size-5 text-[#4C7954]" strokeWidth={1.8} />
              </div>

              <Link
                href="/growth"
                aria-label={`Lihat detail ${stat.label}`}
                className="hover:text-primary text-[#8DA486]"
              >
                <ArrowUpRight className="size-4" />
              </Link>
            </div>

            <p className="text-xs font-medium text-[#779075]">{stat.label}</p>

            <h3 className="text-primary mt-2 text-xl font-bold tracking-tight wrap-break-word">
              {stat.value}
            </h3>

            <p className="mt-2 text-xs text-[#8A9B88]">
              {measurements.length} pengukuran tercatat
            </p>
          </article>
        );
      })}
    </section>
  );
};

export default GrowthSummary;
