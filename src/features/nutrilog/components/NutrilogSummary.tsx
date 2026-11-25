"use client";

import { Beef, Flame, NotebookPen, Droplets } from "lucide-react";
import type { DailySummaryDTO } from "@/shared/repository/nutrilog/dto";
import { totalLoggedNutrients } from "@/features/nutrilog/utils/api-nutrilog";
import { formatNutritionNumber } from "@/features/nutrilog/utils/nutrilog.utils";

interface NutrilogSummaryProps {
  summary: DailySummaryDTO;
}

const NutrilogSummary = ({ summary }: NutrilogSummaryProps) => {
  const totals = totalLoggedNutrients(summary.logs ?? []);
  const stats = [
    {
      label: "Energi Tercatat",
      value: formatNutritionNumber(totals.energyKcal),
      unit: "kkal",
      icon: Flame,
      background: "bg-[#E0ECD6]",
    },
    {
      label: "Protein",
      value: formatNutritionNumber(totals.proteinG),
      unit: "gram",
      icon: Beef,
      background: "bg-[#FFF0D7]",
    },
    {
      label: "Zat Besi",
      value: formatNutritionNumber(totals.ironMg),
      unit: "mg",
      icon: Droplets,
      background: "bg-[#E7EDF7]",
    },
    {
      label: "Catatan Makanan",
      value: String(summary.logs_count),
      unit: "catatan",
      icon: NotebookPen,
      background: "bg-[#F6E9ED]",
    },
  ];

  return (
    <section aria-label="Ringkasan nutrisi" className="space-y-4">
      <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <article
              key={stat.label}
              className="rounded-[22px] border border-[#E6ECE2] bg-white p-4 shadow-[0_3px_12px_rgba(30,70,45,0.03)] sm:p-5"
            >
              <div
                className={`mb-4 flex size-11 items-center justify-center rounded-2xl ${stat.background}`}
              >
                <Icon className="size-5 text-[#4C7954]" strokeWidth={1.8} />
              </div>

              <p className="text-xs font-medium text-[#789174]">{stat.label}</p>

              <h3 className="mt-2 text-2xl font-bold tracking-tight text-[#285C46]">
                {stat.value}
              </h3>

              <p className="mt-1 text-xs text-[#8A9B88]">{stat.unit}</p>
            </article>
          );
        })}
      </div>
      {Boolean(summary.progress?.length) && (
        <div className="space-y-4 rounded-[22px] border border-[#E6ECE2] bg-white p-5">
          <h3 className="text-primary text-sm font-bold">
            {summary.target_label || "Target AKG Harian"}
          </h3>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {summary.progress?.map((item) => (
              <div key={item.key} className="space-y-1">
                <p className="text-primary text-sm font-semibold">
                  {item.label}
                </p>
                <p className="text-sm text-[#5D8153]">
                  {formatNutritionNumber(item.consumed)} /{" "}
                  {formatNutritionNumber(item.target)} {item.unit}
                </p>
                {item.is_low && (
                  <p className="text-xs text-[#87632E]">Di bawah target</p>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
      {summary.disclaimer && (
        <p className="text-xs text-[#789174]">{summary.disclaimer}</p>
      )}

      <div className="flex flex-wrap gap-2">
        <span className="rounded-full bg-[#E6EFE0] px-3 py-2 text-xs font-medium text-[#416C4C]">
          Lemak: {formatNutritionNumber(totals.fatG)} g
        </span>

        <span className="rounded-full bg-[#FFF0D7] px-3 py-2 text-xs font-medium text-[#8B6D3E]">
          Karbohidrat: {formatNutritionNumber(totals.carbohydrateG)} g
        </span>
      </div>
    </section>
  );
};

export default NutrilogSummary;
