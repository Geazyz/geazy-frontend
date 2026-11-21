"use client";

import {
  CalendarDays,
  Coffee,
  Moon,
  Sun,
  Trash2,
  Utensils,
  type LucideIcon,
} from "lucide-react";
import { toast } from "@/shared/components/ui/toast";
import {
  formatNutritionNumber,
  getEntriesNutrition,
  getFoodById,
  getItemsNutrition,
  mealLabels,
} from "@/features/nutrilog/utils/nutrilog.utils";
import type { MealType, NutrilogEntry } from "@/features/nutrilog/types/type";

interface NutrilogMealHistoryProps {
  entries: NutrilogEntry[];
  onDelete: (id: string) => void;
}

const mealIcons: Record<MealType, LucideIcon> = {
  breakfast: Coffee,
  lunch: Sun,
  dinner: Moon,
  snack: Utensils,
};

const NutrilogMealHistory = ({
  entries,
  onDelete,
}: NutrilogMealHistoryProps) => {
  const handleDelete = (id: string) => {
    const confirmed = window.confirm("Hapus catatan makanan ini?");

    if (!confirmed) return;

    onDelete(id);

    toast.add({
      title: "Catatan Dihapus",
      description: "Riwayat makanan berhasil dihapus.",
      type: "success",
    });
  };

  const total = getEntriesNutrition(entries);

  return (
    <section className="rounded-[24px] border border-[#E6ECE2] bg-white p-5 shadow-[0_3px_12px_rgba(30,70,45,0.03)] sm:p-6">
      <div className="mb-6 flex items-start justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <CalendarDays className="size-5 text-[#5D8153]" />

            <h2 className="text-lg font-bold text-[#285C46]">
              Riwayat Makanan
            </h2>
          </div>

          <p className="mt-1 text-xs text-[#829580]">
            Daftar makanan yang dicatat pada tanggal terpilih.
          </p>
        </div>

        <span className="rounded-full bg-[#EDF4E7] px-3 py-1.5 text-xs font-semibold text-[#5D8153]">
          {entries.length} catatan
        </span>
      </div>

      {entries.length === 0 ? (
        <div className="flex min-h-52 flex-col items-center justify-center gap-3 rounded-2xl bg-[#F8FAF5] p-6 text-center">
          <Utensils className="size-10 text-[#A8C5A1]" />

          <h3 className="text-sm font-semibold text-[#285C46]">
            Belum ada makanan yang dicatat
          </h3>

          <p className="max-w-xs text-xs leading-6 text-[#829580]">
            Tambahkan makanan yang telah dikonsumsi si kecil untuk mulai melihat
            riwayat nutrisinya.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {entries.map((entry) => {
            const Icon = mealIcons[entry.mealType];
            const nutrition = getItemsNutrition(entry.items);

            return (
              <article
                key={entry.id}
                className="rounded-[20px] border border-[#E6ECE2] bg-[#FBFCF9] p-4 sm:p-5"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-[#E0ECD6]">
                      <Icon
                        className="size-5 text-[#285C46]"
                        strokeWidth={1.7}
                      />
                    </div>

                    <div>
                      <h3 className="text-sm font-bold text-[#285C46]">
                        {mealLabels[entry.mealType]}
                      </h3>

                      <p className="mt-1 text-xs text-[#829580]">
                        {entry.items.length} bahan makanan
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleDelete(entry.id)}
                    aria-label={`Hapus catatan ${mealLabels[entry.mealType]}`}
                    className="flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-xl text-[#C57B6C] transition-colors hover:bg-[#FBEDEA]"
                  >
                    <Trash2 className="size-4" />
                  </button>
                </div>

                <div className="mt-4 space-y-2 border-t border-[#E6ECE2] pt-4">
                  {entry.items.map((item, index) => {
                    const food = getFoodById(item.foodId);

                    return (
                      <div
                        key={`${entry.id}-${index}`}
                        className="flex items-center justify-between gap-3 text-sm"
                      >
                        <span className="text-[#5D8153]">
                          {food?.name ?? "Bahan tidak ditemukan"}
                        </span>

                        <span className="shrink-0 font-medium text-[#285C46] tabular-nums">
                          {formatNutritionNumber(item.grams)} g
                        </span>
                      </div>
                    );
                  })}
                </div>

                <div className="mt-4 grid grid-cols-3 gap-2 rounded-xl bg-[#EDF5E8] p-3">
                  <div>
                    <p className="text-[11px] text-[#789174]">Energi</p>

                    <p className="mt-1 text-sm font-bold text-[#285C46]">
                      {formatNutritionNumber(nutrition.energyKcal)} kkal
                    </p>
                  </div>

                  <div>
                    <p className="text-[11px] text-[#789174]">Protein</p>

                    <p className="mt-1 text-sm font-bold text-[#285C46]">
                      {formatNutritionNumber(nutrition.proteinG)} g
                    </p>
                  </div>

                  <div>
                    <p className="text-[11px] text-[#789174]">Zat Besi</p>

                    <p className="mt-1 text-sm font-bold text-[#285C46]">
                      {formatNutritionNumber(nutrition.ironMg)} mg
                    </p>
                  </div>
                </div>

                {entry.notes && (
                  <p className="mt-4 text-xs leading-6 text-[#789174]">
                    {entry.notes}
                  </p>
                )}
              </article>
            );
          })}

          <div className="flex items-center justify-between gap-3 rounded-2xl bg-[#E0ECD6] p-4">
            <div>
              <p className="text-xs text-[#5D8153]">Total energi tercatat</p>

              <p className="mt-1 text-xl font-bold text-[#285C46]">
                {formatNutritionNumber(total.energyKcal)} kkal
              </p>
            </div>

            <span className="text-right text-xs font-medium text-[#5D8153]">
              {entries.length} catatan
            </span>
          </div>
        </div>
      )}
    </section>
  );
};

export default NutrilogMealHistory;
