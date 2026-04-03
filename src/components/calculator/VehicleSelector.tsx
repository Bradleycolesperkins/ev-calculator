"use client";

import { useState } from "react";
import type { VehiclePreset } from "@/types";

interface VehicleSelectorProps {
  presets: VehiclePreset[];
  selectedId: string;
  onSelect: (preset: VehiclePreset) => void;
  onManage?: () => void;
}

export function VehicleSelector({
  presets,
  selectedId,
  onSelect,
  onManage,
}: VehicleSelectorProps) {
  const [open, setOpen] = useState(false);
  const selected = presets.find((p) => p.id === selectedId) ?? presets[0];

  return (
    <div className="flex flex-col gap-1.5 relative">
      <span className="text-xs font-medium text-text-secondary uppercase tracking-wider">
        Vehicle
      </span>
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex items-center justify-between w-full bg-surface-2 border border-border rounded-xl px-3 py-2.5 text-sm text-text-primary hover:border-accent/40 transition-all duration-150"
      >
        <span className="font-medium truncate">{selected?.name ?? "Select vehicle"}</span>
        <span className="text-text-muted ml-2 flex-shrink-0">
          {selected ? `${selected.batteryKwh} kWh` : ""}
          <span className="ml-2">{open ? "▲" : "▼"}</span>
        </span>
      </button>

      {open && (
        <div className="absolute top-full left-0 right-0 z-50 mt-1 bg-surface border border-border rounded-xl shadow-glass overflow-hidden animate-fade-in">
          <div className="max-h-64 overflow-y-auto">
            {presets.map((preset) => (
              <button
                key={preset.id}
                onClick={() => {
                  onSelect(preset);
                  setOpen(false);
                }}
                className={`
                  w-full flex items-center justify-between px-3 py-2.5 text-sm text-left
                  hover:bg-surface-2 transition-colors duration-100
                  ${preset.id === selectedId ? "text-accent bg-accent-muted" : "text-text-primary"}
                `}
              >
                <span className="font-medium">{preset.name}</span>
                <span className="text-text-muted text-xs flex-shrink-0 ml-2">
                  {preset.batteryKwh} kWh
                </span>
              </button>
            ))}
          </div>
          {onManage && (
            <div className="border-t border-border">
              <button
                onClick={() => {
                  setOpen(false);
                  onManage();
                }}
                className="w-full px-3 py-2.5 text-xs text-text-muted hover:text-text-secondary hover:bg-surface-2 text-left transition-colors"
              >
                + Add custom vehicle
              </button>
            </div>
          )}
        </div>
      )}

      {/* Backdrop to close dropdown */}
      {open && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => setOpen(false)}
        />
      )}
    </div>
  );
}
