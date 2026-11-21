"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Baby,
  ChartNoAxesCombined,
  Info,
  Plus,
  X,
} from "lucide-react";
import { Button } from "@/shared/components/ui/button";
import ChildSwitcher from "@/shared/components/ChildSwitcher";
import GrowthSummary from "@/features/growth/components/GrowthSummary";
import GrowthTrendChart from "@/features/growth/components/GrowthTrendChart";
import GrowthMeasurementForm from "@/features/growth/components/GrowthMeasurementForm";
import GrowthHistory from "@/features/growth/components/GrowthHistory";
import { useGrowthData } from "@/features/growth/hooks/useGrowthData";

const Growth = () => {
  const [isFormOpen, setIsFormOpen] = useState(false);

  const { selectedChild } = useGrowthData();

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
          Kamu perlu memiliki profil anak sebelum dapat mencatat dan memantau
          pertumbuhannya.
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

  return (
    <div className="space-y-6 pb-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="mb-2 inline-flex items-center gap-2 rounded-full bg-[#E0ECD6] px-3 py-1.5 text-xs font-semibold text-[#4E7954]">
            <ChartNoAxesCombined className="size-3.5" />
            Growth Monitoring
          </div>

          <h2 className="text-2xl font-bold tracking-tight text-[#285C46] sm:text-3xl">
            Pantau Pertumbuhan
          </h2>

          <p className="mt-2 text-sm leading-6 text-[#789174]">
            Lihat dan catat perkembangan berat serta panjang badan{" "}
            {selectedChild.name}.
          </p>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="w-full sm:w-44">
            <ChildSwitcher compact />
          </div>

          <Button
            type="button"
            onClick={() => setIsFormOpen((open) => !open)}
            className="h-11 cursor-pointer gap-2 rounded-xl border border-[#285C46] bg-[#F5D8A6] px-4 font-semibold text-[#285C46] hover:bg-[#EDCC94]"
          >
            {isFormOpen ? (
              <>
                <X className="size-4" />
                Tutup Form
              </>
            ) : (
              <>
                <Plus className="size-4" />
                Tambah Pengukuran
              </>
            )}
          </Button>
        </div>
      </div>

      <GrowthSummary />

      {isFormOpen && (
        <GrowthMeasurementForm
          key={selectedChild.id}
          onSaved={() => setIsFormOpen(false)}
          onCancel={() => setIsFormOpen(false)}
        />
      )}

      <GrowthTrendChart />

      <GrowthHistory />

      <div className="flex items-start gap-3 rounded-[20px] border border-[#E3EAD9] bg-[#F0F5EB] p-4 sm:p-5">
        <Info className="mt-0.5 size-5 shrink-0 text-[#5D8153]" />

        <div className="space-y-2">
          <h3 className="text-sm font-semibold text-[#285C46]">
            Tentang Pemantauan Pertumbuhan
          </h3>

          <p className="text-xs leading-6 text-[#6E866A] sm:text-sm">
            G-Growth membantu mencatat hasil pengukuran anak secara berkala.
            Perubahan angka pada grafik belum dapat digunakan untuk menentukan
            status gizi atau mendiagnosis gangguan pertumbuhan.
          </p>

          <p className="text-xs leading-6 text-[#6E866A] sm:text-sm">
            Untuk interpretasi pertumbuhan berdasarkan standar WHO, diperlukan
            tanggal lahir, jenis kelamin, jenis pengukuran, dan data referensi
            yang sesuai. Konsultasikan kekhawatiran pertumbuhan dengan tenaga
            kesehatan.
          </p>

          <a
            href="https://www.who.int/tools/child-growth-standards"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#285C46] hover:underline"
          >
            Pelajari standar pertumbuhan WHO
            <ArrowRight className="size-3.5" />
          </a>
        </div>
      </div>
    </div>
  );
};

export default Growth;
