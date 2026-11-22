import { Utensils } from "lucide-react";
import { NutritionEntryCountProps } from "@/features/dashboard/types/type";

const NutritionEntryCount = ({ count }: NutritionEntryCountProps) => {
  return (
    <div className="mb-5 flex items-center justify-between rounded-xl bg-[#EAF3E5] p-4">
      <div>
        <p className="text-xs text-[#789174]">Total catatan makanan</p>
        <p className="mt-1 text-xl font-bold text-primary">{count}</p>
      </div>
      <div className="flex size-11 items-center justify-center rounded-xl bg-white">
        <Utensils className="size-5 text-[#5D8153]" />
      </div>
    </div>
  );
};

export default NutritionEntryCount;
