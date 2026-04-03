// --- Inputs ---

export type ChargingMode = "home" | "public";

export interface CalculatorInputs {
  currentSoc: number; // 0–100
  targetSoc: number; // 0–100
  chargerKw: number; // e.g. 50, 120, 150, 250
  pricePerKwh: number; // GBP e.g. 0.59
  batteryKwh: number; // usable capacity e.g. 60
  chargingMode: ChargingMode;
  vehicleId: string;
}

// --- Calculation outputs ---

export interface VarianceCase {
  timeMinutes: number;
  costGbp: number;
  averagePowerKw: number;
}

export interface VarianceResult {
  best: VarianceCase;
  typical: VarianceCase;
  worst: VarianceCase;
}

export interface ChargingResults {
  energyKwh: number;
  costGbp: number;
  timeMinutes: number;
  averagePowerKw: number;
  variance: VarianceResult;
}

// --- Taper ---

export interface TaperEntry {
  peakKw: number;
  averageKw: number;
}

// --- Vehicle presets ---

export interface VehiclePreset {
  id: string;
  name: string; // e.g. "Tesla Model Y RWD"
  batteryKwh: number; // usable
  maxChargerKw: number; // vehicle onboard charger max
  isBuiltIn: boolean; // built-ins cannot be deleted
}

// --- History ---

export interface SessionRecord {
  id: string; // crypto.randomUUID()
  savedAt: string; // ISO 8601
  inputs: CalculatorInputs;
  results: ChargingResults;
  vehicleName: string; // denormalised for display
}

// --- Chart data shapes ---

export interface CostVsPriceDataPoint {
  pricePerKwh: number;
  costGbp: number;
}

export interface TimeVsSpeedDataPoint {
  chargerKw: number;
  label: string; // "50 kW", "120 kW" etc.
  timeMinutes: number;
  averagePowerKw: number;
}

export interface SessionBreakdownDataPoint {
  name: string;
  value: number; // percentage points of battery
  kwh: number;
}

// --- Comparison mode ---

export interface CompareResult {
  left: ChargingResults;
  right: ChargingResults;
  cheaperSide: "left" | "right" | "equal";
  fasterSide: "left" | "right" | "equal";
}

// --- localStorage schemas (versioned) ---

export interface StoredHistory {
  version: 1;
  sessions: SessionRecord[];
}

export interface StoredVehiclePresets {
  version: 1;
  presets: VehiclePreset[];
}
