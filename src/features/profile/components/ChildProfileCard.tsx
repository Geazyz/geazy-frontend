"use client";

import {
  Baby,
  CalendarDays,
  CheckCircle2,
  Heart,
  Pencil,
  ShieldAlert,
  Trash2,
} from "lucide-react";
import type { DashboardChild } from "@/shared/types/type";
import {
  feedingLabels,
  formatProfileDate,
} from "@/features/profile/utils/profile.utils";

interface ChildProfileCardProps {
  child: DashboardChild;
  isActive: boolean;
  onSelect: () => void;
  onEdit: () => void;
  onDelete: () => void;
}

const ChildProfileCard = ({
  child,
  isActive,
  onSelect,
  onEdit,
  onDelete,
}: ChildProfileCardProps) => {
  return (
    <article
      className={`overflow-hidden rounded-[24px] border bg-white transition-colors ${
        isActive
          ? "border-[#A9C9A0] shadow-[0_4px_20px_rgba(40,92,70,0.08)]"
          : "border-[#E6ECE2]"
      }`}
    >
      <div
        className={`flex items-start gap-4 p-5 ${
          isActive ? "bg-[#F0F7EB]" : "bg-[#FAFBF8]"
        }`}
      >
        <div className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-[#E0ECD6]">
          <Baby className="size-7 text-[#285C46]" strokeWidth={1.6} />
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="truncate text-lg font-bold text-[#285C46]">
              {child.name}
            </h3>

            {isActive && (
              <span className="inline-flex items-center gap-1 rounded-full bg-[#D5EACB] px-2.5 py-1 text-[11px] font-semibold text-[#416F49]">
                <CheckCircle2 className="size-3" />
                Aktif
              </span>
            )}
          </div>

          <p className="mt-1 text-xs text-[#789174]">
            {child.ageLabel} · {child.genderLabel}
          </p>
        </div>
      </div>

      <div className="space-y-4 p-5">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="flex items-start gap-2">
            <CalendarDays className="mt-0.5 size-4 shrink-0 text-[#7A9872]" />

            <div>
              <p className="text-xs text-[#8A9B88]">Tanggal Lahir</p>

              <p className="mt-1 text-sm font-semibold text-[#285C46]">
                {formatProfileDate(child.birthDate ?? "")}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-2">
            <Heart className="mt-0.5 size-4 shrink-0 text-[#7A9872]" />

            <div>
              <p className="text-xs text-[#8A9B88]">ASI / Susu</p>

              <p className="mt-1 text-sm font-semibold text-[#285C46]">
                {child.feedingType
                  ? feedingLabels[child.feedingType]
                  : "Belum dilengkapi"}
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-[#EDF1E8] pt-4">
          <div className="mb-2 flex items-center gap-2">
            <ShieldAlert className="size-4 text-[#A87D53]" />

            <p className="text-xs font-semibold text-[#789174]">
              Riwayat Reaksi Alergi yang Dicatat
            </p>
          </div>

          {child.allergies?.length ? (
            <div className="flex flex-wrap gap-2">
              {child.allergies.map((allergy) => (
                <span
                  key={allergy}
                  className="rounded-full bg-[#FFF0E3] px-3 py-1.5 text-xs font-medium text-[#986F49]"
                >
                  {allergy}
                </span>
              ))}
            </div>
          ) : (
            <p className="text-xs text-[#8A9B88]">
              Belum ada bahan yang dicatat.
            </p>
          )}
        </div>

        <div className="flex flex-wrap gap-2 border-t border-[#EDF1E8] pt-4">
          {!isActive && (
            <button
              type="button"
              onClick={onSelect}
              className="inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-xl bg-[#E0ECD6] px-4 text-xs font-semibold text-[#285C46] hover:bg-[#D2E5C8]"
            >
              <CheckCircle2 className="size-4" />
              Jadikan Aktif
            </button>
          )}

          <button
            type="button"
            onClick={onEdit}
            className="inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-xl border border-[#DCE8D5] bg-white px-4 text-xs font-semibold text-[#285C46] hover:bg-[#F0F5EC]"
          >
            <Pencil className="size-4" />
            Edit
          </button>

          <button
            type="button"
            onClick={onDelete}
            className="inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-xl border border-[#F1DAD5] bg-white px-4 text-xs font-semibold text-[#B2685E] hover:bg-[#FFF1EE]"
          >
            <Trash2 className="size-4" />
            Hapus
          </button>
        </div>
      </div>
    </article>
  );
};

export default ChildProfileCard;
