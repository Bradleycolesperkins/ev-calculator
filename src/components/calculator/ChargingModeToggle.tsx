"use client";

import { Toggle } from "@/components/ui/Toggle";
import type { ChargingMode } from "@/types";

interface ChargingModeToggleProps {
  value: ChargingMode;
  onChange: (mode: ChargingMode) => void;
}

export function ChargingModeToggle({ value, onChange }: ChargingModeToggleProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <span className="text-xs font-medium text-text-secondary uppercase tracking-wider">
        Charging Mode
      </span>
      <Toggle
        leftLabel="Public DC"
        rightLabel="Home AC"
        leftIcon="⚡"
        rightIcon="🏠"
        value={value === "public" ? "left" : "right"}
        onChange={(v) => onChange(v === "left" ? "public" : "home")}
      />
    </div>
  );
}
