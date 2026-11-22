"use client";

import Link from "next/link";
import {
  ArrowUpRight,
  Banana,
  Clock3,
  CookingPot,
  Egg,
  Fish,
  Heart,
  Leaf,
  Soup,
} from "lucide-react";

import type {
  MenuArtwork,
  MenuRecommendation,
} from "@/features/menu/types/type";

import { formatNutritionNumber } from "@/features/nutrilog/utils/nutrilog.utils";

interface RecipeArtworkProps {
  artwork: MenuArtwork;
  className?: string;
}

const artworkConfig = {
  soup: {
    icon: Soup,
    background: "bg-[#E0ECD6]",
    iconColor: "text-[#5D8153]",
  },
  egg: {
    icon: Egg,
    background: "bg-[#FFF0D7]",
    iconColor: "text-[#C69A57]",
  },
  leaf: {
    icon: Leaf,
    background: "bg-[#E6F0DF]",
    iconColor: "text-[#70965C]",
  },
  fish: {
    icon: Fish,
    background: "bg-[#E6EFF4]",
    iconColor: "text-[#6E9CAB]",
  },
  potato: {
    icon: CookingPot,
    background: "bg-[#F7E9DC]",
    iconColor: "text-[#C28D66]",
  },
  banana: {
    icon: Banana,
    background: "bg-[#FFF2D4]",
    iconColor: "text-[#C8A044]",
  },
} as const;

export const RecipeArtwork = ({
  artwork,
  className = "",
}: RecipeArtworkProps) => {
  const config = artworkConfig[artwork];
  const Icon = config.icon;

  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden ${config.background} ${className}`}
    >
      <div
        aria-hidden="true"
        className="absolute -top-12 -right-12 size-40 rounded-full border-20 border-white/35"
      />

      <div
        aria-hidden="true"
        className="absolute -bottom-14 -left-10 size-36 rounded-full bg-white/25"
      />

      <div className="relative flex size-24 items-center justify-center rounded-full bg-white/45 shadow-sm">
        <Icon className={`size-13 ${config.iconColor}`} strokeWidth={1.25} />
      </div>
    </div>
  );
};

interface MenuRecipeCardProps {
  item: MenuRecommendation;
  isFavorite: boolean;
  onToggleFavorite: (recipeId: string) => void;
  hasPantrySelection: boolean;
}

const MenuRecipeCard = ({
  item,
  isFavorite,
  onToggleFavorite,
  hasPantrySelection,
}: MenuRecipeCardProps) => {
  const { recipe, nutrition } = item;

  return (
    <article className="group overflow-hidden rounded-[24px] border border-[#E6ECE2] bg-white shadow-[0_3px_12px_rgba(30,70,45,0.03)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_30px_rgba(30,70,45,0.08)]">
      <div className="relative">
        <RecipeArtwork artwork={recipe.artwork} className="h-44 sm:h-48" />

        <button
          type="button"
          onClick={() => onToggleFavorite(recipe.id)}
          aria-label={
            isFavorite
              ? `Hapus ${recipe.title} dari favorit`
              : `Simpan ${recipe.title} sebagai favorit`
          }
          aria-pressed={isFavorite}
          className="absolute top-4 right-4 flex size-10 cursor-pointer items-center justify-center rounded-full bg-white text-[#5D8153] shadow-sm transition-transform hover:scale-110"
        >
          <Heart
            className={`size-5 ${
              isFavorite ? "fill-[#D47E78] text-[#D47E78]" : ""
            }`}
          />
        </button>

        <span className="absolute bottom-4 left-4 rounded-full bg-white/90 px-3 py-1.5 text-xs font-semibold text-[#285C46]">
          {recipe.category === "snack" ? "Camilan" : "Menu Utama"}
        </span>
      </div>

      <div className="p-5">
        <div className="mb-3">
          <h3 className="text-lg font-bold tracking-tight text-[#285C46]">
            {recipe.title}
          </h3>

          <p className="mt-2 line-clamp-2 min-h-10 text-xs leading-5 text-[#7C9077]">
            {recipe.description}
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F0F5EC] px-3 py-1.5 text-xs text-[#5D8153]">
            <Clock3 className="size-3.5" />
            {recipe.minutes} menit
          </span>

          <span className="rounded-full bg-[#FFF3DF] px-3 py-1.5 text-xs text-[#987346]">
            ±{formatNutritionNumber(nutrition.energyKcal)} kkal
          </span>
        </div>

        <div className="mt-5 border-t border-[#EDF1E8] pt-4">
          {hasPantrySelection ? (
            <div className="flex items-center justify-between gap-3">
              <span
                className={`text-xs font-semibold ${
                  item.isReady ? "text-[#4F8759]" : "text-[#B0874E]"
                }`}
              >
                {item.isReady
                  ? "Semua bahan tersedia"
                  : `${item.missingIds.length} bahan belum dipilih`}
              </span>

              <span className="text-xs text-[#829580]">
                {item.matchPercentage}% cocok
              </span>
            </div>
          ) : (
            <p className="text-xs text-[#829580]">
              Pilih bahan di rumah untuk melihat kecocokan.
            </p>
          )}

          {hasPantrySelection && (
            <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-[#EAF0E5]">
              <div
                className="h-full rounded-full bg-[#7FAA72] transition-[width] duration-300"
                style={{
                  width: `${item.matchPercentage}%`,
                }}
              />
            </div>
          )}
        </div>

        <Link
          href={`/menu/${recipe.id}`}
          className="mt-5 flex h-11 items-center justify-between rounded-xl border border-[#285C46] bg-[#F5D8A6] px-4 text-sm font-semibold text-[#285C46] transition-colors hover:bg-[#EDCC94]"
        >
          Lihat Resep
          <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </Link>
      </div>
    </article>
  );
};

export default MenuRecipeCard;
