"use client";

import Link from "next/link";
import { Utensils } from "lucide-react";
import { useNutrilogData } from "@/features/nutrilog/hooks/useNutrilogData";
import NutritionSummaryHeader from "@/features/dashboard/components/NutritionSummaryHeader";
import NutritionEntryCount from "@/features/dashboard/components/NutritionEntryCount";
import NutritionStats from "@/features/dashboard/components/NutritionStats";

const NutritionSummary = () => {
  const { dailyEntries, dailyTotals } = useNutrilogData();

  return (
    <section className="h-full rounded-2xl border border-[#E8EDE4] bg-white p-5 shadow-[0_3px_12px_rgba(30,70,45,0.03)] sm:p-6">
      <NutritionSummaryHeader />
      <NutritionEntryCount count={dailyEntries.length} />
      <NutritionStats totals={dailyTotals} />
      <Link
        href="/nutrilog"
        className="border-primary bg-accent text-primary mt-6 flex h-11 items-center justify-center gap-2 rounded-xl border text-sm font-semibold transition-colors hover:bg-[#EDCC94]"
      >
        <Utensils className="size-4" />
        Catat Makanan
      </Link>
    </section>
  );
};

export default NutritionSummary;
