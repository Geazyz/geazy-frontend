"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Baby,
  CalendarDays,
  Info,
  NotebookPen,
  Plus,
} from "lucide-react";
import { Button } from "@/shared/components/ui/button";
import ChildSwitcher from "@/shared/components/ChildSwitcher";
import NutrilogSummary from "@/features/nutrilog/components/NutrilogSummary";
import NutrilogTrendChart from "@/features/nutrilog/components/NutrilogTrendChart";
import NutrilogMealHistory from "@/features/nutrilog/components/NutrilogMealHistory";
import FoodEntryForm from "@/features/nutrilog/components/FoodEntryForm";
import { useDashboardChild } from "@/features/dashboard/container/DashboardChildProvider";
import {
  useDailySummaryQuery,
  useFoodHistoryQuery,
} from "@/shared/repository/nutrilog/query";
import type { FoodLogDTO } from "@/shared/repository/nutrilog/dto";
import type { ChildProfileDTO } from "@/shared/repository/profile/dto";
import { getLoggedEnergyTrend } from "@/features/nutrilog/utils/api-nutrilog";
import { toast } from "@/shared/components/ui/toast";
import {
  formatNutrilogDate,
  getLocalDateString,
} from "@/features/nutrilog/utils/nutrilog.utils";

const NutriLog = () => {
  const selection = useDashboardChild();
  const selectedChild = selection?.selectedChild;
  const profiles = selection?.children;

  if (profiles?.isPending) return <p role="status">Memuat profil anak…</p>;
  if (profiles?.isError && !profiles.data) {
    return (
      <LoadError message="Gagal memuat profil anak." retry={profiles.refetch} />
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
          Buat profil anak terlebih dahulu agar kamu dapat mencatat asupan
          makanan dan memantau riwayat nutrisinya.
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

  return <ChildNutrilog key={selectedChild.id} child={selectedChild} />;
};

function ChildNutrilog({ child }: { child: ChildProfileDTO }) {
  const [selectedDate, setSelectedDate] = useState(getLocalDateString);
  const [form, setForm] = useState<FoodLogDTO | "new" | null>(null);
  const summary = useDailySummaryQuery(child.id, selectedDate);
  const history = useFoodHistoryQuery(child.id);
  const dailyEntries = summary.data?.logs ?? [];
  const trend = getLoggedEnergyTrend(
    history.data ?? [],
    summary.data ? dailyEntries : undefined,
    selectedDate,
  );

  return (
    <div className="space-y-6 pb-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="mb-2 inline-flex items-center gap-2 rounded-full bg-[#E0ECD6] px-3 py-1.5 text-xs font-semibold text-[#4E7954]">
            <NotebookPen className="size-3.5" />
            Nutrition Tracking
          </div>

          <h2 className="text-2xl font-bold tracking-tight text-[#285C46] sm:text-3xl">
            Catatan Nutrisi
          </h2>

          <p className="mt-2 text-sm leading-6 text-[#789174]">
            Pantau makanan dan asupan nutrisi {child.nickname} setiap hari.
          </p>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="w-full sm:w-44">
            <ChildSwitcher compact />
          </div>

          <Button
            type="button"
            onClick={() => setForm("new")}
            disabled={!selectedDate || form !== null}
            className="h-11 cursor-pointer gap-2 rounded-xl border border-[#285C46] bg-[#F5D8A6] px-4 font-semibold text-[#285C46] hover:bg-[#EDCC94]"
          >
            <Plus className="size-4" />
            Catat Makanan
          </Button>
        </div>
      </div>

      <div className="flex flex-col gap-3 rounded-[20px] border border-[#E6ECE2] bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs font-medium text-[#829580]">
            Periode pencatatan
          </p>

          <p className="mt-1 text-sm font-bold text-[#285C46]">
            {formatNutrilogDate(selectedDate)}
          </p>
        </div>

        <label className="flex items-center gap-2 rounded-xl border border-[#DDE8D7] bg-[#F8FAF5] px-3">
          <CalendarDays className="size-4 text-[#5D8153]" />

          <input
            aria-label="Pilih tanggal catatan makanan"
            type="date"
            value={selectedDate}
            max={getLocalDateString()}
            disabled={form !== null}
            onChange={(event) => setSelectedDate(event.target.value)}
            className="h-11 min-w-0 flex-1 cursor-pointer bg-transparent text-sm text-[#285C46] outline-none"
          />
        </label>
      </div>

      {selectedDate && summary.isPending && (
        <p role="status">Memuat ringkasan harian…</p>
      )}
      {summary.isError && (
        <LoadError
          message="Gagal memuat ringkasan harian."
          retry={summary.refetch}
        />
      )}
      {summary.data && <NutrilogSummary summary={summary.data} />}

      {form && selectedDate && (
        <FoodEntryForm
          key={form === "new" ? form : form.id}
          childId={child.id}
          childName={child.nickname}
          date={selectedDate}
          entry={form === "new" ? undefined : form}
          onSaved={() => {
            setForm(null);
            toast.add({
              title: "Catatan makanan berhasil disimpan",
              type: "success",
            });
          }}
          onCancel={() => setForm(null)}
        />
      )}

      {history.isPending && <p role="status">Memuat tren asupan…</p>}
      {history.isError && (
        <LoadError
          message="Gagal memuat riwayat terbaru."
          retry={history.refetch}
        />
      )}
      {history.data && selectedDate && <NutrilogTrendChart data={trend} />}

      {summary.data && (
        <NutrilogMealHistory
          childId={child.id}
          entries={dailyEntries}
          formOpen={form !== null}
          onEdit={setForm}
        />
      )}

      <div className="flex items-start gap-3 rounded-[20px] border border-[#E3EAD9] bg-[#F0F5EB] p-4 sm:p-5">
        <Info className="mt-0.5 size-5 shrink-0 text-[#5D8153]" />

        <div className="space-y-2">
          <h3 className="text-sm font-semibold text-[#285C46]">
            Tentang Analisis Nutrisi
          </h3>

          <p className="text-xs leading-6 text-[#6E866A] sm:text-sm">
            G-NutriLog menghitung estimasi kandungan makanan berdasarkan jenis
            bahan dan porsi yang kamu catat. Pastikan porsi merupakan jumlah
            yang dikonsumsi, bukan sekadar jumlah yang disajikan.
          </p>

          <p className="text-xs leading-6 text-[#6E866A] sm:text-sm">
            Perhitungan menggunakan data komposisi pangan TKPI dan porsi yang
            dikonfirmasi. Ringkasan mencakup makanan yang dicatat pada tanggal
            terpilih.
          </p>

          <p className="text-xs leading-6 text-[#6E866A] sm:text-sm">
            Jika kamu memiliki kekhawatiran mengenai pola makan atau pertumbuhan
            anak, konsultasikan dengan tenaga kesehatan.
          </p>
        </div>
      </div>
    </div>
  );
}

function LoadError({
  message,
  retry,
}: {
  message: string;
  retry: () => unknown;
}) {
  return (
    <div className="space-y-2">
      <p role="alert" className="text-destructive text-sm">
        {message}
      </p>
      <Button type="button" variant="outline" onClick={() => void retry()}>
        Coba lagi
      </Button>
    </div>
  );
}

export default NutriLog;
