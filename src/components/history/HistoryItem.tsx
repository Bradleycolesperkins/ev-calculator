"use client";

import { Button } from "@/components/ui/Button";
import { formatCost, formatTime, formatRelativeTime } from "@/lib/formatters";
import type { SessionRecord } from "@/types";

interface HistoryItemProps {
  session: SessionRecord;
  onDelete: () => void;
  onReRun: () => void;
}

export function HistoryItem({ session, onDelete, onReRun }: HistoryItemProps) {
  const { inputs, results, vehicleName, savedAt } = session;

  return (
    <div className="flex flex-col gap-2 p-3 bg-surface-2 rounded-xl border border-border hover:border-border/80 transition-colors">
      <div className="flex items-start justify-between gap-2">
        <div className="flex flex-col gap-0.5 min-w-0">
          <span className="text-sm font-medium text-text-primary truncate">{vehicleName}</span>
          <span className="text-xs text-text-muted">{formatRelativeTime(savedAt)}</span>
        </div>
        <div className="flex gap-1 flex-shrink-0">
          <Button variant="ghost" size="sm" onClick={onReRun}>
            Re-run
          </Button>
          <Button variant="ghost" size="sm" onClick={onDelete} className="text-red-400 hover:text-red-300">
            ✕
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2">
        <div className="flex flex-col gap-0.5">
          <span className="text-xs text-text-muted">Charge</span>
          <span className="text-xs font-medium text-text-secondary">
            {inputs.currentSoc}% → {inputs.targetSoc}%
          </span>
        </div>
        <div className="flex flex-col gap-0.5">
          <span className="text-xs text-text-muted">Cost</span>
          <span className="text-xs font-medium text-accent">{formatCost(results.costGbp)}</span>
        </div>
        <div className="flex flex-col gap-0.5">
          <span className="text-xs text-text-muted">Time</span>
          <span className="text-xs font-medium text-text-secondary">
            {formatTime(results.timeMinutes)}
          </span>
        </div>
      </div>

      <div className="flex items-center gap-2 text-xs text-text-muted">
        <span>{inputs.chargerKw} kW charger</span>
        <span>·</span>
        <span>£{inputs.pricePerKwh.toFixed(2)}/kWh</span>
        <span>·</span>
        <span>{results.energyKwh.toFixed(1)} kWh</span>
      </div>
    </div>
  );
}
