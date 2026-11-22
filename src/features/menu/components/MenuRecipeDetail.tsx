"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Baby,
  CalendarDays,
  Check,
  ChefHat,
  Clock3,
  Heart,
  Info,
  NotebookPen,
  ShieldAlert,
  Utensils,
} from "lucide-react";
import { useForm, useWatch, type SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/shared/components/ui/button";
import { Input } from "@/shared/components/ui/input";
import { toast } from "@/shared/components/ui/toast";
import ChildSwitcher from "@/shared/components/ChildSwitcher";
import { RecipeArtwork } from "@/features/menu/components/MenuRecipeCard";
import { useMenuData } from "@/features/menu/hooks/useMenuData";
import { useNutrilogStore } from "@/features/nutrilog/store/nutrilog.store";
import {
  menuLogSchema,
  type MenuLogFormData,
} from "@/features/menu/schemas/menu.schema";

import {
  getRecipeAllergens,
  getRecipeTexture,
  getMenuRecipeNutrition,
} from "@/features/menu/utils/menu.utils";

import {
  formatNutritionNumber,
  getFoodById,
  getItemsNutrition,
  getLocalDateString,
  mealLabels,
} from "@/features/nutrilog/utils/nutrilog.utils";

import type { MenuRecipe } from "@/features/menu/types/type";

interface MenuRecipeDetailProps {
  recipe: MenuRecipe;
}

const MenuRecipeDetail = ({ recipe }: MenuRecipeDetailProps) => {
  const [isLogOpen, setIsLogOpen] = useState(false);
  const [isLogged, setIsLogged] = useState(false);

  const {
    selectedChild,
    selectedChildId,
    ageMonths,
    pantryIds,
    excludedIds,
    favoriteIds,
    toggleFavorite,
  } = useMenuData();

  const addEntry = useNutrilogStore((state) => state.addEntry);

  const {
    register,
    control,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<MenuLogFormData>({
    resolver: zodResolver(menuLogSchema),
    mode: "onTouched",
    defaultValues: {
      date: "",
      mealType: recipe.category === "snack" ? "snack" : "lunch",
      consumedPercent: 100,
      notes: "",
      reviewed: false,
    },
  });

  useEffect(() => {
    setValue("date", getLocalDateString());
  }, [setValue]);

  const consumedPercent = useWatch({
    control,
    name: "consumedPercent",
  });

  const percent = Math.min(100, Math.max(0, Number(consumedPercent) || 0));

  const consumedItems = recipe.ingredients.map((ingredient) => ({
    foodId: ingredient.foodId,
    grams: Math.round(ingredient.grams * (percent / 100) * 10) / 10,
  }));

  const recipeNutrition = getMenuRecipeNutrition(recipe);

  const consumedNutrition = getItemsNutrition(consumedItems);

  const allergens = getRecipeAllergens(recipe);

  const missingIngredients = recipe.ingredients.filter(
    (ingredient) => !pantryIds.includes(ingredient.foodId),
  );

  const excludedIngredients = recipe.ingredients.filter((ingredient) =>
    excludedIds.includes(ingredient.foodId),
  );

  const isFavorite = favoriteIds.includes(recipe.id);

  const isAgeUnknown = ageMonths === null;

  const isTooYoung = ageMonths !== null && ageMonths < recipe.minAgeMonths;

  const cannotRecord =
    !selectedChild ||
    isAgeUnknown ||
    isTooYoung ||
    excludedIngredients.length > 0 ||
    isLogged;

  const onSubmit: SubmitHandler<MenuLogFormData> = (data) => {
    if (cannotRecord || !selectedChildId) {
      return;
    }

    const consumedPortions = recipe.ingredients.map((ingredient) => ({
      foodId: ingredient.foodId,
      grams:
        Math.round(ingredient.grams * (data.consumedPercent / 100) * 10) / 10,
    }));

    addEntry({
      childId: selectedChildId,
      date: data.date,
      mealType: data.mealType,
      items: consumedPortions,
      notes: [
        `Resep G-Menu: ${recipe.title}`,
        `Estimasi porsi dikonsumsi: ${data.consumedPercent}%`,
        data.notes,
      ]
        .filter(Boolean)
        .join(". "),
    });

    setIsLogged(true);
    setIsLogOpen(false);

    toast.add({
      title: "Makanan Berhasil Dicatat",
      description: `Catatan ${recipe.title} berhasil ditambahkan ke G-NutriLog.`,
      type: "success",
    });
  };

  if (!selectedChild) {
    return (
      <section className="rounded-[24px] border border-[#E6ECE2] bg-white p-10 text-center">
        <Baby className="mx-auto mb-4 size-10 text-[#5D8153]" />

        <h2 className="text-xl font-bold text-[#285C46]">Pilih Profil Anak</h2>

        <p className="mt-2 text-sm text-[#789174]">
          Tambahkan profil anak sebelum menggunakan G-Menu.
        </p>

        <Link
          href="/children"
          className="mt-5 inline-flex rounded-xl bg-[#F5D8A6] px-5 py-3 text-sm font-semibold text-[#285C46]"
        >
          Kelola Profil Anak
        </Link>
      </section>
    );
  }

  return (
    <div className="space-y-6 pb-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Link
          href="/menu"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#5D8153] hover:underline"
        >
          <ArrowLeft className="size-4" />
          Kembali ke G-Menu
        </Link>

        <div className="w-full sm:w-48">
          <ChildSwitcher compact />
        </div>
      </div>

      <section className="overflow-hidden rounded-[28px] border border-[#E6ECE2] bg-white">
        <div className="grid grid-cols-1 lg:grid-cols-2">
          <RecipeArtwork
            artwork={recipe.artwork}
            className="min-h-60 lg:min-h-90"
          />

          <div className="flex flex-col justify-center p-6 sm:p-8">
            <div className="mb-4 inline-flex w-fit items-center gap-2 rounded-full bg-[#E0ECD6] px-3 py-1.5 text-xs font-semibold text-[#4F7958]">
              <ChefHat className="size-4" />
              {recipe.category === "snack"
                ? "Camilan MPASI"
                : "Menu Utama MPASI"}
            </div>

            <h1 className="text-3xl font-extrabold tracking-tight text-[#285C46] sm:text-4xl">
              {recipe.title}
            </h1>

            <p className="mt-4 text-sm leading-7 text-[#71886D]">
              {recipe.description}
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#F0F5EC] px-3 py-2 text-xs font-semibold text-[#5D8153]">
                <Clock3 className="size-4" />
                {recipe.minutes} menit
              </span>

              <span className="rounded-full bg-[#FFF0D7] px-3 py-2 text-xs font-semibold text-[#987346]">
                {recipe.servings} porsi contoh
              </span>

              <span className="rounded-full bg-[#F0F5EC] px-3 py-2 text-xs font-semibold text-[#5D8153]">
                ±{formatNutritionNumber(recipeNutrition.energyKcal)} kkal
              </span>
            </div>

            <button
              type="button"
              onClick={() => toggleFavorite(selectedChildId, recipe.id)}
              aria-pressed={isFavorite}
              className="mt-6 inline-flex w-fit cursor-pointer items-center gap-2 text-sm font-semibold text-[#5D8153] hover:text-[#285C46]"
            >
              <Heart
                className={`size-5 ${
                  isFavorite ? "fill-[#D47E78] text-[#D47E78]" : ""
                }`}
              />

              {isFavorite ? "Tersimpan di Favorit" : "Simpan ke Favorit"}
            </button>
          </div>
        </div>
      </section>

      {(isAgeUnknown || isTooYoung || excludedIngredients.length > 0) && (
        <div className="rounded-[20px] border border-[#E6D1B0] bg-[#FFF5E7] p-4">
          <div className="flex items-start gap-3">
            <ShieldAlert className="mt-0.5 size-5 shrink-0 text-[#A47A42]" />

            <div className="space-y-2">
              <h2 className="text-sm font-bold text-[#8F6838]">
                Periksa Kesesuaian Resep
              </h2>

              {isAgeUnknown && (
                <p className="text-xs leading-6 text-[#99794D]">
                  Usia anak belum dapat ditentukan. Lengkapi profil sebelum
                  mencatat resep.
                </p>
              )}

              {isTooYoung && (
                <p className="text-xs leading-6 text-[#99794D]">
                  Profil anak menunjukkan usia kurang dari batas penggunaan
                  resep MPASI ini.
                </p>
              )}

              {excludedIngredients.length > 0 && (
                <p className="text-xs leading-6 text-[#99794D]">
                  Resep mengandung bahan yang telah dimasukkan ke daftar
                  pengecualian. Pencatatan dinonaktifkan sampai bahan tersebut
                  ditinjau kembali.
                </p>
              )}
            </div>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-5">
          <section className="rounded-[24px] border border-[#E6ECE2] bg-white p-5 sm:p-6">
            <h2 className="mb-5 text-lg font-bold text-[#285C46]">
              Bahan Makanan
            </h2>

            <div className="space-y-3">
              {recipe.ingredients.map((ingredient) => {
                const food = getFoodById(ingredient.foodId);

                const available = pantryIds.includes(ingredient.foodId);

                return (
                  <div
                    key={ingredient.foodId}
                    className="flex items-center justify-between gap-3 border-b border-[#EEF2EB] pb-3 last:border-none last:pb-0"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <div
                        className={`flex size-8 shrink-0 items-center justify-center rounded-lg ${
                          available ? "bg-[#E0ECD6]" : "bg-[#F2F4EF]"
                        }`}
                      >
                        {available ? (
                          <Check className="size-4 text-[#5D8153]" />
                        ) : (
                          <Utensils className="size-4 text-[#9AA897]" />
                        )}
                      </div>

                      <span className="text-sm text-[#557252]">
                        {food?.name ?? ingredient.foodId}
                      </span>
                    </div>

                    <span className="shrink-0 text-sm font-semibold text-[#285C46]">
                      {formatNutritionNumber(ingredient.grams)} g
                    </span>
                  </div>
                );
              })}
            </div>

            {pantryIds.length > 0 && (
              <p className="mt-5 rounded-xl bg-[#F5F8F1] p-3 text-xs leading-6 text-[#789174]">
                {missingIngredients.length === 0
                  ? "Semua bahan telah kamu tandai tersedia."
                  : `${missingIngredients.length} bahan belum ditandai tersedia di rumah.`}
              </p>
            )}
          </section>

          <section className="rounded-[24px] border border-[#E6ECE2] bg-white p-5 sm:p-6">
            <h2 className="mb-5 text-lg font-bold text-[#285C46]">
              Estimasi Nutrisi
            </h2>

            <div className="grid grid-cols-2 gap-4">
              {[
                {
                  label: "Energi",
                  value: recipeNutrition.energyKcal,
                  unit: "kkal",
                },
                {
                  label: "Protein",
                  value: recipeNutrition.proteinG,
                  unit: "g",
                },
                {
                  label: "Lemak",
                  value: recipeNutrition.fatG,
                  unit: "g",
                },
                {
                  label: "Karbohidrat",
                  value: recipeNutrition.carbohydrateG,
                  unit: "g",
                },
                {
                  label: "Zat Besi",
                  value: recipeNutrition.ironMg,
                  unit: "mg",
                },
              ].map((item) => (
                <div key={item.label}>
                  <p className="text-xs text-[#829580]">{item.label}</p>

                  <p className="mt-1 text-lg font-bold text-[#285C46]">
                    {formatNutritionNumber(item.value)}
                    <span className="ml-1 text-xs font-normal text-[#829580]">
                      {item.unit}
                    </span>
                  </p>
                </div>
              ))}
            </div>

            <p className="mt-5 text-xs leading-6 text-[#829580]">
              Berdasarkan bahan dan berat porsi contoh. Nilai berasal dari
              katalog dummy, bukan analisis laboratorium.
            </p>
          </section>
        </div>

        <div className="space-y-6 lg:col-span-7">
          <section className="rounded-[24px] border border-[#E6ECE2] bg-white p-5 sm:p-6">
            <h2 className="mb-6 text-lg font-bold text-[#285C46]">
              Cara Memasak
            </h2>

            <ol className="space-y-5">
              {recipe.steps.map((step, index) => (
                <li key={index} className="flex items-start gap-4">
                  <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-[#E0ECD6] text-sm font-bold text-[#285C46]">
                    {index + 1}
                  </div>

                  <p className="pt-1 text-sm leading-7 text-[#698165]">
                    {step}
                  </p>
                </li>
              ))}
            </ol>
          </section>

          <section className="rounded-[24px] border border-[#E6ECE2] bg-white p-5 sm:p-6">
            <div className="mb-4 flex items-center gap-2">
              <Baby className="size-5 text-[#5D8153]" />

              <h2 className="text-lg font-bold text-[#285C46]">
                Penyesuaian Tekstur
              </h2>
            </div>

            <p className="text-sm leading-7 text-[#698165]">
              {getRecipeTexture(recipe, ageMonths)}
            </p>

            <p className="mt-3 text-xs leading-6 text-[#829580]">
              Usia hanya panduan awal. Sesuaikan ukuran, kekentalan, dan tekstur
              dengan kemampuan makan anak yang sebenarnya.
            </p>
          </section>

          <section className="rounded-[24px] border border-[#E6ECE2] bg-white p-5 sm:p-6">
            <div className="mb-4 flex items-center gap-2">
              <ShieldAlert className="size-5 text-[#B0874E]" />

              <h2 className="text-lg font-bold text-[#285C46]">
                Catatan Keamanan
              </h2>
            </div>

            {allergens.length > 0 && (
              <div className="mb-4 rounded-xl bg-[#FFF3E3] p-4">
                <p className="text-xs font-bold text-[#906E43]">
                  Potensi alergen
                </p>

                <p className="mt-1 text-sm text-[#906E43]">
                  {allergens.join(", ")}
                </p>
              </div>
            )}

            <div className="space-y-3">
              {recipe.tips.map((tip, index) => (
                <div key={index} className="flex items-start gap-2">
                  <Info className="mt-1 size-4 shrink-0 text-[#789174]" />

                  <p className="text-sm leading-6 text-[#698165]">{tip}</p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>

      <section className="rounded-[24px] border border-[#DCE8D4] bg-white p-5 sm:p-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <div className="flex items-center gap-2">
              <NotebookPen className="size-5 text-[#5D8153]" />

              <h2 className="text-lg font-bold text-[#285C46]">
                Catat ke G-NutriLog
              </h2>
            </div>

            <p className="mt-2 text-sm leading-6 text-[#789174]">
              Sudah memasak menu ini? Catat hanya porsi yang benar-benar
              dikonsumsi {selectedChild.name}.
            </p>
          </div>

          {!isLogged && (
            <Button
              type="button"
              disabled={cannotRecord}
              onClick={() => setIsLogOpen((open) => !open)}
              className="h-11 cursor-pointer gap-2 rounded-xl border border-[#285C46] bg-[#F5D8A6] px-5 font-semibold text-[#285C46] hover:bg-[#EDCC94]"
            >
              <NotebookPen className="size-4" />

              {isLogOpen ? "Tutup Form" : "Catat Konsumsi"}
            </Button>
          )}
        </div>

        {isLogged && (
          <div className="mt-5 flex flex-col gap-3 rounded-2xl bg-[#E0ECD6] p-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-2 text-sm font-semibold text-[#285C46]">
              <Check className="size-5" />
              Catatan berhasil disimpan.
            </div>

            <Link
              href="/nutrilog"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#285C46] hover:underline"
            >
              Buka G-NutriLog
              <ArrowRight className="size-4" />
            </Link>
          </div>
        )}

        {isLogOpen && !isLogged && (
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="mt-6 space-y-5 border-t border-[#E8EDE4] pt-6"
            noValidate
          >
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <label
                  htmlFor="menu-log-date"
                  className="flex items-center gap-2 text-sm font-semibold text-[#285C46]"
                >
                  <CalendarDays className="size-4" />
                  Tanggal Makan
                </label>

                <Input
                  id="menu-log-date"
                  type="date"
                  max={getLocalDateString()}
                  aria-invalid={!!errors.date}
                  className="h-11 rounded-xl border-[#DDE8D7]"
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
                  htmlFor="menu-log-type"
                  className="text-sm font-semibold text-[#285C46]"
                >
                  Waktu Makan
                </label>

                <select
                  id="menu-log-type"
                  className="h-11 w-full rounded-xl border border-[#DDE8D7] bg-white px-3 text-sm text-[#285C46] outline-none focus:border-[#5D8153]"
                  {...register("mealType")}
                >
                  {Object.entries(mealLabels).map(([value, label]) => (
                    <option key={value} value={value}>
                      {label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="space-y-2">
              <label
                htmlFor="menu-consumed-percent"
                className="text-sm font-semibold text-[#285C46]"
              >
                Estimasi Porsi yang Dimakan
              </label>

              <select
                id="menu-consumed-percent"
                className="h-11 w-full rounded-xl border border-[#DDE8D7] bg-white px-3 text-sm text-[#285C46] outline-none focus:border-[#5D8153]"
                {...register("consumedPercent", {
                  valueAsNumber: true,
                })}
              >
                <option value={100}>100% — Seluruh resep</option>

                <option value={75}>75% — Sekitar tiga perempat</option>

                <option value={50}>50% — Sekitar setengah</option>

                <option value={25}>25% — Sekitar seperempat</option>
              </select>

              {errors.consumedPercent && (
                <p role="alert" className="text-destructive text-xs">
                  {errors.consumedPercent.message}
                </p>
              )}
            </div>

            <div className="rounded-2xl bg-[#EDF5E8] p-4">
              <p className="mb-4 text-sm font-bold text-[#285C46]">
                Estimasi Nutrisi yang Dikonsumsi
              </p>

              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
                {[
                  {
                    label: "Energi",
                    value: consumedNutrition.energyKcal,
                    unit: "kkal",
                  },
                  {
                    label: "Protein",
                    value: consumedNutrition.proteinG,
                    unit: "g",
                  },
                  {
                    label: "Zat Besi",
                    value: consumedNutrition.ironMg,
                    unit: "mg",
                  },
                ].map((item) => (
                  <div key={item.label}>
                    <p className="text-xs text-[#789174]">{item.label}</p>

                    <p className="mt-1 text-lg font-bold text-[#285C46]">
                      {formatNutritionNumber(item.value)}{" "}
                      <span className="text-xs font-normal">{item.unit}</span>
                    </p>
                  </div>
                ))}
              </div>

              <p className="mt-4 text-xs leading-5 text-[#789174]">
                Perhitungan mengasumsikan seluruh bahan tercampur merata dan
                dimakan dalam proporsi yang sama. Jika konsumsi tiap bahan
                berbeda, catat secara manual di G-NutriLog.
              </p>
            </div>

            <div className="space-y-2">
              <label
                htmlFor="menu-log-notes"
                className="text-sm font-semibold text-[#285C46]"
              >
                Catatan
              </label>

              <textarea
                id="menu-log-notes"
                rows={3}
                placeholder="Catatan tambahan tentang makanan..."
                className="w-full resize-none rounded-xl border border-[#DDE8D7] bg-white px-4 py-3 text-sm text-[#285C46] outline-none focus:border-[#5D8153]"
                {...register("notes")}
              />

              {errors.notes && (
                <p role="alert" className="text-destructive text-xs">
                  {errors.notes.message}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <label className="flex cursor-pointer items-start gap-3 text-sm leading-6 text-[#5D8153]">
                <input
                  type="checkbox"
                  className="mt-1 size-4 shrink-0 accent-[#285C46]"
                  {...register("reviewed")}
                />

                <span>
                  Saya telah memeriksa bahan, kemungkinan alergi, kematangan,
                  dan tekstur makanan sebelum diberikan.
                </span>
              </label>

              {errors.reviewed && (
                <p role="alert" className="text-destructive text-xs">
                  {errors.reviewed.message}
                </p>
              )}
            </div>

            <Button
              type="submit"
              disabled={isSubmitting || cannotRecord}
              className="h-12 w-full cursor-pointer gap-2 rounded-xl border border-[#285C46] bg-[#F5D8A6] text-base font-semibold text-[#285C46] hover:bg-[#EDCC94]"
            >
              <Check className="size-5" />
              Simpan ke G-NutriLog
            </Button>
          </form>
        )}
      </section>
    </div>
  );
};

export default MenuRecipeDetail;
