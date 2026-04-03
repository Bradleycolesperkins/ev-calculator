"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ReferenceLine,
  ResponsiveContainer,
} from "recharts";
import type { CostVsPriceDataPoint } from "@/types";

interface CostVsPriceChartProps {
  data: CostVsPriceDataPoint[];
  currentPrice: number;
  energyKwh: number;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function CustomTooltip({ active, payload, label }: any) {
  if (active && payload && payload.length) {
    return (
      <div className="bg-surface border border-border rounded-xl px-3 py-2 shadow-glass">
        <p className="text-xs text-text-muted">£{Number(label).toFixed(2)}/kWh</p>
        <p className="text-sm font-bold text-accent">£{payload[0].value.toFixed(2)}</p>
      </div>
    );
  }
  return null;
}

export function CostVsPriceChart({ data, currentPrice, energyKwh }: CostVsPriceChartProps) {
  if (!data.length) return null;
  void energyKwh;

  return (
    <ResponsiveContainer width="100%" height={180}>
      <LineChart data={data} margin={{ top: 4, right: 8, left: -20, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#1e1e1e" vertical={false} />
        <XAxis
          dataKey="pricePerKwh"
          tickFormatter={(v) => `£${v.toFixed(2)}`}
          tick={{ fill: "#71717a", fontSize: 10 }}
          axisLine={false}
          tickLine={false}
          interval="preserveStartEnd"
        />
        <YAxis
          dataKey="costGbp"
          tickFormatter={(v) => `£${v.toFixed(0)}`}
          tick={{ fill: "#71717a", fontSize: 10 }}
          axisLine={false}
          tickLine={false}
        />
        <Tooltip content={<CustomTooltip />} />
        <ReferenceLine
          x={Math.round(currentPrice * 100) / 100}
          stroke="#e82127"
          strokeDasharray="4 4"
          strokeOpacity={0.6}
        />
        <Line
          type="monotone"
          dataKey="costGbp"
          stroke="#e82127"
          strokeWidth={2}
          dot={false}
          activeDot={{ r: 4, fill: "#e82127", stroke: "#0a0a0a", strokeWidth: 2 }}
        />
      </LineChart>
    </ResponsiveContainer>
  );
}
