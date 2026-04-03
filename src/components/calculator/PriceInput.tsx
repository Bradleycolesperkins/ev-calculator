"use client";

import { Input } from "@/components/ui/Input";
import { PresetPill, PresetRow } from "@/components/ui/PresetPill";
import type { ChargingMode } from "@/types";

const PUBLIC_PRICE_PRESETS = [0.45, 0.59, 0.69, 0.79, 0.89];
const HOME_PRICE_PRESETS = [0.07, 0.15, 0.24, 0.29];

interface PriceInputProps {
  pricePerKwh: number;
  chargingMode: ChargingMode;
  onChange: (value: number) => void;
}

export function PriceInput({ pricePerKwh, chargingMode, onChange }: PriceInputProps) {
  const presets = chargingMode === "home" ? HOME_PRICE_PRESETS : PUBLIC_PRICE_PRESETS;

  const handleChange = (raw: string) => {
    const val = parseFloat(raw);
    if (!isNaN(val) && val > 0) onChange(val);
  };

  return (
    <div className="flex flex-col gap-3">
      <Input
        label="Price per kWh"
        prefix="£"
        type="number"
        min={0.01}
        max={5}
        step={0.01}
        value={pricePerKwh}
        onChange={(e) => handleChange(e.target.value)}
        inputMode="decimal"
        hint={chargingMode === "home" ? "Typical home rate: 7–29p/kWh" : "Typical public: 45–89p/kWh"}
      />
      <PresetRow label="Quick prices">
        {presets.map((price) => (
          <PresetPill
            key={price}
            label={`£${price.toFixed(2)}`}
            active={pricePerKwh === price}
            onClick={() => onChange(price)}
          />
        ))}
      </PresetRow>
    </div>
  );
}
