"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Cell,
  ResponsiveContainer,
} from "recharts";
import { formatTime } from "@/lib/formatters";
import type { TimeVsSpeedDataPoint } from "@/types";

interface TimeVsSpeedChartProps {
  data: TimeVsSpeedDataPoint[];
  currentChargerKw: number;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function CustomTooltip({ active, payload }: any) {
  if (active && payload && payload.length) {
    const d: TimeVsSpeedDataPoint = payload[0].payload;
    return (
      <div className="bg-surface border border-border rounded-xl px-3 py-2 shadow-glass">
        <p className="text-xs text-text-muted">{d.label} charger</p>
        <p className="text-sm font-bold text-text-primary">{formatTime(d.timeMinutes)}</p>
        <p className="text-xs text-text-muted">{d.averagePowerKw} kW avg</p>
      </div>
    );
  }
  return null;
}

export function TimeVsSpeedChart({ data, currentChargerKw }: TimeVsSpeedChartProps) {
  if (!data.length) return null;

  return (
    <ResponsiveContainer width="100%" height={180}>
      <BarChart data={data} margin={{ top: 4, right: 8, left: -20, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#1e1e1e" vertical={false} />
        <XAxis
          dataKey="label"
          tick={{ fill: "#71717a", fontSize: 10 }}
          axisLine={false}
          tickLine={false}
        />
        <YAxis
          tickFormatter={(v) => `${v}m`}
          tick={{ fill: "#71717a", fontSize: 10 }}
          axisLine={false}
          tickLine={false}
        />
        <Tooltip content={<CustomTooltip />} cursor={{ fill: "rgba(255,255,255,0.04)" }} />
        <Bar dataKey="timeMinutes" radius={[4, 4, 0, 0]}>
          {data.map((entry) => (
            <Cell
              key={entry.chargerKw}
              fill={entry.chargerKw === currentChargerKw ? "#e82127" : "#2a2a2a"}
            />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}
