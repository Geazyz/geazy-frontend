"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { ChartColumnIncreasing } from "lucide-react";
import { formatNutritionNumber } from "@/features/nutrilog/utils/nutrilog.utils";
import type { NutritionTrendPoint } from "@/features/nutrilog/types/type";

interface NutrilogTrendChartProps {
  data: NutritionTrendPoint[];
}

const NutrilogTrendChart = ({ data }: NutrilogTrendChartProps) => {
  return (
    <section className="min-w-0 rounded-[24px] border border-[#E6ECE2] bg-white p-5 shadow-[0_3px_12px_rgba(30,70,45,0.03)] sm:p-6">
      <div className="mb-6">
        <div className="flex items-center gap-2">
          <ChartColumnIncreasing className="size-5 text-[#5D8153]" />

          <h2 className="text-lg font-bold text-[#285C46]">
            Tren Asupan Energi
          </h2>
        </div>

        <p className="mt-1 text-xs text-[#829580]">
          Ringkasan energi makanan yang tercatat selama 7 hari.
        </p>
      </div>

      {data.length > 0 ? (
        <div
          role="img"
          aria-label="Grafik energi makanan yang tercatat dalam tujuh hari"
          className="h-64 w-full min-w-0 sm:h-72"
        >
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={data}
              margin={{
                top: 10,
                right: 10,
                left: -15,
                bottom: 0,
              }}
            >
              <CartesianGrid
                vertical={false}
                stroke="#E8EEE4"
                strokeDasharray="4 4"
              />

              <XAxis
                dataKey="label"
                axisLine={false}
                tickLine={false}
                tick={{
                  fontSize: 11,
                  fill: "#829580",
                }}
                dy={10}
              />

              <YAxis
                axisLine={false}
                tickLine={false}
                tick={{
                  fontSize: 11,
                  fill: "#829580",
                }}
                width={48}
              />

              <Tooltip
                formatter={(value) => [
                  `${formatNutritionNumber(Number(value))} kkal`,
                  "Energi tercatat",
                ]}
                contentStyle={{
                  backgroundColor: "#FFFFFF",
                  border: "1px solid #E2EADC",
                  borderRadius: 12,
                  color: "#285C46",
                  fontSize: 12,
                }}
              />

              <Bar
                dataKey="energyKcal"
                name="Energi"
                fill="#7FA36D"
                radius={[8, 8, 0, 0]}
                maxBarSize={50}
                isAnimationActive
                animationDuration={650}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      ) : (
        <div className="flex min-h-64 items-center justify-center rounded-xl bg-[#F7F9F4] text-center text-sm text-[#789174]">
          Memuat periode pengamatan...
        </div>
      )}

      <p className="mt-4 text-xs leading-5 text-[#899A85]">
        Grafik memakai hingga 30 catatan terbaru. Tanggal dengan riwayat yang
        belum lengkap ditampilkan tanpa nilai.
      </p>
    </section>
  );
};

export default NutrilogTrendChart;
