"use client";

import { CalendarDays, ClipboardList, Pencil, Trash2 } from "lucide-react";
import { toast } from "@/shared/components/ui/toast";
import { useGrowthData } from "@/features/growth/hooks/useGrowthData";
import type { GrowthMeasurement } from "@/features/growth/types/type";
import { useDeleteGrowthRecordMutation } from "@/shared/repository/growth/query";
import {
  formatGrowthDate,
  formatGrowthNumber,
} from "@/features/growth/utils/growth.utils";

const GrowthHistory = ({
  onEdit,
  editing,
}: {
  onEdit: (record: GrowthMeasurement) => void;
  editing: boolean;
}) => {
  const { measurements, selectedChild, records } = useGrowthData();
  const remove = useDeleteGrowthRecordMutation();
  const disclaimer = records.data?.find(
    (record) => record.disclaimer,
  )?.disclaimer;

  const handleDelete = (id: string) => {
    if (!selectedChild || remove.isPending || editing) return;
    const confirmed = window.confirm("Hapus catatan pengukuran ini?");

    if (!confirmed) return;

    remove.mutate(
      { childId: selectedChild.id, recordId: id },
      {
        onSuccess: () =>
          toast.add({ title: "Pengukuran berhasil dihapus", type: "success" }),
      },
    );
  };

  const actions = (measurement: GrowthMeasurement) => {
    const date = formatGrowthDate(measurement.measuredAt);
    const disabled = editing || remove.isPending;

    return (
      <div className="inline-flex gap-1">
        <button
          type="button"
          aria-label={`Edit pengukuran ${date}`}
          disabled={disabled}
          onClick={() => onEdit(measurement)}
          className="text-primary inline-flex size-8 items-center justify-center rounded-lg hover:bg-[#EDF4E7] disabled:opacity-50"
        >
          <Pencil className="size-4" />
        </button>
        <button
          type="button"
          aria-label={`Hapus pengukuran ${date}`}
          disabled={disabled}
          onClick={() => handleDelete(measurement.id)}
          className="inline-flex size-8 items-center justify-center rounded-lg text-[#C57B6C] hover:bg-[#FBEDEA] disabled:opacity-50"
        >
          <Trash2 className="size-4" />
        </button>
      </div>
    );
  };

  return (
    <section className="overflow-hidden rounded-[24px] border border-[#E6ECE2] bg-white shadow-[0_3px_12px_rgba(30,70,45,0.03)]">
      <div className="flex items-center justify-between gap-3 p-5 sm:p-6">
        <div>
          <div className="flex items-center gap-2">
            <ClipboardList className="size-5 text-[#5D8153]" />

            <h2 className="text-primary text-lg font-bold">
              Riwayat Pengukuran
            </h2>
          </div>

          <p className="mt-1 text-xs text-[#829580]">
            Semua hasil pengukuran yang telah dicatat.
          </p>
        </div>

        <span className="rounded-full bg-[#EDF4E7] px-3 py-1.5 text-xs font-semibold text-[#5D8153]">
          {measurements.length} catatan
        </span>
      </div>

      {remove.isError && (
        <p role="alert" className="text-destructive px-5 pb-4 text-sm">
          Gagal menghapus pengukuran. Silakan coba lagi.
        </p>
      )}

      {measurements.length === 0 ? (
        <div className="border-t border-[#EDF1EA] px-6 py-14 text-center">
          <CalendarDays className="mx-auto mb-3 size-9 text-[#A8C5A1]" />

          <p className="text-sm font-medium text-[#5D8153]">
            Belum ada riwayat pengukuran.
          </p>
        </div>
      ) : (
        <>
          <div className="space-y-3 border-t border-[#EDF1EA] p-4 sm:hidden">
            {measurements.map((measurement) => (
              <article
                key={measurement.id}
                className="rounded-2xl border border-[#E6ECE2] bg-[#FBFCF9] p-4"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <CalendarDays className="size-4 text-[#5D8153]" />

                    <h3 className="text-primary text-sm font-bold">
                      {formatGrowthDate(measurement.measuredAt)}
                    </h3>
                  </div>

                  {actions(measurement)}
                </div>

                <div className="mt-4 grid grid-cols-2 gap-3">
                  <div>
                    <p className="text-xs text-[#8A9B88]">Berat Badan</p>

                    <p className="text-primary mt-1 font-bold">
                      {formatGrowthNumber(measurement.weightKg)} kg
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-[#8A9B88]">Panjang Badan</p>

                    <p className="text-primary mt-1 font-bold">
                      {formatGrowthNumber(measurement.lengthCm)} cm
                    </p>
                  </div>
                </div>

                {measurement.summary && (
                  <p className="mt-3 border-t border-[#E6ECE2] pt-3 text-xs leading-5 text-[#789174]">
                    {measurement.summary}
                  </p>
                )}
              </article>
            ))}
          </div>

          <div className="hidden overflow-x-auto border-t border-[#EDF1EA] sm:block">
            <table className="w-full text-left text-sm">
              <thead className="bg-[#F7F9F4]">
                <tr className="text-xs text-[#779075]">
                  <th className="px-6 py-4 font-semibold">Tanggal</th>

                  <th className="px-6 py-4 font-semibold">Berat Badan</th>

                  <th className="px-6 py-4 font-semibold">Panjang Badan</th>

                  <th className="px-6 py-4 font-semibold">Ringkasan</th>

                  <th className="px-6 py-4 text-right font-semibold">Aksi</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-[#EDF1EA]">
                {measurements.map((measurement) => (
                  <tr
                    key={measurement.id}
                    className="transition-colors hover:bg-[#FAFCF8]"
                  >
                    <td className="px-6 py-4 font-semibold whitespace-nowrap text-[#285C46]">
                      {formatGrowthDate(measurement.measuredAt)}
                    </td>

                    <td className="px-6 py-4 whitespace-nowrap text-[#5D8153]">
                      {formatGrowthNumber(measurement.weightKg)} kg
                    </td>

                    <td className="px-6 py-4 whitespace-nowrap text-[#5D8153]">
                      {formatGrowthNumber(measurement.lengthCm)} cm
                    </td>

                    <td className="px-6 py-4 text-[#829580]">
                      {measurement.summary || "—"}
                    </td>

                    <td className="px-6 py-4 text-right">
                      {actions(measurement)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
      {disclaimer && (
        <p className="border-t border-[#EDF1EA] px-5 py-4 text-xs text-[#6E866A]">
          {disclaimer}
        </p>
      )}
    </section>
  );
};

export default GrowthHistory;
