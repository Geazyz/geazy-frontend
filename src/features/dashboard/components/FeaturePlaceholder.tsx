"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight, Sparkles, type LucideIcon } from "lucide-react";
import { useDashboardData } from "@/shared/store/dashboard.store";

interface FeaturePlaceholderProps {
  title: string;
  description: string;
  icon: LucideIcon;
}

export default function FeaturePlaceholder({
  title,
  description,
  icon: Icon,
}: FeaturePlaceholderProps) {
  const { selectedChild } = useDashboardData();

  return (
    <div className="mx-auto max-w-3xl">
      <Link
        href="/dashboard"
        className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-[#5D8153] hover:underline"
      >
        <ArrowLeft className="size-4" />
        Kembali ke dashboard
      </Link>

      <section className="rounded-[28px] border border-[#E1EADA] bg-white p-6 sm:p-10">
        <div className="mb-5 flex size-16 items-center justify-center rounded-2xl bg-[#E0ECD6]">
          <Icon className="text-primary size-8" strokeWidth={1.6} />
        </div>

        <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-[#FBF1DE] px-3 py-1.5 text-xs font-semibold text-[#9A7133]">
          <Sparkles className="size-3.5" />
          Modul berikutnya
        </div>

        <h2 className="text-primary text-3xl font-extrabold tracking-tight">
          {title}
        </h2>

        <p className="mt-3 max-w-xl text-sm leading-7 text-[#6F866D]">
          {description}
        </p>

        <p className="mt-6 text-sm text-[#5D8153]">
          Profil aktif:{" "}
          <strong>{selectedChild?.name ?? "Belum ada anak"}</strong>
        </p>

        <div className="mt-8 border-t border-[#E6EDE2] pt-6">
          <Link
            href="/dashboard"
            className="border-primary bg-accent text-primary inline-flex items-center gap-2 rounded-xl border px-5 py-3 text-sm font-semibold transition-colors hover:bg-[#EDCC94]"
          >
            Kembali ke Dashboard
            <ArrowRight className="size-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
