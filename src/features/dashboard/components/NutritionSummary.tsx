"use client";

import Link from "next/link";
import { Utensils } from "lucide-react";
import { useNutrilogData } from "@/features/nutrilog/hooks/useNutrilogData";
import NutritionSummaryHeader from "@/features/dashboard/components/NutritionSummaryHeader";
import NutritionEntryCount from "@/features/dashboard/components/NutritionEntryCount";
import NutritionStats from "@/features/dashboard/components/NutritionStats";

const NutritionSummary = () => {
  const { dailyEntries, dailyTotals, selectedDate } =
    useNutrilogData();

  return (
    <section className="rounded-[24px] border border-[#E8EDE4] bg-white p-5 shadow-[0_3px_12px_rgba(30,70,45,0.03)] sm:p-6">
      <NutritionSummaryHeader />
      <NutritionEntryCount count={dailyEntries.length} />
      <NutritionStats totals={dailyTotals} />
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