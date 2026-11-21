"use client";

import Link from "next/link";
import { ArrowUpRight, Utensils } from "lucide-react";
import { useDashboardData } from "@/shared/store/dashboard.store";

const format = new Intl.NumberFormat("id-ID", {
  maximumFractionDigits: 1,
});

export default function NutritionSummary() {
  const { selectedChild } = useDashboardData();
  if (!selectedChild) return null;
  const nutrients = selectedChild.nutrients;

  return (
    <section className="rounded-[24px] border border-[#E8EDE4] bg-white p-5 shadow-[0_3px_12px_rgba(30,70,45,0.03)] sm:p-6">
      <div className="mb-6 flex items-start justify-between gap-2">
        <div>
          <div className="flex items-center gap-2">
            <Utensils className="size-5 text-[#5D8153]" />

            <h3 className="text-primary text-base font-bold sm:text-lg">
              Asupan hari ini
            </h3>
          </div>

          <p className="mt-1 text-xs text-[#7E9279]">
            Berdasarkan makanan yang dicatat
          </p>
        </div>

        <Link
          href="/nutrilog"
          className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-[#4C7954] hover:underline"
        >
          Detail
          <ArrowUpRight className="size-4" />
        </Link>
      </div>

      {nutrients.length ? (
        <div className="space-y-5">
          {nutrients.map((item) => {
            const percentage =
              item.target > 0
                ? Math.min(100, Math.round((item.consumed / item.target) * 100))
                : 0;

            return (
              <div key={item.id} className="space-y-2">
                <div className="flex items-center justify-between gap-2 text-sm">
                  <span className="font-medium text-[#41674C]">
                    {item.label}
                  </span>

                  <span className="text-xs text-[#7B9078] tabular-nums">
                    {format.format(item.consumed)} /{" "}
                    {format.format(item.target)} {item.unit}
                  </span>
                </div>

                <div
                  role="progressbar"
                  aria-label={`Asupan ${item.label}`}
                  aria-valuenow={percentage}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  className="h-2.5 overflow-hidden rounded-full bg-[#EDF2EA]"
                >
                  <div
                    className="h-full rounded-full transition-[width] duration-300"
                    style={{
                      width: `${percentage}%`,
                      backgroundColor: item.color,
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <p className="text-sm text-[#789174]">
          Belum ada catatan nutrisi hari ini.
        </p>
      )}

      <p className="mt-6 rounded-xl bg-[#F6F8F2] p-3 text-xs leading-5 text-[#80917B]">
        Angka dan target di sini hanya contoh UI. Kebutuhan gizi sesungguhnya
        harus ditentukan berdasarkan data anak dan pedoman yang sesuai.
      </p>
    </section>
  );
}
