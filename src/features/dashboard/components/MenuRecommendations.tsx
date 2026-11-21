"use client";

import Link from "next/link";
import { ArrowRight, Clock3, CookingPot, Egg, Leaf, Soup } from "lucide-react";
import { useDashboardData } from "@/shared/store/dashboard.store";
import type { MenuKind } from "@/shared/types/type";

const artwork = {
  soup: {
    icon: Soup,
    bg: "bg-[#E2EED9]",
  },
  egg: {
    icon: Egg,
    bg: "bg-[#FFF0DA]",
  },
  leaf: {
    icon: Leaf,
    bg: "bg-[#E8EFE3]",
  },
} satisfies Record<MenuKind, { icon: typeof Soup; bg: string }>;

export default function MenuRecommendations() {
  const { selectedChild } = useDashboardData();

  if (!selectedChild) return null;

  return (
    <section className="rounded-[24px] border border-[#E8EDE4] bg-white p-5 shadow-[0_3px_12px_rgba(30,70,45,0.03)] sm:p-6">
      <div className="mb-5 flex items-start justify-between gap-2">
        <div>
          <div className="flex items-center gap-2">
            <CookingPot className="size-5 text-[#5D8153]" />

            <h3 className="text-primary text-base font-bold sm:text-lg">
              Inspirasi menu MPASI
            </h3>
          </div>

          <p className="mt-1 text-xs text-[#7E9279]">
            Contoh menu yang bisa dieksplorasi
          </p>
        </div>

        <Link
          href="/menu"
          className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-[#4C7954] hover:underline"
        >
          Semua menu
          <ArrowRight className="size-4" />
        </Link>
      </div>

      {selectedChild.menus.length ? (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {selectedChild.menus.map((item) => {
            const { icon: Icon, bg } = artwork[item.kind];

            return (
              <article
                key={item.id}
                className="overflow-hidden rounded-[18px] border border-[#E8EDE4] bg-white"
              >
                <div className={`flex h-24 items-center justify-center ${bg}`}>
                  <Icon className="size-12 text-[#5D8153]" strokeWidth={1.4} />
                </div>

                <div className="p-3.5">
                  <h4 className="text-primary text-sm font-bold">
                    {item.title}
                  </h4>

                  <p className="mt-1 text-xs leading-5 text-[#82937C]">
                    {item.ingredients}
                  </p>

                  <div className="mt-3 flex items-center gap-1 text-xs text-[#5D8153]">
                    <Clock3 className="size-3.5" />±{item.minutes} menit
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        <p className="text-sm text-[#789174]">Belum ada inspirasi menu.</p>
      )}

      <p className="mt-4 text-xs leading-5 text-[#899A85]">
        Menu ilustratif; sesuaikan bahan, tekstur, alergi, dan kebutuhan anak
        sebelum disajikan.
      </p>
    </section>
  );
}
