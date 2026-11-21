"use client";

import Link from "next/link";

import { ArrowUpRight, Beef, Droplets, Flame, Utensils } from "lucide-react";

import { useNutrilogData } from "@/features/nutrilog/hooks/useNutrilogData";

import { formatNutritionNumber } from "@/features/nutrilog/utils/nutrilog.utils";

const NutritionSummary = () => {
  const { dailyEntries, dailyTotals, selectedDate } = useNutrilogData();

  const stats = [
    {
      label: "Energi",
      value: dailyTotals.energyKcal,
      unit: "kkal",
      icon: Flame,
    },
    {
      label: "Protein",
      value: dailyTotals.proteinG,
      unit: "g",
      icon: Beef,
    },
    {
      label: "Zat Besi",
      value: dailyTotals.ironMg,
      unit: "mg",
      icon: Droplets,
    },
  ];

  return (
    <section className="rounded-[24px] border border-[#E8EDE4] bg-white p-5 shadow-[0_3px_12px_rgba(30,70,45,0.03)] sm:p-6">
      <div className="mb-6 flex items-start justify-between gap-2">
        <div>
          <div className="flex items-center gap-2">
            <Utensils className="size-5 text-[#5D8153]" />

            <h3 className="text-base font-bold text-[#285C46] sm:text-lg">
              Asupan Hari Ini
            </h3>
          </div>

          <p className="mt-1 text-xs text-[#7E9279]">
            Berdasarkan makanan yang tercatat
          </p>
        </div>

        <Link
          href="/nutrilog"
          className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-[#4C7954] hover:underline"
        >
          Detail
          <ArrowUpRight className="size-4" />
        </Link>
      </div>

      <div className="mb-5 flex items-center justify-between rounded-xl bg-[#EAF3E5] p-4">
        <div>
          <p className="text-xs text-[#789174]">Total catatan makanan</p>

          <p className="mt-1 text-xl font-bold text-[#285C46]">
            {dailyEntries.length}
          </p>
        </div>

        <div className="flex size-11 items-center justify-center rounded-xl bg-white">
          <Utensils className="size-5 text-[#5D8153]" />
        </div>
      </div>

      <div className="space-y-4">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.label}
              className="flex items-center justify-between gap-3"
            >
              <div className="flex items-center gap-3">
                <div className="flex size-9 items-center justify-center rounded-xl bg-[#F0F5EC]">
                  <Icon className="size-4 text-[#5D8153]" />
                </div>

                <span className="text-sm font-medium text-[#5D8153]">
                  {stat.label}
                </span>
              </div>

              <span className="text-sm font-bold text-[#285C46] tabular-nums">
                {formatNutritionNumber(stat.value)}{" "}
                <span className="font-normal text-[#829580]">{stat.unit}</span>
              </span>
            </div>
          );
        })}
      </div>

      <Link
        href="/nutrilog"
        className="mt-6 flex h-11 items-center justify-center gap-2 rounded-xl border border-[#285C46] bg-[#F5D8A6] text-sm font-semibold text-[#285C46] transition-colors hover:bg-[#EDCC94]"
      >
        <Utensils className="size-4" />
        Catat Makanan
      </Link>

      <p className="mt-4 text-xs leading-5 text-[#899A85]">
        {selectedDate
          ? "Total hanya mencakup makanan yang sudah dicatat. Nilai nutrisi masih menggunakan data contoh."
          : "Memuat catatan makanan hari ini..."}
      </p>
    </section>
  );
};

export default NutritionSummary;
