"use client";

import { useState } from "react";
import { Check, Package, RotateCcw, ShieldAlert } from "lucide-react";
import { useMenuChild } from "@/features/menu/hooks/useMenuData";
import { toggleItem } from "@/features/menu/store/menu.store";
import {
  useMenuIngredientsQuery,
  useSavePantryMutation,
} from "@/shared/repository/menu/query";

const MenuIngredientSelector = () => {
  const [mode, setMode] = useState<"pantry" | "excluded">("pantry");

  const {
    selectedChildId,
    pantryIds,
    excludedIds,
    pantry,
    toggleExcludedItem,
  } = useMenuChild();
  const ingredients = useMenuIngredientsQuery();
  const save = useSavePantryMutation();
  const foods = ingredients.data ?? [];
  const categories = [...new Set(foods.map((food) => food.category))];
  const saveKeys = (keys: string[]) =>
    save.mutate({ childId: selectedChildId, keys });
  const disabled =
    pantry.data === undefined || save.isPending || pantry.isFetching;
  const savedKeys = pantry.data ?? [];

  const selectedIds = mode === "pantry" ? pantryIds : excludedIds;

  return (
    <section className="rounded-[24px] border border-[#E6ECE2] bg-white p-5 shadow-[0_3px_12px_rgba(30,70,45,0.03)] sm:p-6">
      <div className="mb-5">
        <div className="flex items-center gap-2">
          <Package className="size-5 text-[#5D8153]" />

          <h2 className="text-lg font-bold text-[#285C46]">
            Pilih Bahan Makanan
          </h2>
        </div>

        <p className="mt-2 text-sm leading-6 text-[#789174]">
          Tandai bahan yang tersedia di rumah agar Geazy dapat memprioritaskan
          resep yang dapat dibuat.
        </p>
      </div>

      <div className="mb-5 grid grid-cols-2 gap-2 rounded-xl bg-[#F2F6EE] p-1">
        <button
          type="button"
          onClick={() => setMode("pantry")}
          aria-pressed={mode === "pantry"}
          className={`flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-lg px-3 py-2 text-xs font-semibold transition-colors sm:text-sm ${
            mode === "pantry"
              ? "bg-white text-[#285C46] shadow-sm"
              : "text-[#829580] hover:text-[#285C46]"
          }`}
        >
          <Package className="size-4" />
          Bahan Tersedia
        </button>

        <button
          type="button"
          onClick={() => setMode("excluded")}
          aria-pressed={mode === "excluded"}
          className={`flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-lg px-3 py-2 text-xs font-semibold transition-colors sm:text-sm ${
            mode === "excluded"
              ? "bg-white text-[#285C46] shadow-sm"
              : "text-[#829580] hover:text-[#285C46]"
          }`}
        >
          <ShieldAlert className="size-4" />
          Hindari Bahan
        </button>
      </div>

      {ingredients.isPending && <p role="status">Memuat bahan makanan…</p>}
      {ingredients.isLoadingError && (
        <p role="alert">
          Gagal memuat bahan makanan.{" "}
          <button
            type="button"
            className="underline"
            onClick={() => void ingredients.refetch()}
          >
            Coba lagi
          </button>
        </p>
      )}
      {pantry.isPending && <p role="status">Memuat pilihan bahan tersimpan…</p>}
      {pantry.isError && (
        <p role="alert">
          {pantry.isRefetchError
            ? "Gagal memperbarui pilihan bahan tersimpan."
            : "Gagal memuat pilihan bahan tersimpan."}{" "}
          {pantry.error.message}{" "}
          <button
            type="button"
            className="underline"
            onClick={() => void pantry.refetch()}
          >
            Coba lagi
          </button>
        </p>
      )}
      {save.isPending && <p role="status">Menyimpan bahan tersedia…</p>}
      {save.isError && <p role="alert">{save.error.message}</p>}
      {ingredients.data && foods.length === 0 && (
        <p>Belum ada bahan makanan.</p>
      )}

      <div className="space-y-5">
        {categories.map((category) => (
          <div key={category}>
            <h3 className="mb-3 text-xs font-bold tracking-wide text-[#789174] uppercase">
              {category}
            </h3>

            <div className="flex flex-wrap gap-2">
              {foods
                .filter((food) => food.category === category)
                .map((food) => {
                  const active = selectedIds.includes(food.ingredient_key);

                  const foodDisabled =
                    mode === "pantry" &&
                    (disabled ||
                      excludedIds.includes(food.ingredient_key) ||
                      (!active && savedKeys.length >= 100));

                  return (
                    <button
                      key={food.ingredient_key}
                      type="button"
                      disabled={foodDisabled}
                      aria-pressed={active}
                      onClick={() => {
                        if (mode === "pantry") {
                          saveKeys(toggleItem(savedKeys, food.ingredient_key));
                        } else {
                          toggleExcludedItem(
                            selectedChildId,
                            food.ingredient_key,
                          );
                        }
                      }}
                      className={`inline-flex min-h-9 cursor-pointer items-center gap-2 rounded-xl border px-3 py-2 text-xs font-medium transition-all disabled:cursor-not-allowed disabled:opacity-40 ${
                        active
                          ? mode === "excluded"
                            ? "border-[#DCACA5] bg-[#FCECE9] text-[#A75449]"
                            : "border-[#8CAF7E] bg-[#E0ECD6] text-[#285C46]"
                          : "border-[#E1E8DC] bg-white text-[#71866E] hover:border-[#ADC8A3] hover:bg-[#F4F8F1]"
                      }`}
                    >
                      {active && <Check className="size-3.5" />}

                      {food.display_name}
                    </button>
                  );
                })}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#E8EDE4] pt-5">
        <p className="text-xs text-[#789174]">
          {mode === "pantry"
            ? `${pantryIds.length} bahan tersedia`
            : `${excludedIds.length} bahan dihindari`}
        </p>

        {mode === "pantry" && savedKeys.length > 0 && (
          <button
            type="button"
            disabled={disabled}
            onClick={() => saveKeys([])}
            className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold text-[#5D8153] hover:underline"
          >
            <RotateCcw className="size-3.5" />
            Bersihkan Pilihan
          </button>
        )}
      </div>

      {mode === "excluded" && (
        <div className="mt-5 rounded-xl bg-[#FFF4E9] p-3 text-xs leading-6 text-[#906F48]">
          Daftar ini adalah filter manual, bukan pemeriksaan alergi otomatis.
          Periksa semua bahan, riwayat alergi, dan potensi kontaminasi silang
          sebelum memasak.
        </div>
      )}
    </section>
  );
};

export default MenuIngredientSelector;
