"use client";

import { formatCost, formatKwh, formatTime, formatPower } from "@/lib/formatters";
import type { ChargingResults } from "@/types";

interface MetricCardProps {
  label: string;
  value: string;
  sub?: string;
  accent?: boolean;
}

function MetricCard({ label, value, sub, accent }: MetricCardProps) {
  return (
    <div className="flex flex-col gap-1 p-4 bg-surface-2 rounded-2xl border border-border">
      <span className="text-xs font-medium text-text-muted uppercase tracking-wider">{label}</span>
      <span className={`text-2xl font-bold tracking-tight ${accent ? "text-accent" : "text-text-primary"}`}>
        {value}
      </span>
      {sub && <span className="text-xs text-text-muted">{sub}</span>}
    </div>
  );
}

interface PrimaryMetricsProps {
  results: ChargingResults;
}

export function PrimaryMetrics({ results }: PrimaryMetricsProps) {
  const { energyKwh, costGbp, timeMinutes, averagePowerKw } = results;

  return (
    <div className="grid grid-cols-2 gap-3">
      <MetricCard
        label="Energy added"
        value={formatKwh(energyKwh)}
        accent={false}
      />
      <MetricCard
        label="Estimated cost"
        value={formatCost(costGbp)}
        accent
      />
      <MetricCard
        label="Estimated time"
        value={formatTime(timeMinutes)}
        sub="typical conditions"
      />
      <MetricCard
        label="Avg charge power"
        value={formatPower(averagePowerKw)}
        sub="after taper"
      />
    </div>
  );
}
