"use client";

import { Input } from "@/components/ui/Input";

interface BatteryInputProps {
  batteryKwh: number;
  onChange: (value: number) => void;
}

export function BatteryInput({ batteryKwh, onChange }: BatteryInputProps) {
  const handleChange = (raw: string) => {
    const val = parseFloat(raw);
    if (!isNaN(val) && val > 0) onChange(val);
  };

  return (
    <Input
      label="Battery capacity"
      suffix="kWh"
      type="number"
      min={10}
      max={200}
      step={0.1}
      value={batteryKwh}
      onChange={(e) => handleChange(e.target.value)}
      inputMode="decimal"
      hint="Usable battery capacity"
    />
  );
}
