"use client";

import Link from "next/link";
import { ArrowRight, CookingPot } from "lucide-react";
import { useMenuData } from "@/features/menu/hooks/useMenuData";
import MenuRecipeCard from "@/features/menu/components/MenuRecipeCard";

const MenuRecommendations = () => {
  const {
    selectedChild,
    selectedChildId,
    pantryIds,
    favoriteIds,
    allRecommendations,
    toggleFavorite,
  } = useMenuData();

  if (!selectedChild) return null;

  const recommendations = allRecommendations.slice(0, 3);

  return (
    <section className="rounded-[24px] border border-[#E8EDE4] bg-white p-5 shadow-[0_3px_12px_rgba(30,70,45,0.03)] sm:p-6">
      <div className="mb-5 flex items-start justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <CookingPot className="size-5 text-[#5D8153]" />

            <h3 className="text-base font-bold text-[#285C46] sm:text-lg">
              Inspirasi Menu MPASI
            </h3>
          </div>

          <p className="mt-1 text-xs text-[#7E9279]">
            Ide menu untuk {selectedChild.name}
          </p>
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
          {recommendations.map((item) => (
            <MenuRecipeCard
              key={item.recipe.id}
              item={item}
              isFavorite={favoriteIds.includes(item.recipe.id)}
              hasPantrySelection={pantryIds.length > 0}
              onToggleFavorite={(recipeId) =>
                toggleFavorite(selectedChildId, recipeId)
              }
            />
          ))}
        </div>
      ) : (
        <div className="flex min-h-44 flex-col items-center justify-center rounded-2xl bg-[#F7F9F4] p-6 text-center">
          <CookingPot className="mb-3 size-8 text-[#A8C5A1]" />

          <p className="text-sm font-medium text-[#285C46]">
            Belum ada rekomendasi menu.
          </p>

          <p className="mt-2 text-xs leading-6 text-[#829580]">
            Periksa usia anak atau daftar bahan yang dihindari.
          </p>
        </div>
      )}

      <p className="mt-4 text-xs leading-5 text-[#899A85]">
        Resep dan nilai nutrisi bersifat ilustratif. Periksa bahan serta
        kesesuaian tekstur sebelum diberikan kepada anak.
      </p>
    </section>
  );
};

export default MenuRecommendations;
