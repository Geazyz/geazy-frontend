"use client";

import { CalendarDays, Ruler, Weight } from "lucide-react";
import { useDashboardData } from "@/shared/store/dashboard.store";

const numberFormat = new Intl.NumberFormat("id-ID", {
  maximumFractionDigits: 1,
});

export default function GrowthSummary() {
  const { selectedChild } = useDashboardData();
  if (!selectedChild) return null;

  const measurements = [
    {
      label: "Berat badan terakhir",
      value:
        selectedChild.weightKg === null
          ? "Belum ada data"
          : `${numberFormat.format(selectedChild.weightKg)} kg`,
      detail: "Hasil pengukuran terkini",
      icon: Weight,
      color: "bg-[#E8F0E2]",
    },
    {
      label: "Panjang badan terakhir",
      value:
        selectedChild.lengthCm === null
          ? "Belum ada data"
          : `${numberFormat.format(selectedChild.lengthCm)} cm`,
      detail: "Hasil pengukuran terkini",
      icon: Ruler,
      color: "bg-[#FFF0D7]",
    },
    {
      label: "Pengukuran terakhir",
      value: selectedChild.lastMeasuredAt,
      detail: `Usia ${selectedChild.ageLabel}`,
      icon: CalendarDays,
      color: "bg-[#E9EDF7]",
    },
  ];

  return (
    <section
      aria-label="Ringkasan pengukuran"
      className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3"
    >
      {measurements.map((item) => (
        <article
          key={item.label}
          className="rounded-[22px] border border-[#E8EDE4] bg-white p-5 shadow-[0_3px_12px_rgba(30,70,45,0.03)]"
        >
          <div
            className={`mb-4 flex size-11 items-center justify-center rounded-2xl ${item.color}`}
          >
            <item.icon className="size-5 text-[#4C7954]" strokeWidth={1.8} />
          </div>
          <p className="text-xs font-medium text-[#779075]">{item.label}</p>
          <h3 className="text-primary mt-1 text-xl font-bold tracking-tight wrap-break-word sm:text-2xl xl:text-[22px]">
            {item.value}
          </h3>
          <p className="mt-2 text-xs text-[#8A9B88]">{item.detail}</p>
        </article>
      ))}
    </section>
  );
}
