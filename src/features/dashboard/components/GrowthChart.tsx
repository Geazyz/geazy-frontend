"use client";

import Link from "next/link";
import { ArrowUpRight, ChartNoAxesCombined } from "lucide-react";
import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { useGrowthData } from "@/features/growth/hooks/useGrowthData";
import {
  formatGrowthDate,
  formatGrowthNumber,
  formatGrowthShortDate,
} from "@/features/growth/utils/growth.utils";

const GrowthChart = () => {
  const { selectedChild, measurements } = useGrowthData();

  const chartData = [...measurements].reverse();

  return (
    <section className="min-w-0 rounded-[24px] border border-[#E8EDE4] bg-white p-5 shadow-[0_3px_12px_rgba(30,70,45,0.03)] sm:p-6">
      <div className="mb-5 flex items-start justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <ChartNoAxesCombined className="size-5 text-[#5D8153]" />

            <h3 className="text-primary text-base font-bold sm:text-lg">
              Tren Pertumbuhan
            </h3>
          </div>

          <p className="mt-1 text-xs text-[#7E9279]">
            Riwayat berat badan {selectedChild?.name}
          </p>
        </div>

        <Link
          href="/growth"
          className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-[#4C7954] hover:underline"
        >
          Lihat detail
          <ArrowUpRight className="size-4" />
        </Link>
      </div>

      {chartData.length > 0 ? (
        <div className="h-60 w-full min-w-0 sm:h-64">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart
              data={chartData}
              margin={{
                top: 10,
                right: 12,
                left: -20,
                bottom: 0,
              }}
            >
              <CartesianGrid
                vertical={false}
                stroke="#ECF0E8"
                strokeDasharray="4 4"
              />

              <XAxis
                dataKey="measuredAt"
                tickFormatter={formatGrowthShortDate}
                axisLine={false}
                tickLine={false}
                tick={{
                  fill: "#869783",
                  fontSize: 11,
                }}
                dy={9}
              />

              <YAxis
                axisLine={false}
                tickLine={false}
                tick={{
                  fill: "#869783",
                  fontSize: 11,
                }}
                domain={["dataMin - 0.5", "dataMax + 0.5"]}
              />

              <Tooltip
                labelFormatter={(label) => formatGrowthDate(String(label))}
                formatter={(value) => `${formatGrowthNumber(Number(value))} kg`}
                contentStyle={{
                  borderRadius: 12,
                  borderColor: "#E1EAD9",
                  fontSize: 12,
                }}
              />

              <Line
                type="monotone"
                dataKey="weightKg"
                name="Berat badan"
                stroke="#5D8153"
                strokeWidth={3}
                dot={{
                  r: 4,
                  fill: "#FFFFFF",
                  strokeWidth: 2,
                  stroke: "#5D8153",
                }}
                activeDot={{ r: 6 }}
                isAnimationActive={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      ) : (
        <div className="flex min-h-60 items-center justify-center rounded-xl bg-[#F7F8F3] text-center text-sm text-[#789174]">
          Belum ada riwayat pengukuran.
        </div>
      )}

      <p className="mt-4 text-xs leading-5 text-[#899A85]">
        Tren pengukuran, bukan penilaian status gizi WHO.
      </p>
    </section>
  );
};

export default GrowthChart;
