import Link from "next/link";
import { ArrowUpRight, Utensils } from "lucide-react";

const NutritionSummaryHeader = () => {
  return (
    <div className="mb-6 flex items-start justify-between gap-2">
      <div>
        <div className="flex items-center gap-2">
          <Utensils className="size-5 text-[#5D8153]" />
          <h3 className="text-base font-bold text-primary sm:text-lg">
            Asupan Hari Ini
          </h3>
        </div>
        <p className="mt-1 text-xs text-[#7E9279]">
          Berdasarkan makanan yang tercatat
        </p>
      </div>

      <Link
        href="/nutrilog"
        className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-[#4C7954] hover:underline"
      >
        Detail
        <ArrowUpRight className="size-4" />
      </Link>
    </div>
  );
};

export default NutritionSummaryHeader;
