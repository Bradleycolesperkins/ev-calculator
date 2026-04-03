/**
 * Taper map: estimates real-world average charging power from peak charger speed.
 *
 * DC fast chargers taper (slow down) as the battery fills. The car's BMS
 * reduces current to protect the cells, especially above 80% SoC.
 * This table captures typical observed averages across a realistic charge session.
 *
 * Anchor points (empirical, conservative real-world data):
 *   50 kW   → ~40 kW average  (0.80 ratio)
 *   120 kW  → ~90 kW average  (0.75 ratio)
 *   150 kW  → ~107 kW average (0.713 ratio)
 *   250 kW  → ~145 kW average (0.58 ratio)
 *
 * AC home charging (≤22 kW) has negligible taper — nearly constant power.
 * The 23–49 kW range is interpolated between the AC flat-rate and 50 kW anchor.
 */

interface TaperAnchor {
  peakKw: number;
  avgKw: number;
}

const DC_ANCHORS: TaperAnchor[] = [
  { peakKw: 50, avgKw: 40 },
  { peakKw: 120, avgKw: 90 },
  { peakKw: 150, avgKw: 107 },
  { peakKw: 250, avgKw: 145 },
];

/**
 * Linear interpolation between two numbers.
 */
function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

/**
 * Returns the taper-adjusted average charging power (kW) for a given peak charger speed.
 *
 * - ≤22 kW: AC home charging, return 98% of peak (minimal taper)
 * - 23–49 kW: Interpolate between AC flat-rate at 22 kW and DC anchor at 50 kW
 * - 50–250 kW: Interpolate between anchor points
 * - >250 kW: Extrapolate linearly from the last two anchors
 */
export function getTaperAverageKw(chargerKw: number): number {
  // Home / slow AC charging — negligible taper
  if (chargerKw <= 22) {
    return chargerKw * 0.98;
  }

  // Transition zone between AC and first DC anchor
  if (chargerKw < 50) {
    const acAvg = 22 * 0.98; // average at top of AC range
    const t = (chargerKw - 22) / (50 - 22);
    return lerp(acAvg, DC_ANCHORS[0].avgKw, t);
  }

  // Within DC anchor range
  for (let i = 0; i < DC_ANCHORS.length - 1; i++) {
    const lower = DC_ANCHORS[i];
    const upper = DC_ANCHORS[i + 1];
    if (chargerKw >= lower.peakKw && chargerKw <= upper.peakKw) {
      const t = (chargerKw - lower.peakKw) / (upper.peakKw - lower.peakKw);
      return lerp(lower.avgKw, upper.avgKw, t);
    }
  }

  // Extrapolate beyond 250 kW using slope of last segment
  const last = DC_ANCHORS[DC_ANCHORS.length - 1];
  const prev = DC_ANCHORS[DC_ANCHORS.length - 2];
  const slope = (last.avgKw - prev.avgKw) / (last.peakKw - prev.peakKw);
  const extrapolated = last.avgKw + slope * (chargerKw - last.peakKw);
  // Cap the efficiency ratio at 0.55 for very high power chargers
  return Math.min(extrapolated, chargerKw * 0.55);
}
