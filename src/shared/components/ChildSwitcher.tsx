"use client";

import { Baby, ChevronDown } from "lucide-react";
import { useDashboardData } from "@/shared/store/dashboard.store";
import { useDashboardChild } from "@/features/dashboard/container/DashboardChildProvider";

interface ChildSwitcherProps {
  compact?: boolean;
}

export default function ChildSwitcher({ compact = false }: ChildSwitcherProps) {
  const dashboard = useDashboardChild();
  const local = useDashboardData();
  const childrenList = dashboard
    ? (dashboard.children.data ?? []).map((child) => ({
        id: child.id,
        name: child.nickname,
        ageLabel: `${child.age_months} bulan`,
      }))
    : local.childrenList;
  const selectedChildId = dashboard
    ? (dashboard.selectedChild?.id ?? "")
    : local.selectedChildId;
  const selectedChild = childrenList.find(
    (child) => child.id === selectedChildId,
  );
  const setSelectedChildId = dashboard?.selectChild ?? local.setSelectedChildId;
  const emptyLabel = dashboard?.children.isPending
    ? "Memuat profil…"
    : "Belum ada profil";

  return (
    <label className="text-primary relative flex min-w-0 items-center gap-2 rounded-xl border border-[#E0E8DC] bg-[#F7F9F3] px-3 py-2">
      <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-[#DDECD4]">
        <Baby className="size-4" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block truncate text-xs font-semibold">
          {selectedChild?.name ?? emptyLabel}
        </span>
        {!compact && (
          <span className="block truncate text-[11px] text-[#6F866D]">
            {selectedChild?.ageLabel ?? "Buat profil"}
          </span>
        )}
      </span>

      <ChevronDown className="size-4 shrink-0 text-[#64825D]" />

      <select
        value={selectedChildId}
        onChange={(event) => setSelectedChildId(event.target.value)}
        disabled={childrenList.length === 0}
        className="absolute inset-0 size-full cursor-pointer opacity-0"
      >
        {childrenList.length === 0 && <option value="">{emptyLabel}</option>}

        {childrenList.map((child) => (
          <option key={child.id} value={child.id}>
            {child.name} · {child.ageLabel}
          </option>
        ))}
      </select>
    </label>
  );
}
