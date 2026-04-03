"use client";

import { Card } from "@/components/ui/Card";
import { Divider } from "@/components/ui/Divider";
import { ChargingModeToggle } from "./ChargingModeToggle";
import { VehicleSelector } from "./VehicleSelector";
import { SocInputs } from "./SocInputs";
import { ChargerInputs } from "./ChargerInputs";
import { PriceInput } from "./PriceInput";
import { BatteryInput } from "./BatteryInput";
import type { CalculatorInputs, VehiclePreset, ChargingMode } from "@/types";

interface CalculatorFormProps {
  inputs: CalculatorInputs;
  vehiclePresets: VehiclePreset[];
  validationError: string | null;
  onUpdate: <K extends keyof CalculatorInputs>(key: K, value: CalculatorInputs[K]) => void;
  onVehicleSelect: (preset: VehiclePreset) => void;
  onManageVehicles?: () => void;
}

export function CalculatorForm({
  inputs,
  vehiclePresets,
  validationError,
  onUpdate,
  onVehicleSelect,
  onManageVehicles,
}: CalculatorFormProps) {
  return (
    <Card className="flex flex-col gap-5">
      {/* Header */}
      <div>
        <h2 className="text-xs font-semibold text-text-muted uppercase tracking-widest mb-1">
          Session Setup
        </h2>
      </div>

      {/* Vehicle + Mode */}
      <div className="flex flex-col gap-4">
        <VehicleSelector
          presets={vehiclePresets}
          selectedId={inputs.vehicleId}
          onSelect={onVehicleSelect}
          onManage={onManageVehicles}
        />
        <ChargingModeToggle
          value={inputs.chargingMode as ChargingMode}
          onChange={(mode) => onUpdate("chargingMode", mode)}
        />
      </div>

      <Divider />

      {/* Battery state of charge */}
      <SocInputs
        currentSoc={inputs.currentSoc}
        targetSoc={inputs.targetSoc}
        onCurrentChange={(v) => onUpdate("currentSoc", v)}
        onTargetChange={(v) => onUpdate("targetSoc", v)}
        validationError={validationError}
      />

      <Divider />

      {/* Charger + Price */}
      <ChargerInputs
        chargerKw={inputs.chargerKw}
        chargingMode={inputs.chargingMode}
        onChange={(v) => onUpdate("chargerKw", v)}
      />
      <PriceInput
        pricePerKwh={inputs.pricePerKwh}
        chargingMode={inputs.chargingMode}
        onChange={(v) => onUpdate("pricePerKwh", v)}
      />

      <Divider />

      {/* Battery capacity */}
      <BatteryInput
        batteryKwh={inputs.batteryKwh}
        onChange={(v) => onUpdate("batteryKwh", v)}
      />

      {/* Validation error */}
      {validationError && (
        <div className="flex items-center gap-2 px-3 py-2 bg-red-950/50 border border-red-900/50 rounded-xl">
          <span className="text-red-400 text-sm">{validationError}</span>
        </div>
      )}
    </Card>
  );
}
