"use client";

import Link from "next/link";
import { ArrowRight, CookingPot } from "lucide-react";
import { RecipeArtwork } from "@/features/menu/components/MenuRecipeCard";
import { formatNutritionNumber } from "@/features/nutrilog/utils/nutrilog.utils";
import type { DashboardRecipeDTO } from "@/shared/repository/dashboard/dto";

const MenuRecommendations = ({
  recommendations,
}: {
  recommendations: DashboardRecipeDTO[];
}) => {
  return (
    <section className="rounded-[24px] border border-[#E8EDE4] bg-white p-5 shadow-[0_3px_12px_rgba(30,70,45,0.03)] sm:p-6">
      <div className="mb-5 flex items-start justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <CookingPot className="size-5 text-[#5D8153]" />

            <h3 className="text-primary text-base font-bold sm:text-lg">
              Inspirasi Menu MPASI
            </h3>
          </div>
        </div>

        <Link
          href="/menu"
          className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-[#4C7954] hover:underline"
        >
          Semua Menu
          <ArrowRight className="size-4" />
        </Link>
      </div>

      {recommendations.length > 0 ? (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {recommendations.slice(0, 3).map((recipe) => (
            <article
              key={recipe.recipe_id}
              className="overflow-hidden rounded-[24px] border border-[#E6ECE2] bg-white"
            >
              <RecipeArtwork
                artwork={recipe.meal_type === "snack" ? "banana" : "soup"}
                className="h-44"
              />
              <div className="space-y-2 p-5">
                <h4 className="text-primary text-lg font-bold">
                  {recipe.title}
                </h4>
                <p className="text-sm text-[#5D8153]">
                  {recipe.meal_type === "snack" ? "Camilan" : "Menu Utama"}
                  {recipe.texture && ` · ${recipe.texture}`}
                </p>
                <p className="text-sm text-[#987346]">
                  {formatNutritionNumber(recipe.base_nutrients.energy_kcal)}{" "}
                  kkal
                </p>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="flex min-h-44 flex-col items-center justify-center rounded-2xl bg-[#F7F9F4] p-6 text-center">
          <CookingPot className="mb-3 size-8 text-[#A8C5A1]" />
          <p className="text-primary text-sm font-medium">
            Belum ada rekomendasi menu.
          </p>
          <p className="mt-2 text-xs leading-6 text-[#829580]">
            Periksa usia anak atau daftar bahan yang dihindari.
          </p>
        </div>
      )}
    </section>
  );
};

export default MenuRecommendations;
