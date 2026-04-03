"use client";

import { Input } from "@/components/ui/Input";
import { PresetPill, PresetRow } from "@/components/ui/PresetPill";
import type { ChargingMode } from "@/types";

const PUBLIC_SPEED_PRESETS = [50, 120, 150, 250];
const HOME_SPEED_PRESETS = [3.6, 7.4, 11, 22];

interface ChargerInputsProps {
  chargerKw: number;
  chargingMode: ChargingMode;
  onChange: (value: number) => void;
}

export function ChargerInputs({ chargerKw, chargingMode, onChange }: ChargerInputsProps) {
  const presets = chargingMode === "home" ? HOME_SPEED_PRESETS : PUBLIC_SPEED_PRESETS;

  const handleChange = (raw: string) => {
    const val = parseFloat(raw);
    if (!isNaN(val) && val > 0) onChange(val);
  };

  return (
    <div className="flex flex-col gap-3">
      <Input
        label="Charger speed"
        suffix="kW"
        type="number"
        min={1}
        max={350}
        step={0.1}
        value={chargerKw}
        onChange={(e) => handleChange(e.target.value)}
        inputMode="decimal"
        hint={chargingMode === "home" ? "Typical home: 7–22 kW" : "Typical rapid: 50–250 kW"}
      />
      <PresetRow label="Quick speeds">
        {presets.map((kw) => (
          <PresetPill
            key={kw}
            label={`${kw} kW`}
            active={chargerKw === kw}
            onClick={() => onChange(kw)}
          />
        ))}
      </PresetRow>
    </div>
  );
}
