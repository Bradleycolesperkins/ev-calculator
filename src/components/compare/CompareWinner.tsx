"use client";

import { Badge } from "@/components/ui/Badge";
import { formatCost, formatTime } from "@/lib/formatters";
import type { ChargingResults } from "@/types";

interface CompareWinnerProps {
  leftResults: ChargingResults | null;
  rightResults: ChargingResults | null;
  leftLabel?: string;
  rightLabel?: string;
}

export function CompareWinner({
  leftResults,
  rightResults,
  leftLabel = "Option A",
  rightLabel = "Option B",
}: CompareWinnerProps) {
  if (!leftResults || !rightResults) return null;

  const cheaperSide =
    leftResults.costGbp < rightResults.costGbp ? "left" :
    rightResults.costGbp < leftResults.costGbp ? "right" : "equal";

  const fasterSide =
    leftResults.timeMinutes < rightResults.timeMinutes ? "left" :
    rightResults.timeMinutes < leftResults.timeMinutes ? "right" : "equal";

  const costDiff = Math.abs(leftResults.costGbp - rightResults.costGbp);
  const timeDiff = Math.abs(leftResults.timeMinutes - rightResults.timeMinutes);

  return (
    <div className="flex flex-col gap-3 p-4 bg-surface-2 rounded-2xl border border-border">
      <span className="text-xs font-semibold text-text-muted uppercase tracking-wider">
        Comparison
      </span>

      <div className="grid grid-cols-2 gap-3">
        {/* Cost comparison */}
        <div className="flex flex-col gap-1.5 p-3 bg-surface rounded-xl border border-border">
          <span className="text-xs text-text-muted">Cheaper</span>
          {cheaperSide === "equal" ? (
            <Badge variant="muted">Same cost</Badge>
          ) : (
            <>
              <span className="text-sm font-bold text-text-primary">
                {cheaperSide === "left" ? leftLabel : rightLabel}
              </span>
              <span className="text-xs text-emerald-400">
                saves {formatCost(costDiff)}
              </span>
            </>
          )}
        </div>

        {/* Speed comparison */}
        <div className="flex flex-col gap-1.5 p-3 bg-surface rounded-xl border border-border">
          <span className="text-xs text-text-muted">Faster</span>
          {fasterSide === "equal" ? (
            <Badge variant="muted">Same time</Badge>
          ) : (
            <>
              <span className="text-sm font-bold text-text-primary">
                {fasterSide === "left" ? leftLabel : rightLabel}
              </span>
              <span className="text-xs text-accent">
                saves {Math.round(timeDiff)} min
              </span>
            </>
          )}
        </div>
      </div>

      {/* Summary */}
      <div className="text-xs text-text-muted leading-relaxed">
        {cheaperSide !== "equal" && fasterSide !== "equal" && cheaperSide !== fasterSide && (
          <span>
            <span className="text-text-secondary font-medium">{cheaperSide === "left" ? leftLabel : rightLabel}</span> is cheaper,
            but <span className="text-text-secondary font-medium">{fasterSide === "left" ? leftLabel : rightLabel}</span> is faster.
            Choose based on your priority.
          </span>
        )}
        {cheaperSide !== "equal" && fasterSide !== "equal" && cheaperSide === fasterSide && (
          <span>
            <span className="text-text-secondary font-medium">{cheaperSide === "left" ? leftLabel : rightLabel}</span> wins on both cost ({formatCost(costDiff)} cheaper) and time ({Math.round(timeDiff)} min faster).
          </span>
        )}
        {cheaperSide === "equal" && fasterSide === "equal" && (
          <span>Both options are equivalent for this session.</span>
        )}
      </div>
    </div>
  );
}
