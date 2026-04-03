"use client";

import {
  BarChart,
  Bar,
  XAxis,
  Tooltip,
  Cell,
  ResponsiveContainer,
} from "recharts";
import type { SessionBreakdownDataPoint } from "@/types";

interface SessionBreakdownChartProps {
  data: SessionBreakdownDataPoint[];
  batteryKwh: number;
}

const COLORS = {
  "Already charged": "#2a2a2a",
  "Adding now": "#e82127",
  "Remaining": "#161616",
};

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function CustomTooltip({ active, payload }: any) {
  if (active && payload && payload.length) {
    const d: SessionBreakdownDataPoint = payload[0].payload;
    return (
      <div className="bg-surface border border-border rounded-xl px-3 py-2 shadow-glass">
        <p className="text-xs text-text-muted">{d.name}</p>
        <p className="text-sm font-bold text-text-primary">{d.value}%</p>
        <p className="text-xs text-text-muted">{d.kwh} kWh</p>
      </div>
    );
  }
  return null;
}

export function SessionBreakdownChart({ data, batteryKwh }: SessionBreakdownChartProps) {
  void batteryKwh;

  // Horizontal stacked bar — single data point with multiple keys
  const stackedData = [
    data.reduce((acc, item) => {
      acc[item.name] = item.value;
      return acc;
    }, {} as Record<string, number>),
  ];

  return (
    <div className="flex flex-col gap-3">
      {/* Visual bar */}
      <div className="relative h-8 rounded-xl overflow-hidden flex">
        {data.map((item) => (
          <div
            key={item.name}
            className="h-full transition-all duration-300"
            style={{
              width: `${item.value}%`,
              backgroundColor: COLORS[item.name as keyof typeof COLORS] ?? "#2a2a2a",
            }}
          />
        ))}
      </div>

      {/* Legend */}
      <div className="flex items-center gap-4 flex-wrap">
        {data.map((item) => (
          <div key={item.name} className="flex items-center gap-1.5">
            <div
              className="w-2.5 h-2.5 rounded-sm flex-shrink-0"
              style={{ backgroundColor: COLORS[item.name as keyof typeof COLORS] ?? "#2a2a2a",
                border: item.name === "Remaining" ? "1px solid #2a2a2a" : "none"
              }}
            />
            <span className="text-xs text-text-muted">
              {item.name}: <span className="text-text-secondary font-medium">{item.value}%</span>
              {" "}({item.kwh} kWh)
            </span>
          </div>
        ))}
      </div>

      {/* Recharts version for tooltip interactivity */}
      <div className="sr-only">
        <ResponsiveContainer width="100%" height={40}>
          <BarChart data={stackedData} layout="vertical" margin={{ top: 0, right: 0, left: 0, bottom: 0 }}>
            <XAxis type="number" domain={[0, 100]} hide />
            <Tooltip content={<CustomTooltip />} />
            {data.map((item) => (
              <Bar key={item.name} dataKey={item.name} stackId="battery" radius={0}>
                <Cell fill={COLORS[item.name as keyof typeof COLORS] ?? "#2a2a2a"} />
              </Bar>
            ))}
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
