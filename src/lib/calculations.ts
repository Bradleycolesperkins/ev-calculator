/**
 * Core calculation utilities — all pure functions with no side effects.
 *
 * Maths used:
 *   energy (kWh) = batteryKwh × ((targetSoc − currentSoc) / 100)
 *   cost (£)     = energy × pricePerKwh
 *   time (min)   = (energy / averagePower) × 60
 *
 * Time is adjusted for real-world taper using getTaperAverageKw().
 * Variance models best/typical/worst case charging scenarios.
 */

import { getTaperAverageKw } from "./taperMap";
import type {
  CalculatorInputs,
  ChargingResults,
  VarianceCase,
  VarianceResult,
  CostVsPriceDataPoint,
  TimeVsSpeedDataPoint,
  SessionBreakdownDataPoint,
} from "@/types";

// ---------------------------------------------------------------------------
// Core primitives
// ---------------------------------------------------------------------------

/** Energy added during this session in kWh. */
export function calculateEnergyKwh(
  batteryKwh: number,
  currentSoc: number,
  targetSoc: number
): number {
  if (targetSoc <= currentSoc) return 0;
  return batteryKwh * ((targetSoc - currentSoc) / 100);
}

/** Average charging power accounting for DC taper. */
export function calculateAveragePowerKw(chargerKw: number): number {
  return getTaperAverageKw(chargerKw);
}

/** Estimated charging time in minutes. */
export function calculateTimeMinutes(
  energyKwh: number,
  averagePowerKw: number
): number {
  if (averagePowerKw <= 0) return Infinity;
  return (energyKwh / averagePowerKw) * 60;
}

/** Estimated session cost in GBP. */
export function calculateCost(energyKwh: number, pricePerKwh: number): number {
  return energyKwh * pricePerKwh;
}

// ---------------------------------------------------------------------------
// Variance calculation
// ---------------------------------------------------------------------------

/**
 * Best/typical/worst case estimates.
 *
 * - Best:    averagePower = 95% of peak (warm battery, low SoC, optimal conditions)
 * - Typical: averagePower = taper-adjusted average (normal real-world session)
 * - Worst:   averagePower = 75% of typical (cold battery, high SoC, thermal limiting)
 *
 * Cost does NOT change between cases — same energy at the same price.
 * Only time and effective average power vary.
 */
export function calculateVariance(
  energyKwh: number,
  chargerKw: number,
  pricePerKwh: number
): VarianceResult {
  const costGbp = calculateCost(energyKwh, pricePerKwh);

  const bestPower = chargerKw * 0.95;
  const typicalPower = getTaperAverageKw(chargerKw);
  const worstPower = typicalPower * 0.75;

  const makeCase = (power: number): VarianceCase => ({
    timeMinutes: calculateTimeMinutes(energyKwh, power),
    costGbp,
    averagePowerKw: power,
  });

  return {
    best: makeCase(bestPower),
    typical: makeCase(typicalPower),
    worst: makeCase(worstPower),
  };
}

// ---------------------------------------------------------------------------
// Master calculation
// ---------------------------------------------------------------------------

/**
 * Validates inputs and runs the full calculation.
 * Returns null if inputs are invalid (prevents showing misleading results).
 */
export function calculateSession(
  inputs: CalculatorInputs
): ChargingResults | null {
  const { currentSoc, targetSoc, chargerKw, pricePerKwh, batteryKwh } = inputs;

  // Validation guards
  if (targetSoc <= currentSoc) return null;
  if (currentSoc < 0 || currentSoc > 100) return null;
  if (targetSoc < 0 || targetSoc > 100) return null;
  if (chargerKw < 1 || chargerKw > 350) return null;
  if (batteryKwh < 10 || batteryKwh > 200) return null;
  if (pricePerKwh < 0.01 || pricePerKwh > 5.0) return null;

  const energyKwh = calculateEnergyKwh(batteryKwh, currentSoc, targetSoc);
  const averagePowerKw = calculateAveragePowerKw(chargerKw);
  const costGbp = calculateCost(energyKwh, pricePerKwh);
  const timeMinutes = calculateTimeMinutes(energyKwh, averagePowerKw);
  const variance = calculateVariance(energyKwh, chargerKw, pricePerKwh);

  return {
    energyKwh,
    costGbp,
    timeMinutes,
    averagePowerKw,
    variance,
  };
}

// ---------------------------------------------------------------------------
// Chart data generators
// ---------------------------------------------------------------------------

/** Line chart: how cost changes as price per kWh varies. */
export function generateCostVsPriceData(
  energyKwh: number,
  priceMin = 0.3,
  priceMax = 1.0,
  step = 0.05
): CostVsPriceDataPoint[] {
  const data: CostVsPriceDataPoint[] = [];
  for (let price = priceMin; price <= priceMax + 0.001; price += step) {
    const rounded = Math.round(price * 100) / 100;
    data.push({
      pricePerKwh: rounded,
      costGbp: Math.round(energyKwh * rounded * 100) / 100,
    });
  }
  return data;
}

/** Bar chart: how charging time varies across common charger speeds. */
export function generateTimeVsSpeedData(
  energyKwh: number
): TimeVsSpeedDataPoint[] {
  const speeds = [7, 22, 50, 120, 150, 250];
  return speeds.map((kw) => {
    const avgKw = getTaperAverageKw(kw);
    return {
      chargerKw: kw,
      label: `${kw} kW`,
      timeMinutes: Math.round(calculateTimeMinutes(energyKwh, avgKw)),
      averagePowerKw: Math.round(avgKw),
    };
  });
}

/** Stacked bar data for session battery breakdown. */
export function generateSessionBreakdownData(
  inputs: CalculatorInputs,
  batteryKwh: number
): SessionBreakdownDataPoint[] {
  const { currentSoc, targetSoc } = inputs;
  const adding = targetSoc - currentSoc;
  const remaining = 100 - targetSoc;

  return [
    {
      name: "Already charged",
      value: currentSoc,
      kwh: Math.round((batteryKwh * currentSoc) / 100 * 10) / 10,
    },
    {
      name: "Adding now",
      value: adding,
      kwh: Math.round((batteryKwh * adding) / 100 * 10) / 10,
    },
    {
      name: "Remaining",
      value: remaining,
      kwh: Math.round((batteryKwh * remaining) / 100 * 10) / 10,
    },
  ];
}
