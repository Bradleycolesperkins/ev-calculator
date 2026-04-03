"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import type { VehiclePreset } from "@/types";

interface VehiclePresetModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (preset: Omit<VehiclePreset, "id" | "isBuiltIn">) => void;
}

export function VehiclePresetModal({ isOpen, onClose, onAdd }: VehiclePresetModalProps) {
  const [name, setName] = useState("");
  const [batteryKwh, setBatteryKwh] = useState("77");
  const [maxChargerKw, setMaxChargerKw] = useState("150");

  if (!isOpen) return null;

  const handleSubmit = () => {
    const battery = parseFloat(batteryKwh);
    const charger = parseFloat(maxChargerKw);
    if (!name.trim() || isNaN(battery) || isNaN(charger)) return;
    onAdd({ name: name.trim(), batteryKwh: battery, maxChargerKw: charger });
    setName("");
    setBatteryKwh("77");
    setMaxChargerKw("150");
    onClose();
  };

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="fixed inset-x-4 top-1/2 -translate-y-1/2 z-50 max-w-sm mx-auto animate-slide-up">
        <div className="bg-surface border border-border rounded-3xl shadow-glass p-5 flex flex-col gap-5">
          <div>
            <h3 className="text-base font-semibold text-text-primary">Add vehicle</h3>
            <p className="text-xs text-text-muted mt-0.5">
              Set your vehicle&apos;s usable battery capacity.
            </p>
          </div>

          <div className="flex flex-col gap-4">
            <Input
              label="Vehicle name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. My Ioniq 6"
            />
            <Input
              label="Usable battery"
              suffix="kWh"
              type="number"
              min={10}
              max={200}
              step={0.1}
              value={batteryKwh}
              onChange={(e) => setBatteryKwh(e.target.value)}
              inputMode="decimal"
              hint="Check your vehicle spec — use the usable (not gross) capacity"
            />
            <Input
              label="Max charge rate"
              suffix="kW"
              type="number"
              min={1}
              max={350}
              value={maxChargerKw}
              onChange={(e) => setMaxChargerKw(e.target.value)}
              inputMode="decimal"
              hint="DC fast charge max (from your vehicle spec)"
            />
          </div>

          <div className="flex gap-2">
            <Button variant="secondary" fullWidth onClick={onClose}>
              Cancel
            </Button>
            <Button
              variant="primary"
              fullWidth
              onClick={handleSubmit}
              disabled={!name.trim() || !batteryKwh || !maxChargerKw}
            >
              Add vehicle
            </Button>
          </div>
        </div>
      </div>
    </>
  );
}
