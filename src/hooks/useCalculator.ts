"use client";

import { useState, useMemo, useCallback } from "react";
import {
  calculateSession,
  generateCostVsPriceData,
  generateTimeVsSpeedData,
  generateSessionBreakdownData,
} from "@/lib/calculations";
import { DEFAULT_VEHICLE } from "@/lib/vehicleDefaults";
import type {
  CalculatorInputs,
  ChargingResults,
  VehiclePreset,
  CostVsPriceDataPoint,
  TimeVsSpeedDataPoint,
  SessionBreakdownDataPoint,
} from "@/types";

const DEFAULT_INPUTS: CalculatorInputs = {
  currentSoc: 20,
  targetSoc: 80,
  chargerKw: 150,
  pricePerKwh: 0.59,
  batteryKwh: DEFAULT_VEHICLE.batteryKwh,
  chargingMode: "public",
  vehicleId: DEFAULT_VEHICLE.id,
};

export interface UseCalculatorReturn {
  inputs: CalculatorInputs;
  results: ChargingResults | null;
  updateInput: <K extends keyof CalculatorInputs>(
    key: K,
    value: CalculatorInputs[K]
  ) => void;
  applyVehiclePreset: (preset: VehiclePreset) => void;
  loadInputs: (inputs: CalculatorInputs) => void;
  resetInputs: () => void;
  isValid: boolean;
  validationError: string | null;
  // Chart data (memoised)
  costVsPriceData: CostVsPriceDataPoint[];
  timeVsSpeedData: TimeVsSpeedDataPoint[];
  sessionBreakdownData: SessionBreakdownDataPoint[];
}

export function useCalculator(initialOverrides?: Partial<CalculatorInputs>): UseCalculatorReturn {
  const [inputs, setInputs] = useState<CalculatorInputs>({
    ...DEFAULT_INPUTS,
    ...initialOverrides,
  });

  const updateInput = useCallback(
    <K extends keyof CalculatorInputs>(key: K, value: CalculatorInputs[K]) => {
      setInputs((prev) => ({ ...prev, [key]: value }));
    },
    []
  );

  const applyVehiclePreset = useCallback((preset: VehiclePreset) => {
    setInputs((prev) => ({
      ...prev,
      vehicleId: preset.id,
      batteryKwh: preset.batteryKwh,
    }));
  }, []);

  const loadInputs = useCallback((newInputs: CalculatorInputs) => {
    setInputs(newInputs);
  }, []);

  const resetInputs = useCallback(() => {
    setInputs(DEFAULT_INPUTS);
  }, []);

  // Validation
  const validationError = useMemo((): string | null => {
    if (inputs.targetSoc <= inputs.currentSoc) {
      return "Target % must be greater than current %";
    }
    if (inputs.currentSoc < 0 || inputs.currentSoc > 100) {
      return "Current % must be between 0 and 100";
    }
    if (inputs.targetSoc < 0 || inputs.targetSoc > 100) {
      return "Target % must be between 0 and 100";
    }
    if (inputs.chargerKw < 1 || inputs.chargerKw > 350) {
      return "Charger speed must be between 1 and 350 kW";
    }
    if (inputs.batteryKwh < 10 || inputs.batteryKwh > 200) {
      return "Battery capacity must be between 10 and 200 kWh";
    }
    if (inputs.pricePerKwh < 0.01 || inputs.pricePerKwh > 5.0) {
      return "Price must be between £0.01 and £5.00 per kWh";
    }
    return null;
  }, [inputs]);

  const isValid = validationError === null;

  // Core results — recalculated on every input change
  const results = useMemo((): ChargingResults | null => {
    return calculateSession(inputs);
  }, [inputs]);

  // Chart data — memoised independently for performance
  const costVsPriceData = useMemo((): CostVsPriceDataPoint[] => {
    if (!results) return [];
    return generateCostVsPriceData(results.energyKwh);
  }, [results]);

  const timeVsSpeedData = useMemo((): TimeVsSpeedDataPoint[] => {
    if (!results) return [];
    return generateTimeVsSpeedData(results.energyKwh);
  }, [results]);

  const sessionBreakdownData = useMemo((): SessionBreakdownDataPoint[] => {
    return generateSessionBreakdownData(inputs, inputs.batteryKwh);
  }, [inputs]);

  return {
    inputs,
    results,
    updateInput,
    applyVehiclePreset,
    loadInputs,
    resetInputs,
    isValid,
    validationError,
    costVsPriceData,
    timeVsSpeedData,
    sessionBreakdownData,
  };
}
