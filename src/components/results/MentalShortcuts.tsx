"use client";

interface MentalShortcutsProps {
  batteryKwh: number;
  vehicleName: string;
}

export function MentalShortcuts({ batteryKwh, vehicleName }: MentalShortcutsProps) {
  const tenPct = Math.round((batteryKwh / 10) * 10) / 10;
  const twentyPct = Math.round((batteryKwh / 5) * 10) / 10;
  const halfKwh = Math.round((batteryKwh / 2) * 10) / 10;

  const shortcuts = [
    { label: "10%", kwh: tenPct, time150: Math.round((tenPct / 107) * 60) },
    { label: "20%", kwh: twentyPct, time150: Math.round((twentyPct / 107) * 60) },
    { label: "50%", kwh: halfKwh, time150: Math.round((halfKwh / 107) * 60) },
  ];

  return (
    <div className="flex flex-col gap-2">
      <span className="text-xs font-medium text-text-muted uppercase tracking-wider">
        Mental shortcuts — {vehicleName.split(" ").slice(0, 3).join(" ")}
      </span>
      <div className="grid grid-cols-3 gap-2">
        {shortcuts.map(({ label, kwh, time150 }) => (
          <div
            key={label}
            className="flex flex-col gap-0.5 p-3 bg-surface-2 rounded-xl border border-border"
          >
            <span className="text-xs text-text-muted">{label} battery</span>
            <span className="text-sm font-semibold text-text-primary">≈ {kwh} kWh</span>
            <span className="text-xs text-text-muted">~{time150}m @ 150kW</span>
          </div>
        ))}
      </div>
    </div>
  );
}
