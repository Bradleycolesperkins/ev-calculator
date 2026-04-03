"use client";

import { useCallback } from "react";
import { useLocalStorage } from "./useLocalStorage";
import { BUILT_IN_VEHICLES } from "@/lib/vehicleDefaults";
import type { VehiclePreset, StoredVehiclePresets } from "@/types";

const STORAGE_KEY = "ev_calc_vehicles";
const INITIAL_STORAGE: StoredVehiclePresets = { version: 1, presets: [] };

export interface UseVehiclePresetsReturn {
  allPresets: VehiclePreset[];
  customPresets: VehiclePreset[];
  addPreset: (preset: Omit<VehiclePreset, "id" | "isBuiltIn">) => void;
  updatePreset: (id: string, updates: Partial<Omit<VehiclePreset, "id" | "isBuiltIn">>) => void;
  deletePreset: (id: string) => void;
  getPresetById: (id: string) => VehiclePreset | undefined;
}

export function useVehiclePresets(): UseVehiclePresetsReturn {
  const [stored, setStored] = useLocalStorage<StoredVehiclePresets>(
    STORAGE_KEY,
    INITIAL_STORAGE
  );

  const customPresets = stored.presets;
  const allPresets = [...BUILT_IN_VEHICLES, ...customPresets];

  const addPreset = useCallback(
    (preset: Omit<VehiclePreset, "id" | "isBuiltIn">) => {
      const newPreset: VehiclePreset = {
        ...preset,
        id: crypto.randomUUID(),
        isBuiltIn: false,
      };
      setStored((prev) => ({
        ...prev,
        presets: [...prev.presets, newPreset],
      }));
    },
    [setStored]
  );

  const updatePreset = useCallback(
    (id: string, updates: Partial<Omit<VehiclePreset, "id" | "isBuiltIn">>) => {
      setStored((prev) => ({
        ...prev,
        presets: prev.presets.map((p) =>
          p.id === id ? { ...p, ...updates } : p
        ),
      }));
    },
    [setStored]
  );

  const deletePreset = useCallback(
    (id: string) => {
      // Never delete built-in presets
      const isBuiltIn = BUILT_IN_VEHICLES.some((v) => v.id === id);
      if (isBuiltIn) return;
      setStored((prev) => ({
        ...prev,
        presets: prev.presets.filter((p) => p.id !== id),
      }));
    },
    [setStored]
  );

  const getPresetById = useCallback(
    (id: string) => allPresets.find((p) => p.id === id),
    [allPresets]
  );

  return {
    allPresets,
    customPresets,
    addPreset,
    updatePreset,
    deletePreset,
    getPresetById,
  };
}
