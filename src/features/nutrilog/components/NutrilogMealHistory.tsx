"use client";

import { CalendarDays, Pencil, Trash2, Utensils } from "lucide-react";
import { Button } from "@/shared/components/ui/button";
import { toast } from "@/shared/components/ui/toast";
import { useDeleteFoodLogMutation } from "@/shared/repository/nutrilog/query";
import { mealTimes, type FoodLogDTO } from "@/shared/repository/nutrilog/dto";
import { mealTimeLabels } from "@/features/nutrilog/utils/api-nutrilog";
import { formatNutritionNumber } from "@/features/nutrilog/utils/nutrilog.utils";

interface NutrilogMealHistoryProps {
  childId: string;
  entries: FoodLogDTO[];
  formOpen: boolean;
  onEdit: (entry: FoodLogDTO) => void;
}

export default function NutrilogMealHistory({
  childId,
  entries,
  formOpen,
  onEdit,
}: NutrilogMealHistoryProps) {
  const remove = useDeleteFoodLogMutation();
  const disabled = formOpen || remove.isPending;
  const sorted = [...entries].sort(
    (a, b) => mealTimes.indexOf(a.meal_time) - mealTimes.indexOf(b.meal_time),
  );

  return (
    <section className="space-y-4 rounded-[24px] border border-[#E6ECE2] bg-white p-5 sm:p-6">
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-primary flex items-center gap-2 text-lg font-bold">
          <CalendarDays aria-hidden="true" className="size-5 text-[#5D8153]" />
          Riwayat Makanan
        </h2>
        <span className="rounded-full bg-[#EDF4E7] px-3 py-1.5 text-xs font-semibold text-[#5D8153]">
          {entries.length} catatan
        </span>
      </div>
      {remove.isError && (
        <p role="alert" className="text-destructive text-sm">
          Gagal menghapus catatan. Silakan coba lagi.
        </p>
      )}
      {sorted.length === 0 && (
        <div className="flex min-h-44 flex-col items-center justify-center gap-3 rounded-xl bg-[#F8FAF5] p-6 text-sm text-[#789174]">
          <Utensils aria-hidden="true" className="size-8" />
          Belum ada makanan yang dicatat pada tanggal ini.
        </div>
      )}
      {sorted.map((entry) => {
        const meal = mealTimeLabels[entry.meal_time] ?? entry.meal_time;
        const nutrients = entry.total_nutrients;
        return (
          <article
            key={entry.id}
            className="space-y-3 rounded-[20px] border border-[#E6ECE2] bg-[#FBFCF9] p-4 sm:p-5"
          >
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-primary font-semibold">{meal}</h3>
              <div className="flex gap-1">
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  disabled={disabled}
                  aria-label={`Edit catatan ${meal}`}
                  onClick={() => onEdit(entry)}
                >
                  <Pencil aria-hidden="true" className="size-4" />
                </Button>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  disabled={disabled}
                  aria-label={`Hapus catatan ${meal}`}
                  onClick={() => {
                    if (!window.confirm("Hapus catatan makanan ini?")) return;
                    remove.mutate(
                      { childId, logId: entry.id },
                      {
                        onSuccess: () =>
                          toast.add({
                            title: "Catatan makanan berhasil dihapus",
                            type: "success",
                          }),
                      },
                    );
                  }}
                >
                  <Trash2
                    aria-hidden="true"
                    className="size-4 text-[#C57B6C]"
                  />
                </Button>
              </div>
            </div>
            <ul className="space-y-2 border-t border-[#E6ECE2] pt-3">
              {(entry.items ?? []).map((item, index) => (
                <li
                  key={`${item.tkpi_food_id}-${index}`}
                  className="flex items-center justify-between gap-3 text-sm text-[#5D8153]"
                >
                  <span>
                    {item.tkpi_food_name ||
                      item.input_name ||
                      item.tkpi_food_id}
                  </span>
                  <span className="shrink-0 tabular-nums">
                    {formatNutritionNumber(item.grams)} g
                  </span>
                </li>
              ))}
            </ul>
            {nutrients && (
              <dl className="text-primary grid grid-cols-3 gap-2 rounded-xl bg-[#EDF5E8] p-3 text-xs sm:text-sm">
                <div>
                  <dt>Energi</dt>
                  <dd className="font-semibold">
                    {formatNutritionNumber(nutrients.energy_kcal ?? 0)} kkal
                  </dd>
                </div>
                <div>
                  <dt>Protein</dt>
                  <dd className="font-semibold">
                    {formatNutritionNumber(nutrients.protein_g ?? 0)} g
                  </dd>
                </div>
                <div>
                  <dt>Zat besi</dt>
                  <dd className="font-semibold">
                    {formatNutritionNumber(nutrients.iron_mg ?? 0)} mg
                  </dd>
                </div>
              </dl>
            )}
            {entry.raw_text && (
              <p className="text-xs text-[#789174]">{entry.raw_text}</p>
            )}
          </article>
        );
      })}
    </section>
  );
}
