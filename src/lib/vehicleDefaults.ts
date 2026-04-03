import type { VehiclePreset } from "@/types";

/**
 * Built-in vehicle presets.
 * These are never stored in localStorage — always sourced from this file.
 * isBuiltIn: true prevents deletion from the UI.
 */
export const BUILT_IN_VEHICLES: VehiclePreset[] = [
  {
    id: "tesla-model-y-rwd",
    name: "Tesla Model Y RWD",
    batteryKwh: 60,
    maxChargerKw: 250,
    isBuiltIn: true,
  },
  {
    id: "tesla-model-y-lr",
    name: "Tesla Model Y Long Range",
    batteryKwh: 75,
    maxChargerKw: 250,
    isBuiltIn: true,
  },
  {
    id: "tesla-model-3-rwd",
    name: "Tesla Model 3 RWD",
    batteryKwh: 57.5,
    maxChargerKw: 170,
    isBuiltIn: true,
  },
  {
    id: "vw-id4-77",
    name: "VW ID.4 Pro 77 kWh",
    batteryKwh: 77,
    maxChargerKw: 135,
    isBuiltIn: true,
  },
  {
    id: "kia-ev6-77",
    name: "Kia EV6 AWD 77.4 kWh",
    batteryKwh: 77.4,
    maxChargerKw: 240,
    isBuiltIn: true,
  },
  {
    id: "bmw-i4-m50",
    name: "BMW i4 M50",
    batteryKwh: 80.7,
    maxChargerKw: 205,
    isBuiltIn: true,
  },
];

export const DEFAULT_VEHICLE_ID = "tesla-model-y-rwd";

export const DEFAULT_VEHICLE = BUILT_IN_VEHICLES.find(
  (v) => v.id === DEFAULT_VEHICLE_ID
)!;
