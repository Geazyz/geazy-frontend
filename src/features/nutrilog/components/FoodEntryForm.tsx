"use client";

import { CalendarDays, Check, Plus, Trash2, Utensils, X } from "lucide-react";
import {
  useFieldArray,
  useForm,
  useWatch,
  type SubmitHandler,
} from "react-hook-form";

import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/shared/components/ui/button";
import { Input } from "@/shared/components/ui/input";
import { toast } from "@/shared/components/ui/toast";
import { foodCatalog } from "@/features/nutrilog/data/data";
import { useNutrilogStore } from "@/features/nutrilog/store/nutrilog.store";
import {
  nutrilogEntrySchema,
  type NutrilogEntryFormData,
} from "@/features/nutrilog/schemas/nutrilog.schema";
import {
  formatNutritionNumber,
  getItemsNutrition,
  getLocalDateString,
  mealLabels,
} from "@/features/nutrilog/utils/nutrilog.utils";

interface FoodEntryFormProps {
  childId: string;
  childName: string;
  defaultDate: string;
  onSaved: (date: string) => void;
  onCancel: () => void;
}

const foodCategories = [...new Set(foodCatalog.map((food) => food.category))];

const FoodEntryForm = ({
  childId,
  childName,
  defaultDate,
  onSaved,
  onCancel,
}: FoodEntryFormProps) => {
  const addEntry = useNutrilogStore((state) => state.addEntry);

  const {
    control,
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<NutrilogEntryFormData>({
    resolver: zodResolver(nutrilogEntrySchema),
    mode: "onTouched",
    defaultValues: {
      date: defaultDate,
      mealType: "breakfast",
      items: [
        {
          foodId: "",
          grams: 0,
        },
      ],
      notes: "",
    },
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: "items",
  });

  const watchedItems = useWatch({
    control,
    name: "items",
  });

  const previewItems = (watchedItems ?? []).map((item) => ({
    foodId: item?.foodId ?? "",
    grams: Number(item?.grams) || 0,
  }));

  const preview = getItemsNutrition(previewItems);

  const onSubmit: SubmitHandler<NutrilogEntryFormData> = (data) => {
    addEntry({
      childId,
      date: data.date,
      mealType: data.mealType,
      items: data.items,
      notes: data.notes,
    });

    toast.add({
      title: "Makanan Berhasil Dicatat",
      description: `Catatan makan ${childName} berhasil disimpan.`,
      type: "success",
    });

    onSaved(data.date);
  };

  return (
    <section className="rounded-[24px] border border-[#DCE8D4] bg-white p-5 shadow-[0_4px_24px_rgba(40,92,70,0.05)] sm:p-6">
      <div className="mb-6 flex items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <Utensils className="size-5 text-[#5D8153]" />

            <h2 className="text-lg font-bold text-[#285C46]">Catat Makanan</h2>
          </div>

          <p className="mt-2 text-sm text-[#789174]">
            Masukkan bahan dan porsi makanan yang benar-benar dikonsumsi{" "}
            {childName}.
          </p>
        </div>

        <button
          type="button"
          onClick={onCancel}
          aria-label="Tutup form"
          className="flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-xl text-[#789174] transition-colors hover:bg-[#F0F5EB] hover:text-[#285C46]"
        >
          <X className="size-5" />
        </button>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6" noValidate>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div className="space-y-2">
            <label
              htmlFor="mealDate"
              className="flex items-center gap-2 text-sm font-semibold text-[#285C46]"
            >
              <CalendarDays className="size-4" />
              Tanggal Makan
            </label>

            <Input
              id="mealDate"
              type="date"
              max={getLocalDateString()}
              aria-invalid={!!errors.date}
              className="h-12 rounded-xl border-[#DDE8D7] bg-white"
              {...register("date")}
            />

            {errors.date && (
              <p role="alert" className="text-destructive text-xs">
                {errors.date.message}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <label
              htmlFor="mealType"
              className="text-sm font-semibold text-[#285C46]"
            >
              Waktu Makan
            </label>

            <select
              id="mealType"
              aria-invalid={!!errors.mealType}
              className="h-12 w-full rounded-xl border border-[#DDE8D7] bg-white px-4 text-sm text-[#285C46] outline-none focus:border-[#5D8153]"
              {...register("mealType")}
            >
              {Object.entries(mealLabels).map(([value, label]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>

            {errors.mealType && (
              <p role="alert" className="text-destructive text-xs">
                {errors.mealType.message}
              </p>
            )}
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h3 className="text-sm font-bold text-[#285C46]">
                Bahan Makanan
              </h3>

              <p className="mt-1 text-xs text-[#829580]">
                Gunakan berat makanan yang sudah matang dan bagian yang dapat
                dimakan.
              </p>
            </div>

            <span className="rounded-full bg-[#EDF4E7] px-3 py-1 text-xs font-semibold text-[#5D8153]">
              {fields.length} bahan
            </span>
          </div>

          {fields.map((field, index) => (
            <div
              key={field.id}
              className="rounded-2xl border border-[#E6ECE2] bg-[#FBFCF9] p-4"
            >
              <div className="mb-3 flex items-center justify-between">
                <p className="text-sm font-semibold text-[#285C46]">
                  Bahan {index + 1}
                </p>

                <button
                  type="button"
                  onClick={() => remove(index)}
                  disabled={fields.length === 1}
                  aria-label={`Hapus bahan ${index + 1}`}
                  className="flex size-8 cursor-pointer items-center justify-center rounded-lg text-[#C57B6C] transition-colors hover:bg-[#FBEDEA] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <Trash2 className="size-4" />
                </button>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-[1fr_140px]">
                <div className="space-y-2">
                  <label
                    htmlFor={`food-${index}`}
                    className="text-xs font-semibold text-[#5D8153]"
                  >
                    Jenis Makanan
                  </label>

                  <select
                    id={`food-${index}`}
                    aria-invalid={!!errors.items?.[index]?.foodId}
                    className="h-11 w-full rounded-xl border border-[#DDE8D7] bg-white px-3 text-sm text-[#285C46] outline-none focus:border-[#5D8153]"
                    {...register(`items.${index}.foodId`)}
                  >
                    <option value="">Pilih bahan makanan</option>

                    {foodCategories.map((category) => (
                      <optgroup key={category} label={category}>
                        {foodCatalog
                          .filter((food) => food.category === category)
                          .map((food) => (
                            <option key={food.id} value={food.id}>
                              {food.name}
                            </option>
                          ))}
                      </optgroup>
                    ))}
                  </select>

                  {errors.items?.[index]?.foodId && (
                    <p role="alert" className="text-destructive text-xs">
                      {errors.items[index]?.foodId?.message}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor={`grams-${index}`}
                    className="text-xs font-semibold text-[#5D8153]"
                  >
                    Porsi Dimakan
                  </label>

                  <div className="relative">
                    <Input
                      id={`grams-${index}`}
                      type="number"
                      min="1"
                      max="1000"
                      step="0.1"
                      inputMode="decimal"
                      placeholder="50"
                      aria-invalid={!!errors.items?.[index]?.grams}
                      className="h-11 rounded-xl border-[#DDE8D7] bg-white pr-10"
                      {...register(`items.${index}.grams`, {
                        valueAsNumber: true,
                      })}
                    />

                    <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-xs text-[#829580]">
                      g
                    </span>
                  </div>

                  {errors.items?.[index]?.grams && (
                    <p role="alert" className="text-destructive text-xs">
                      {errors.items[index]?.grams?.message}
                    </p>
                  )}
                </div>
              </div>
            </div>
          ))}

          <Button
            type="button"
            variant="outline"
            onClick={() =>
              append({
                foodId: "",
                grams: 0,
              })
            }
            disabled={fields.length >= 12}
            className="h-11 w-full cursor-pointer gap-2 rounded-xl border-dashed border-[#B8CEAE] bg-[#F6F9F3] font-semibold text-[#285C46] hover:bg-[#EAF3E5]"
          >
            <Plus className="size-4" />
            Tambah Bahan Makanan
          </Button>
        </div>

        <div className="rounded-2xl border border-[#DCE8D4] bg-[#EDF5E8] p-4 sm:p-5">
          <h3 className="text-sm font-bold text-[#285C46]">
            Estimasi Nutrisi Menu
          </h3>

          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-5">
            {[
              {
                label: "Energi",
                value: preview.energyKcal,
                unit: "kkal",
              },
              {
                label: "Protein",
                value: preview.proteinG,
                unit: "g",
              },
              {
                label: "Lemak",
                value: preview.fatG,
                unit: "g",
              },
              {
                label: "Karbohidrat",
                value: preview.carbohydrateG,
                unit: "g",
              },
              {
                label: "Zat Besi",
                value: preview.ironMg,
                unit: "mg",
              },
            ].map((item) => (
              <div key={item.label}>
                <p className="text-[11px] text-[#789174]">{item.label}</p>

                <p className="mt-1 text-base font-bold text-[#285C46]">
                  {formatNutritionNumber(item.value)}
                  <span className="ml-1 text-xs font-normal">{item.unit}</span>
                </p>
              </div>
            ))}
          </div>

          <p className="mt-4 text-xs leading-5 text-[#789174]">
            Hasil menggunakan katalog dummy per 100 gram dan belum merupakan
            analisis nutrisi resmi.
          </p>
        </div>

        <div className="space-y-2">
          <label
            htmlFor="mealNotes"
            className="text-sm font-semibold text-[#285C46]"
          >
            Catatan Tambahan
            <span className="ml-2 font-normal text-[#8B9B86]">Opsional</span>
          </label>

          <textarea
            id="mealNotes"
            rows={3}
            placeholder="Contoh: Makanan dihabiskan, tekstur lembut, tidak ada reaksi yang terlihat."
            aria-invalid={!!errors.notes}
            className="w-full resize-none rounded-xl border border-[#DDE8D7] bg-white px-4 py-3 text-sm text-[#285C46] outline-none placeholder:text-[#9BAA97] focus:border-[#5D8153]"
            {...register("notes")}
          />

          {errors.notes && (
            <p role="alert" className="text-destructive text-xs">
              {errors.notes.message}
            </p>
          )}
        </div>

        <div className="flex flex-col-reverse gap-3 border-t border-[#E9EEE5] pt-5 sm:flex-row sm:justify-end">
          <Button
            type="button"
            variant="outline"
            onClick={onCancel}
            className="h-11 cursor-pointer rounded-xl border-[#DDE8D7] px-5 text-[#285C46]"
          >
            Batal
          </Button>

          <Button
            type="submit"
            disabled={isSubmitting}
            className="h-11 cursor-pointer gap-2 rounded-xl border border-[#285C46] bg-[#F5D8A6] px-5 font-semibold text-[#285C46] hover:bg-[#EDCC94]"
          >
            <Check className="size-4" />
            Simpan Catatan
          </Button>
        </div>
      </form>
    </section>
  );
};

export default FoodEntryForm;
