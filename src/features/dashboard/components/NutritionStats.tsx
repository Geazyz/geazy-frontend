import { formatNutritionNumber } from "@/features/nutrilog/utils/nutrilog.utils";
import {
  nutritionStats,
  NutritionStatsProps,
} from "@/features/dashboard/types/type";

const NutritionStats = ({ totals }: NutritionStatsProps) => {
  return (
    <div className="space-y-4">
      {nutritionStats.map((stat) => {
        const Icon = stat.icon;
        const value = totals[stat.key];

        return (
          <div
            key={stat.key}
            className="flex items-center justify-between gap-3"
          >
            <div className="flex items-center gap-3">
              <div className="flex size-9 items-center justify-center rounded-xl bg-[#F0F5EC]">
                <Icon className="size-4 text-[#5D8153]" />
              </div>
              <span className="text-sm font-medium text-[#5D8153]">
                {stat.label}
              </span>
            </div>

            <span className="text-sm font-bold text-primary tabular-nums">
              {formatNutritionNumber(value)}{" "}
              <span className="font-normal text-[#829580]">{stat.unit}</span>
            </span>
          </div>
        );
      })}
    </div>
  );
};

export default NutritionStats;
