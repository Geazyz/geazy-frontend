"use client";

import { useMemo, useState } from "react";
import { Activity, ChartNoAxesCombined } from "lucide-react";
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
import type { GrowthMetric } from "@/features/growth/types/type";

const metricConfig = {
  weightKg: {
    label: "Berat Badan",
    unit: "kg",
    color: "#5D8153",
    padding: 0.5,
  },
  lengthCm: {
    label: "Panjang Badan",
    unit: "cm",
    color: "#D7A85F",
    padding: 2,
  },
};

const GrowthTrendChart = () => {
  const [metric, setMetric] = useState<GrowthMetric>("weightKg");

  const { selectedChild, measurements } = useGrowthData();

  const chartData = useMemo(() => [...measurements].reverse(), [measurements]);

  const config = metricConfig[metric];

  return (
    <section className="min-w-0 rounded-[24px] border border-[#E6ECE2] bg-white p-5 shadow-[0_3px_12px_rgba(30,70,45,0.03)] sm:p-6">
      <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
        <div>
          <div className="flex items-center gap-2">
            <ChartNoAxesCombined className="size-5 text-[#5D8153]" />

            <h2 className="text-primary text-lg font-bold">
              Grafik Pertumbuhan
            </h2>
          </div>

          <p className="mt-1 text-xs text-[#829580]">
            Riwayat perkembangan {selectedChild?.nickname}
          </p>
        </div>

        <div
          role="group"
          aria-label="Parameter grafik"
          className="flex w-full gap-1 rounded-xl bg-[#F2F6EE] p-1 sm:w-auto"
        >
          {(
            [
              ["weightKg", "Berat"],
              ["lengthCm", "Panjang"],
            ] as const
          ).map(([value, label]) => (
            <button
              key={value}
              type="button"
              aria-pressed={metric === value}
              onClick={() => setMetric(value)}
              className={`flex-1 cursor-pointer rounded-lg px-4 py-2 text-xs font-semibold transition-colors sm:flex-none ${
                metric === value
                  ? "text-primary bg-white shadow-sm"
                  : "hover:text-primary text-[#829580]"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {chartData.length > 0 ? (
        <>
          <div
            className="h-70 w-full min-w-0 sm:h-80"
            role="img"
            aria-label={`Grafik ${config.label.toLowerCase()} ${selectedChild?.nickname}`}
          >
            <ResponsiveContainer width="100%" height="100%">
              <LineChart
                data={chartData}
                margin={{
                  top: 12,
                  right: 16,
                  left: -15,
                  bottom: 5,
                }}
              >
                <CartesianGrid
                  vertical={false}
                  stroke="#E8EEE4"
                  strokeDasharray="4 4"
                />

                <XAxis
                  dataKey="measuredAt"
                  axisLine={false}
                  tickLine={false}
                  tick={{
                    fontSize: 11,
                    fill: "#829580",
                  }}
                  tickFormatter={formatGrowthShortDate}
                  dy={10}
                />

                <YAxis
                  axisLine={false}
                  tickLine={false}
                  width={48}
                  tick={{
                    fontSize: 11,
                    fill: "#829580",
                  }}
                  domain={[
                    (dataMin: number) => Math.max(0, dataMin - config.padding),
                    (dataMax: number) => dataMax + config.padding,
                  ]}
                />

                <Tooltip
                  labelFormatter={(label) => formatGrowthDate(String(label))}
                  formatter={(value) =>
                    `${formatGrowthNumber(Number(value))} ${config.unit}`
                  }
                  contentStyle={{
                    border: "1px solid #E2EADC",
                    borderRadius: 12,
                    backgroundColor: "#FFFFFF",
                    color: "#285C46",
                    fontSize: 12,
                  }}
                />

                <Line
                  key={metric}
                  type="monotone"
                  dataKey={metric}
                  name={config.label}
                  stroke={config.color}
                  strokeWidth={3}
                  dot={{
                    r: 4,
                    fill: "#FFFFFF",
                    stroke: config.color,
                    strokeWidth: 2,
                  }}
                  activeDot={{
                    r: 6,
                  }}
                  isAnimationActive
                  animationDuration={650}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="mt-4 flex items-center gap-2 border-t border-[#EFF2EC] pt-4 text-xs text-[#789174]">
            <Activity className="size-4 shrink-0" />

            <span>
              {chartData.length} pengukuran tercatat · Satuan {config.unit}
            </span>
          </div>
        </>
      ) : (
        <div className="flex min-h-70 flex-col items-center justify-center gap-3 rounded-xl bg-[#F7F9F4] px-6 text-center">
          <ChartNoAxesCombined className="size-10 text-[#A8C5A1]" />

          <p className="text-sm font-medium text-[#5D8153]">
            Belum ada data pertumbuhan.
          </p>

          <p className="text-xs text-[#8A9B88]">
            Tambahkan pengukuran pertama untuk menampilkan grafik.
          </p>
        </div>
      )}

      <p className="mt-4 text-xs leading-5 text-[#8A9B88]">
        Grafik menunjukkan perubahan hasil pengukuran dari waktu ke waktu, bukan
        kurva referensi WHO.
      </p>
    </section>
  );
};

export default GrowthTrendChart;
