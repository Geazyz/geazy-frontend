"use client";

import { Baby, ChevronDown } from "lucide-react";
import { useDashboardData } from "@/features/dashboard/store/dashboard.store";

interface ChildSwitcherProps {
  compact?: boolean;
}

export default function ChildSwitcher({ compact = false }: ChildSwitcherProps) {
  const { childrenList, selectedChild, selectedChildId, setSelectedChildId } =
    useDashboardData();

  return (
    <label className="text-primary relative flex min-w-0 items-center gap-2 rounded-xl border border-[#E0E8DC] bg-[#F7F9F3] px-3 py-2">
      <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-[#DDECD4]">
        <Baby className="size-4" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block truncate text-xs font-semibold">
          {selectedChild?.name ?? "Belum ada anak"}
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
        {childrenList.length === 0 && (
          <option value="">Belum ada profil</option>
        )}

        {childrenList.map((child) => (
          <option key={child.id} value={child.id}>
            {child.name} · {child.ageLabel}
          </option>
        ))}
      </select>
    </label>
  );
}
