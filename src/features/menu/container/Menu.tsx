"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Baby,
  ChefHat,
  Heart,
  PackageCheck,
  Search,
  SlidersHorizontal,
  Sparkles,
  Utensils,
} from "lucide-react";
import { Input } from "@/shared/components/ui/input";
import ChildSwitcher from "@/shared/components/ChildSwitcher";
import MenuIngredientSelector from "@/features/menu/components/MenuIngredientSelector";
import MenuRecipeCard from "@/features/menu/components/MenuRecipeCard";
import { useMenuData } from "@/features/menu/hooks/useMenuData";
import type { MenuCategory, MenuFocus } from "@/features/menu/types/type";

const focusOptions: {
  value: MenuFocus;
  label: string;
}[] = [
  {
    value: "balanced",
    label: "Semua",
  },
  {
    value: "proteinG",
    label: "Protein",
  },
  {
    value: "ironMg",
    label: "Zat Besi",
  },
  {
    value: "energyKcal",
    label: "Energi",
  },
];

const MenuPage = () => {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<MenuCategory | "all">("all");
  const [focus, setFocus] = useState<MenuFocus>("balanced");
  const [onlyReady, setOnlyReady] = useState(false);
  const [onlyFavorites, setOnlyFavorites] = useState(false);

  const {
    profiles,
    selectedChild,
    selectedChildId,
    ageMonths,
    pantryIds,
    pantry,
    query,
    favoriteIds,
    recommendations,
    allRecommendations,
    readyCount,
    favoriteCount,
    toggleFavorite,
  } = useMenuData({
    search,
    category,
    focus,
    onlyReady,
    onlyFavorites,
  });

  if (profiles?.isPending) return <p role="status">Memuat profil anak…</p>;
  if (profiles?.isError && !profiles.data) {
    return (
      <p role="alert">
        Gagal memuat profil anak.{" "}
        <button
          type="button"
          className="underline"
          onClick={() => void profiles.refetch()}
        >
          Coba lagi
        </button>
      </p>
    );
  }

  if (!selectedChild) {
    return (
      <section className="flex min-h-100 flex-col items-center justify-center rounded-[24px] border border-[#E6ECE2] bg-white px-6 py-12 text-center">
        <div className="mb-5 flex size-18 items-center justify-center rounded-2xl bg-[#E0ECD6]">
          <Baby className="size-9 text-[#285C46]" />
        </div>

        <h2 className="text-2xl font-bold text-[#285C46]">
          Tambahkan Profil Anak
        </h2>

        <p className="mt-3 max-w-md text-sm leading-7 text-[#789174]">
          Tambahkan profil anak terlebih dahulu untuk menjelajahi inspirasi menu
          MPASI.
        </p>

        <Link
          href="/children"
          className="mt-6 inline-flex items-center gap-2 rounded-xl border border-[#285C46] bg-[#F5D8A6] px-5 py-3 text-sm font-semibold text-[#285C46] hover:bg-[#EDCC94]"
        >
          Kelola Profil Anak
          <ArrowRight className="size-4" />
        </Link>
      </section>
    );
  }

  const isTooYoung = ageMonths !== null && ageMonths < 6;

  return (
    <div className="space-y-6 pb-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="mb-2 inline-flex items-center gap-2 rounded-full bg-[#E0ECD6] px-3 py-1.5 text-xs font-semibold text-[#4E7954]">
            <Sparkles className="size-3.5" />
            MPASI Menu Explorer
          </div>

          <h2 className="text-2xl font-bold tracking-tight text-[#285C46] sm:text-3xl">
            Jelajahi Menu MPASI
          </h2>

          <p className="mt-2 text-sm leading-6 text-[#789174]">
            Temukan inspirasi menu untuk {selectedChild.nickname} berdasarkan
            bahan yang tersedia.
          </p>
        </div>

        <div className="w-full sm:w-48">
          <ChildSwitcher compact />
        </div>
      </div>

      <section className="relative overflow-hidden rounded-[28px] bg-[#E0ECD6] p-6 sm:p-8">
        <div className="pointer-events-none absolute -top-15 -right-15 size-64 rounded-full border-35 border-white/20" />

        <div className="relative flex items-center justify-between gap-6">
          <div className="max-w-xl">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/70 px-3 py-1.5 text-xs font-semibold text-[#4F7958]">
              <ChefHat className="size-4" />
              Inspirasi Masakan Si Kecil
            </div>

            <h3 className="text-2xl font-extrabold tracking-tight text-[#285C46] sm:text-3xl">
              Masak Apa Hari Ini?
            </h3>

            <p className="mt-3 max-w-md text-sm leading-7 text-[#5B7B59]">
              Pilih bahan di rumah, temukan variasi resep, dan catat makanan
              yang benar-benar dikonsumsi si kecil.
            </p>
          </div>

          <div className="hidden size-32 shrink-0 items-center justify-center rounded-full bg-white/40 lg:flex">
            <ChefHat className="size-18 text-[#5D8153]" strokeWidth={1.3} />
          </div>
        </div>
      </section>

      <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {[
          {
            label: "Pilihan Resep",
            value: allRecommendations.length,
            icon: Utensils,
            color: "bg-[#E0ECD6]",
          },
          {
            label: "Bahan Lengkap",
            value: readyCount,
            icon: PackageCheck,
            color: "bg-[#FFF0D7]",
          },
          {
            label: "Resep Favorit",
            value: favoriteCount,
            icon: Heart,
            color: "bg-[#F8E8E8]",
          },
        ].map((item) => {
          const Icon = item.icon;

          return (
            <article
              key={item.label}
              className="flex items-center gap-4 rounded-[22px] border border-[#E6ECE2] bg-white p-5"
            >
              <div
                className={`flex size-12 shrink-0 items-center justify-center rounded-2xl ${item.color}`}
              >
                <Icon className="size-5 text-[#5D8153]" />
              </div>

              <div>
                <p className="text-xs text-[#789174]">{item.label}</p>

                <p className="mt-1 text-2xl font-bold text-[#285C46]">
                  {item.value}
                </p>
              </div>
            </article>
          );
        })}
      </section>

      {isTooYoung ? (
        <section className="rounded-[24px] border border-[#E6ECE2] bg-white p-6">
          <h3 className="text-lg font-bold text-[#285C46]">
            MPASI Belum Direkomendasikan
          </h3>

          <p className="mt-3 text-sm leading-7 text-[#789174]">
            Profil {selectedChild.nickname} menunjukkan usia kurang dari enam
            bulan. Konsultasikan kesiapan pemberian makanan pendamping dengan
            tenaga kesehatan sebelum memulai.
          </p>
        </section>
      ) : (
        <>
          {ageMonths === null && (
            <div className="rounded-xl border border-[#E5D5AF] bg-[#FFF7E9] p-4 text-sm leading-6 text-[#927344]">
              Usia anak belum dapat ditentukan dari profil. Lengkapi tanggal
              lahir sebelum menggunakan rekomendasi ini sebagai panduan memilih
              tekstur.
            </div>
          )}

          <MenuIngredientSelector />

          <section className="rounded-[24px] border border-[#E6ECE2] bg-white p-5 sm:p-6">
            <div className="mb-5 flex items-center gap-2">
              <SlidersHorizontal className="size-5 text-[#5D8153]" />

              <h2 className="text-lg font-bold text-[#285C46]">
                Filter Rekomendasi
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <label
                  htmlFor="menu-search"
                  className="text-xs font-semibold text-[#5D8153]"
                >
                  Cari Menu
                </label>

                <div className="relative">
                  <Search className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-[#829580]" />

                  <Input
                    id="menu-search"
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                    placeholder="Cari resep atau bahan..."
                    className="h-11 rounded-xl border-[#DDE8D7] bg-white pl-10"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="menu-category"
                  className="text-xs font-semibold text-[#5D8153]"
                >
                  Jenis Menu
                </label>

                <select
                  id="menu-category"
                  value={category}
                  onChange={(event) =>
                    setCategory(event.target.value as MenuCategory | "all")
                  }
                  className="h-11 w-full rounded-xl border border-[#DDE8D7] bg-white px-3 text-sm text-[#285C46] outline-none focus:border-[#5D8153]"
                >
                  <option value="all">Semua Menu</option>
                  <option value="main">Menu Utama</option>
                  <option value="snack">Camilan</option>
                </select>
              </div>
            </div>

            <div className="mt-5">
              <p className="mb-3 text-xs font-semibold text-[#5D8153]">
                Prioritas Kandungan
              </p>

              <div className="flex flex-wrap gap-2">
                {focusOptions.map((option) => (
                  <button
                    key={option.value}
                    type="button"
                    aria-pressed={focus === option.value}
                    onClick={() => setFocus(option.value)}
                    className={`min-h-9 cursor-pointer rounded-xl px-4 py-2 text-xs font-semibold transition-colors ${
                      focus === option.value
                        ? "bg-[#285C46] text-white"
                        : "bg-[#F1F5ED] text-[#62805D] hover:bg-[#E0ECD6]"
                    }`}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-5 flex flex-wrap gap-3 border-t border-[#EDF1E8] pt-5">
              <label className="flex cursor-pointer items-center gap-2 text-xs font-medium text-[#5D8153]">
                <input
                  type="checkbox"
                  checked={onlyReady}
                  onChange={(event) => setOnlyReady(event.target.checked)}
                  className="size-4 accent-[#285C46]"
                />
                Hanya bahan lengkap
              </label>

              <label className="flex cursor-pointer items-center gap-2 text-xs font-medium text-[#5D8153]">
                <input
                  type="checkbox"
                  checked={onlyFavorites}
                  onChange={(event) => setOnlyFavorites(event.target.checked)}
                  className="size-4 accent-[#285C46]"
                />
                Hanya favorit
              </label>
            </div>
          </section>

          <section className="space-y-5">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <h2 className="text-xl font-bold text-[#285C46]">
                  Rekomendasi untuk {selectedChild.nickname}
                </h2>

                <p className="mt-1 text-xs text-[#829580]">
                  Cari dan filter hingga tiga rekomendasi yang diberikan Geazy.
                </p>
              </div>

              <span className="rounded-full bg-[#E0ECD6] px-3 py-1.5 text-xs font-semibold text-[#5D8153]">
                {recommendations.length} resep
              </span>
            </div>

            {pantry.isLoadingError ? (
              <p role="alert">
                Muat ulang bahan tersedia untuk melihat rekomendasi.
              </p>
            ) : pantry.isPending || query.isPending ? (
              <p role="status">Memuat rekomendasi…</p>
            ) : query.isError ? (
              <p role="alert">
                {query.error.message}{" "}
                <button
                  type="button"
                  className="underline"
                  onClick={() => void query.refetch()}
                >
                  Coba lagi
                </button>
              </p>
            ) : recommendations.length > 0 ? (
              <div
                aria-live="polite"
                className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3"
              >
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
              <div className="flex min-h-56 flex-col items-center justify-center rounded-[24px] border border-[#E6ECE2] bg-white p-8 text-center">
                <Search className="mb-3 size-9 text-[#A8C5A1]" />

                <h3 className="text-base font-bold text-[#285C46]">
                  Belum Ada Menu yang Cocok
                </h3>

                <p className="mt-2 max-w-sm text-sm leading-6 text-[#789174]">
                  Coba ubah filter, pilih bahan lain, atau periksa daftar bahan
                  yang dihindari.
                </p>

                <button
                  type="button"
                  onClick={() => {
                    setSearch("");
                    setCategory("all");
                    setFocus("balanced");
                    setOnlyReady(false);
                    setOnlyFavorites(false);
                  }}
                  className="mt-5 cursor-pointer text-sm font-semibold text-[#285C46] hover:underline"
                >
                  Reset Filter
                </button>
              </div>
            )}
          </section>
        </>
      )}

      <div className="rounded-[20px] border border-[#E2EAD9] bg-[#F0F5EB] p-4 text-xs leading-6 text-[#6E866A] sm:p-5">
        G-Menu merupakan fitur inspirasi resep. Pastikan bahan telah
        diperkenalkan dengan tepat, tidak menimbulkan reaksi alergi, dimasak
        sempurna, dan memiliki tekstur yang sesuai dengan kemampuan makan anak.
        {query.data?.disclaimer}
      </div>
    </div>
  );
};

export default MenuPage;
