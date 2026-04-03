"use client";

import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { PresetPill, PresetRow } from "@/components/ui/PresetPill";
import { formatCost, formatTime, formatKwh, formatPower } from "@/lib/formatters";
import type { CalculatorInputs, ChargingResults } from "@/types";

interface CompareColumnProps {
  label: string;
  inputs: CalculatorInputs;
  results: ChargingResults | null;
  onUpdate: <K extends keyof CalculatorInputs>(key: K, value: CalculatorInputs[K]) => void;
  isWinnerCost?: boolean;
  isWinnerSpeed?: boolean;
}

const SPEED_PRESETS = [50, 120, 150, 250];
const PRICE_PRESETS = [0.45, 0.59, 0.69, 0.79, 0.89];

export function CompareColumn({
  label,
  inputs,
  results,
  onUpdate,
  isWinnerCost,
  isWinnerSpeed,
}: CompareColumnProps) {
  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center gap-2">
        <span className="text-xs font-semibold text-text-muted uppercase tracking-wider">
          {label}
        </span>
        {isWinnerCost && (
          <span className="px-1.5 py-0.5 bg-emerald-950 text-emerald-400 border border-emerald-900 rounded-full text-xs">
            Cheaper
          </span>
        )}
        {isWinnerSpeed && (
          <span className="px-1.5 py-0.5 bg-accent-muted text-accent border border-accent/20 rounded-full text-xs">
            Faster
          </span>
        )}
      </div>

      <Card className="flex flex-col gap-4">
        {/* Charger speed */}
        <div className="flex flex-col gap-2">
          <Input
            label="Charger speed"
            suffix="kW"
            type="number"
            min={1}
            max={350}
            value={inputs.chargerKw}
            onChange={(e) => onUpdate("chargerKw", parseFloat(e.target.value) || inputs.chargerKw)}
            inputMode="decimal"
          />
          <PresetRow>
            {SPEED_PRESETS.map((kw) => (
              <PresetPill
                key={kw}
                label={`${kw}`}
                active={inputs.chargerKw === kw}
                onClick={() => onUpdate("chargerKw", kw)}
              />
            ))}
          </PresetRow>
        </div>

        {/* Price per kWh */}
        <div className="flex flex-col gap-2">
          <Input
            label="Price / kWh"
            prefix="£"
            type="number"
            min={0.01}
            max={5}
            step={0.01}
            value={inputs.pricePerKwh}
            onChange={(e) => onUpdate("pricePerKwh", parseFloat(e.target.value) || inputs.pricePerKwh)}
            inputMode="decimal"
          />
          <PresetRow>
            {PRICE_PRESETS.map((p) => (
              <PresetPill
                key={p}
                label={`£${p.toFixed(2)}`}
                active={inputs.pricePerKwh === p}
                onClick={() => onUpdate("pricePerKwh", p)}
              />
            ))}
          </PresetRow>
        </div>

        {/* Results */}
        {results ? (
          <div className="grid grid-cols-2 gap-2">
            <div className="p-2.5 bg-surface-2 rounded-xl border border-border">
              <div className="text-xs text-text-muted mb-0.5">Cost</div>
              <div className="text-base font-bold text-accent">{formatCost(results.costGbp)}</div>
            </div>
            <div className="p-2.5 bg-surface-2 rounded-xl border border-border">
              <div className="text-xs text-text-muted mb-0.5">Time</div>
              <div className="text-base font-bold text-text-primary">{formatTime(results.timeMinutes)}</div>
            </div>
            <div className="p-2.5 bg-surface-2 rounded-xl border border-border">
              <div className="text-xs text-text-muted mb-0.5">Energy</div>
              <div className="text-sm font-semibold text-text-primary">{formatKwh(results.energyKwh)}</div>
            </div>
            <div className="p-2.5 bg-surface-2 rounded-xl border border-border">
              <div className="text-xs text-text-muted mb-0.5">Avg power</div>
              <div className="text-sm font-semibold text-text-primary">{formatPower(results.averagePowerKw)}</div>
            </div>
          </div>
        ) : (
          <div className="p-3 bg-surface-2 rounded-xl text-xs text-text-muted text-center">
            Invalid inputs
          </div>
        )}
      </Card>
    </div>
  );
}
