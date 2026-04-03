"use client";

import { formatTime, formatPower } from "@/lib/formatters";
import type { VarianceResult } from "@/types";

interface VarianceRowProps {
  variance: VarianceResult;
}

export function VarianceRow({ variance }: VarianceRowProps) {
  const cases = [
    {
      key: "best",
      label: "Best case",
      desc: "Warm battery, low SoC",
      data: variance.best,
      color: "text-emerald-400",
      bg: "bg-emerald-950/40 border-emerald-900/40",
    },
    {
      key: "typical",
      label: "Typical",
      desc: "Normal conditions",
      data: variance.typical,
      color: "text-text-primary",
      bg: "bg-surface-2 border-border",
    },
    {
      key: "worst",
      label: "Worst case",
      desc: "Cold, high SoC",
      data: variance.worst,
      color: "text-amber-400",
      bg: "bg-amber-950/30 border-amber-900/30",
    },
  ] as const;

  return (
    <div className="flex flex-col gap-2">
      <span className="text-xs font-medium text-text-muted uppercase tracking-wider">
        Time estimate range
      </span>
      <div className="grid grid-cols-3 gap-2">
        {cases.map(({ key, label, desc, data, color, bg }) => (
          <div
            key={key}
            className={`flex flex-col gap-1 p-3 rounded-xl border ${bg}`}
          >
            <span className="text-xs text-text-muted">{label}</span>
            <span className={`text-base font-bold ${color}`}>
              {formatTime(data.timeMinutes)}
            </span>
            <span className="text-xs text-text-muted leading-tight">
              {formatPower(data.averagePowerKw)} avg
            </span>
          </div>
        ))}
      </div>
      <p className="text-xs text-text-muted leading-relaxed">
        Time varies with battery temperature, state of charge, and charger load. Cost is fixed — only time changes.
      </p>
    </div>
  );
}
