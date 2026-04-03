"use client";

import { useCalculator } from "@/hooks/useCalculator";
import { CompareColumn } from "./CompareColumn";
import { CompareWinner } from "./CompareWinner";
import { Input } from "@/components/ui/Input";
import { PresetPill, PresetRow } from "@/components/ui/PresetPill";

const TARGET_PRESETS = [60, 70, 80, 90, 100];

export function CompareLayout() {
  const left = useCalculator({ chargerKw: 150, pricePerKwh: 0.79 });
  const right = useCalculator({ chargerKw: 120, pricePerKwh: 0.89 });

  // Sync SoC and battery between columns
  const handleCurrentSoc = (v: number) => {
    left.updateInput("currentSoc", v);
    right.updateInput("currentSoc", v);
  };
  const handleTargetSoc = (v: number) => {
    left.updateInput("targetSoc", v);
    right.updateInput("targetSoc", v);
  };

  const leftResults = left.results;
  const rightResults = right.results;

  const cheaperSide =
    leftResults && rightResults
      ? leftResults.costGbp < rightResults.costGbp ? "left"
        : rightResults.costGbp < leftResults.costGbp ? "right" : "equal"
      : null;

  const fasterSide =
    leftResults && rightResults
      ? leftResults.timeMinutes < rightResults.timeMinutes ? "left"
        : rightResults.timeMinutes < leftResults.timeMinutes ? "right" : "equal"
      : null;

  return (
    <div className="flex flex-col gap-5">
      {/* Shared SoC inputs */}
      <div className="flex flex-col gap-3 p-4 bg-surface border border-border rounded-2xl">
        <span className="text-xs font-semibold text-text-muted uppercase tracking-wider">
          Shared session settings
        </span>
        <div className="grid grid-cols-2 gap-3">
          <Input
            label="Current %"
            suffix="%"
            type="number"
            min={0}
            max={100}
            value={left.inputs.currentSoc}
            onChange={(e) => handleCurrentSoc(parseInt(e.target.value) || 0)}
            inputMode="numeric"
          />
          <Input
            label="Target %"
            suffix="%"
            type="number"
            min={0}
            max={100}
            value={left.inputs.targetSoc}
            onChange={(e) => handleTargetSoc(parseInt(e.target.value) || 0)}
            inputMode="numeric"
          />
        </div>
        <PresetRow label="Quick targets">
          {TARGET_PRESETS.map((pct) => (
            <PresetPill
              key={pct}
              label={`${pct}%`}
              active={left.inputs.targetSoc === pct}
              onClick={() => handleTargetSoc(pct)}
            />
          ))}
        </PresetRow>
      </div>

      {/* Two columns */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <CompareColumn
          label="Option A"
          inputs={left.inputs}
          results={leftResults}
          onUpdate={left.updateInput}
          isWinnerCost={cheaperSide === "left"}
          isWinnerSpeed={fasterSide === "left"}
        />
        <CompareColumn
          label="Option B"
          inputs={right.inputs}
          results={rightResults}
          onUpdate={right.updateInput}
          isWinnerCost={cheaperSide === "right"}
          isWinnerSpeed={fasterSide === "right"}
        />
      </div>

      {/* Winner summary */}
      <CompareWinner
        leftResults={leftResults}
        rightResults={rightResults}
        leftLabel="Option A"
        rightLabel="Option B"
      />
    </div>
  );
}
