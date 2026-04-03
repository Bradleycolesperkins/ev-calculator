/**
 * Display formatters — all return strings safe for rendering.
 * Never display raw floats; always route through these formatters.
 */

/** Format GBP cost: "£21.24" */
export function formatCost(gbp: number): string {
  return `£${gbp.toFixed(2)}`;
}

/** Format energy: "36.0 kWh" */
export function formatKwh(kwh: number): string {
  return `${kwh.toFixed(1)} kWh`;
}

/** Format power: "107 kW" */
export function formatPower(kw: number): string {
  return `${Math.round(kw)} kW`;
}

/** Format SoC: "80%" */
export function formatSoc(pct: number): string {
  return `${Math.round(pct)}%`;
}

/**
 * Format time in minutes to human-readable string.
 * < 60 min → "47 min"
 * ≥ 60 min → "1h 23m"
 */
export function formatTime(minutes: number): string {
  if (!isFinite(minutes) || minutes <= 0) return "—";
  const rounded = Math.round(minutes);
  if (rounded < 60) return `${rounded} min`;
  const h = Math.floor(rounded / 60);
  const m = rounded % 60;
  return m === 0 ? `${h}h` : `${h}h ${m}m`;
}

/** Format price per kWh for display: "£0.59/kWh" */
export function formatPricePerKwh(price: number): string {
  return `£${price.toFixed(2)}/kWh`;
}

/** Format a date string for display in history: "3 Apr 2026, 14:30" */
export function formatDate(isoString: string): string {
  const date = new Date(isoString);
  return date.toLocaleString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

/** Format relative time: "2 hours ago", "just now", etc. */
export function formatRelativeTime(isoString: string): string {
  const now = Date.now();
  const then = new Date(isoString).getTime();
  const diffMs = now - then;
  const diffMin = Math.floor(diffMs / 60_000);

  if (diffMin < 1) return "Just now";
  if (diffMin < 60) return `${diffMin}m ago`;
  const diffH = Math.floor(diffMin / 60);
  if (diffH < 24) return `${diffH}h ago`;
  const diffD = Math.floor(diffH / 24);
  if (diffD < 7) return `${diffD}d ago`;
  return formatDate(isoString);
}
