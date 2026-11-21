"use client";

import Link from "next/link";
import {
  ArrowRight,
  Baby,
  Heart,
  NotebookPen,
  Plus,
  Sparkles,
} from "lucide-react";
import { useDashboardData } from "@/shared/store/dashboard.store";

export default function WelcomeCard() {
  const { selectedChild } = useDashboardData();

  return (
    <section className="relative isolate overflow-hidden rounded-[28px] bg-[#E0ECD6] px-5 py-6 sm:px-8 sm:py-8 lg:px-10">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-36 -right-20 size-80 rounded-full border-46 border-white/20"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-20 -bottom-36 size-64 rounded-full bg-[#C7DDBB]/50 blur-2xl"
      />

      <div className="relative z-10 flex items-center justify-between gap-6">
        <div className="max-w-xl min-w-0">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-white/65 px-3 py-1 text-xs font-semibold text-[#426E4F]">
            <Sparkles className="size-3.5" />
            Pendamping tumbuh si kecil
          </div>

          <h2 className="text-primary text-2xl font-extrabold tracking-tight sm:text-3xl lg:text-4xl">
            Halo, Bunda! ♡
          </h2>

          <p className="mt-3 max-w-lg text-sm leading-7 text-[#587B58] sm:text-base">
            Pantau pertumbuhan dan nutrisi {selectedChild?.name ?? "si kecil"}{" "}
            dengan lebih mudah. Setiap catatan membantu melihat perkembangannya.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/nutrilog"
              className="group border-primary bg-accent text-primary inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border px-4 text-sm font-semibold transition-all hover:-translate-y-0.5 hover:bg-[#EDCC94] hover:shadow-sm active:translate-y-0"
            >
              <NotebookPen className="size-4" />
              Catat Makan
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
            </Link>

            <Link
              href="/growth"
              className="text-primary inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-[#ADC6A5] bg-white/85 px-4 text-sm font-semibold transition-colors hover:bg-white"
            >
              <Plus className="size-4" />
              Pengukuran
            </Link>
          </div>
        </div>

        <div
          aria-hidden="true"
          className="relative hidden h-48 w-48 shrink-0 items-center justify-center lg:flex xl:h-52 xl:w-52"
        >
          <div className="absolute inset-3 rounded-full bg-white/40" />
          <Heart className="absolute -top-1 right-3 size-8 rotate-12 fill-[#F3CC7A] text-[#E3BA69]" />
          <Baby
            className="relative size-28 text-[#4F845C]"
            strokeWidth={1.25}
          />
          <div className="text-primary absolute bottom-1 left-2 rounded-full bg-white px-3 py-1.5 text-xs font-semibold shadow-sm">
            Tumbuh sehat
          </div>
        </div>
      </div>
    </section>
  );
}
