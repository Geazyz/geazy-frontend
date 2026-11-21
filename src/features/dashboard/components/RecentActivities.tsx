"use client";

import Link from "next/link";
import {
  ArrowRight,
  Clock3,
  NotebookPen,
  Ruler,
  CookingPot,
} from "lucide-react";
import { useDashboardData } from "@/shared/store/dashboard.store";
import type { ActivityKind } from "@/shared/types/type";

const activityIcons = {
  meal: NotebookPen,
  measurement: Ruler,
  menu: CookingPot,
} satisfies Record<ActivityKind, typeof NotebookPen>;

export default function RecentActivities() {
  const { selectedChild } = useDashboardData();

  if (!selectedChild) return null;

  return (
    <section className="rounded-[24px] border border-[#E8EDE4] bg-white p-5 shadow-[0_3px_12px_rgba(30,70,45,0.03)] sm:p-6">
      <div className="mb-5 flex items-start justify-between gap-2">
        <div>
          <div className="flex items-center gap-2">
            <Clock3 className="size-5 text-[#5D8153]" />

            <h3 className="text-primary text-base font-bold sm:text-lg">
              Aktivitas terbaru
            </h3>
          </div>

          <p className="mt-1 text-xs text-[#7E9279]">
            Catatan kegiatan {selectedChild.name}
          </p>
        </div>

        <Link
          href="/history"
          className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-[#4C7954] hover:underline"
        >
          Riwayat
          <ArrowRight className="size-4" />
        </Link>
      </div>

      {selectedChild.activities.length ? (
        <ol className="space-y-4">
          {selectedChild.activities.slice(0, 3).map((activity) => {
            const Icon = activityIcons[activity.kind];

            return (
              <li key={activity.id} className="flex items-start gap-3">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#EEF4E8]">
                  <Icon className="size-4 text-[#5D8153]" />
                </div>

                <div className="min-w-0 flex-1 border-b border-[#EFF2EC] pb-3 last:border-none">
                  <h4 className="text-primary text-sm font-semibold">
                    {activity.title}
                  </h4>

                  <p className="mt-1 text-xs leading-5 text-[#71886D]">
                    {activity.description}
                  </p>

                  <p className="mt-1.5 text-[11px] text-[#9AA897]">
                    {activity.time}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>
      ) : (
        <p className="text-sm text-[#789174]">Belum ada aktivitas.</p>
      )}
    </section>
  );
}
